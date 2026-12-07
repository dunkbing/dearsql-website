---
layout: ../../layouts/BlogPostLayout.astro
title: "How to read a PostgreSQL EXPLAIN plan: four things to look for"
description: "EXPLAIN vs EXPLAIN ANALYZE, and the four patterns in a PostgreSQL query plan that most often explain a slow query: filtered scans, repeated scans, wrong estimates and sorts on disk."
pubDate: "2026-12-07"
author: "dunkbing"
tags: ["postgresql", "explain", "performance"]
---

A PostgreSQL query plan can run to dozens of lines, but most slow queries come down to a handful of patterns. This post covers what `EXPLAIN` and `EXPLAIN ANALYZE` show, then four things worth checking first. Every plan below comes from a real run on a test database: 20,000 customers, 200,000 orders and 400,000 order items.

## EXPLAIN or EXPLAIN ANALYZE

`EXPLAIN` asks the planner what it would do, without running anything:

```text
 Seq Scan on orders  (cost=0.00..3971.00 rows=3946 width=27)
   Filter: (total > '490'::numeric)
```

`cost` is in the planner's own units, not milliseconds: the first number is the cost before the first row comes out, the second the cost of all of them. `rows` is its estimate.

`EXPLAIN ANALYZE` runs the query and adds what actually happened:

```text
 Seq Scan on orders  (cost=0.00..3971.00 rows=3946 width=27) (actual time=0.031..10.661 rows=3600 loops=1)
   Filter: (total > '490'::numeric)
   Rows Removed by Filter: 196400
 Execution Time: 10.737 ms
```

Because it really runs the statement, `EXPLAIN ANALYZE` on an `UPDATE` or `DELETE` changes your data. Wrap it in `BEGIN` and `ROLLBACK` if you need the timings of a write.

Read the tree from the most indented line outwards: the inner steps produce rows for the step above them. Times are in milliseconds, and a step's time includes the steps below it.

## 1. A scan that throws most rows away

The plan above reads all 200,000 orders to return 3,600: `Rows Removed by Filter: 196400`. A sequential scan is fine when you need most of a table; when the filter keeps 2% of it, that's the classic sign of a missing index.

After `CREATE INDEX ON orders (total)`:

```text
 Bitmap Heap Scan on orders (actual time=0.149..0.528 rows=3600 loops=1)
   Recheck Cond: (total > '490'::numeric)
   Heap Blocks: exact=424
   ->  Bitmap Index Scan on orders_total_idx (actual time=0.128..0.128 rows=3600 loops=1)
         Index Cond: (total > '490'::numeric)
 Execution Time: 0.601 ms
```

From 10.7 ms to 0.6 ms. The ratio matters more than the absolute numbers: on a table ten times bigger, the scan gets ten times slower and the index lookup barely moves.

## 2. A step that runs once per row

Look at `loops`. A `Nested Loop` runs its inner step once for every row from the outer one, and the times shown for the inner step are per loop. An inner `Seq Scan` with `loops=5000` is a full table scan five thousand times over; it's usually missing an index on the join column.

In this join PostgreSQL picked a hash join instead, which reads each table once:

```text
 Hash Join (actual time=0.768..14.023 rows=11110 loops=1)
   Hash Cond: (o.customer_id = c.id)
   ->  Seq Scan on orders o (actual time=0.002..5.595 rows=200000 loops=1)
   ->  Hash (actual time=0.759..0.760 rows=1111 loops=1)
         ->  Seq Scan on customers c (actual time=0.003..0.704 rows=1111 loops=1)
               Filter: (email ~~ 'u12%'::text)
               Rows Removed by Filter: 18890
```

Every step has `loops=1`, so nothing repeats. A hash join is often the right plan for joining a large share of two tables. It's when the join should touch a few rows and still scans everything that an index on the join column (here `orders.customer_id`) pays off.

## 3. Estimates far from the actual rows

Compare `rows=` in the estimate with `rows=` in the actual figures. In the first plan the planner expected 3,946 rows and got 3,600: close enough. When an estimate is off by ten times or more, the planner may have chosen the plan for a query that doesn't exist: a nested loop it expected to run 10 times that runs 10,000 times, or a hash table sized for far fewer rows.

The usual causes are stale statistics (run `ANALYZE` on the table), columns that are correlated in ways the planner can't see (`CREATE STATISTICS` can help), or a filter on an expression it has no statistics for.

## 4. A sort that went to disk

A sort that doesn't fit in `work_mem` spills to temporary files:

```text
 Sort (actual time=92.483..114.550 rows=400000 loops=1)
   Sort Key: sku, qty
   Sort Method: external merge  Disk: 11752kB
```

`external merge` means disk. With enough memory it becomes `quicksort Memory: ...`. Raising `work_mem` isn't always the answer, though: on this machine the in-memory sort took 129 ms against 120 ms for the spilled one, because the temporary files never left the OS cache. Sorting 400,000 rows is the real cost. The better fixes are to sort fewer rows (filter first, or add a `LIMIT` the planner can push down) or to read them already sorted from an index on `(sku, qty)`.

## Seeing it in DearSQL

[DearSQL](/)'s SQL editor has an **Explain** button with an **Analyze** toggle. It shows the plan as a tree, puts the actual rows next to the estimates, and highlights steps that take 30% or more of the time and estimates that are ten times off. Above the tree it lists the patterns from this post, with a warning on the step itself: a full scan that throws most rows away, a table scanned once per row of a join, a sort that spilled to disk, and a row count ten times off. Analyze is only allowed for read queries, so it can't change your data by accident.

<img src="/docs/sql-explain.png" alt="A PostgreSQL query plan in DearSQL's SQL editor, with actual timings per step" width="800" />

It works on PostgreSQL, MySQL 8.0.16 and later, and SQLite; see [SQL editor](/docs/sql-editor#query-plans). If a missing foreign key index is the culprit, [this post](/blog/find-unindexed-foreign-keys-postgres) shows how to find them all at once.
