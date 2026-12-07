---
layout: ../../layouts/BlogPostLayout.astro
title: "Find unindexed foreign keys and redundant indexes in PostgreSQL"
description: "PostgreSQL does not index foreign keys for you. Two catalog queries find the missing indexes that slow down deletes and joins, and the redundant ones that slow down every write."
pubDate: "2026-12-07"
author: "dunkbing"
tags: ["postgresql", "indexes", "performance"]
---

PostgreSQL creates an index for every primary key and unique constraint, but not for foreign keys. Declare `orders.customer_id REFERENCES customers(id)` and the `customers` side is indexed (it's the primary key), while `orders.customer_id` is not, unless you add one yourself.

That gap is easy to miss because nothing breaks. Queries return the right rows; they just get slower as the child table grows. This post shows how to find those foreign keys with one catalog query, why they matter even if you never filter on the column, and how to spot the opposite problem: indexes you pay for on every write but never need.

## Why an unindexed foreign key costs you

Every time you delete or update a row in the parent table, PostgreSQL has to check the child table for rows that still point at it. Without an index on the foreign key column, that check is a full scan of the child table, for every parent row you touch.

Here is a delete of one customer from a test database with 20,000 customers and 200,000 orders, no index on `orders.customer_id`:

```text
 Delete on customers (actual time=0.647..0.647 rows=0 loops=1)
   ->  Seq Scan on customers (actual time=0.614..0.614 rows=1 loops=1)
         Filter: (email = 'gone@example.com'::text)
         Rows Removed by Filter: 20000
 Trigger for constraint orders_customer_id_fkey: time=6.506 calls=1
 Execution Time: 7.234 ms
```

The line to look at is `Trigger for constraint`: 6.5 ms spent checking `orders` for a single customer. After `CREATE INDEX ON orders (customer_id)`, the same delete:

```text
 Trigger for constraint orders_customer_id_fkey: time=0.228 calls=1
 Execution Time: 0.854 ms
```

Under a quarter of a millisecond. The difference grows with the child table and with the number of rows you delete: a cleanup job removing 10,000 customers runs that check 10,000 times. The same index also helps the joins you almost certainly run (`orders JOIN customers ON ...` filtered by customer), which is why it's usually worth having even if deletes are rare.

## Finding foreign keys with no index

A foreign key is covered when some index starts with its columns. This query lists the ones that aren't:

```sql
select c.conrelid::regclass as table_name,
       c.conname as foreign_key,
       pg_get_constraintdef(c.oid) as definition
from pg_constraint c
where c.contype = 'f'
  and not exists (
    select 1 from pg_index i
    where i.indrelid = c.conrelid
      and (i.indkey::int2[])[0:array_length(c.conkey, 1) - 1] @> c.conkey
  )
order by 1;
```

On the test database it finds both foreign keys:

```text
 table_name  |        foreign_key        |                     definition
-------------+---------------------------+----------------------------------------------------
 orders      | orders_customer_id_fkey   | FOREIGN KEY (customer_id) REFERENCES customers(id)
 order_items | order_items_order_id_fkey | FOREIGN KEY (order_id) REFERENCES orders(id)
```

`indkey` holds an index's column numbers, and the slice takes as many leading columns as the foreign key has. An index on `(customer_id, created_at)` covers a foreign key on `customer_id`; an index on `(created_at, customer_id)` doesn't, because PostgreSQL can't use the second column of an index to look up the first.

Not every hit needs fixing. A small lookup table that's never deleted from, or a parent table that only ever grows, can live without the index. The cost is real only when parent rows are deleted or updated, or when you join from the parent side.

## Finding redundant indexes

The opposite mistake is just as common: an index on `(status)` next to one on `(status, created_at)`. Any query that can use the first can use the second, so the first only costs you, on every insert, update and delete, plus its disk space and cache.

```sql
select a.indexrelid::regclass as redundant,
       b.indexrelid::regclass as covered_by
from pg_index a
join pg_index b on a.indrelid = b.indrelid and a.indexrelid <> b.indexrelid
where (b.indkey::text || ' ') like (a.indkey::text || ' %')
  and not a.indisunique
  and a.indpred is null and b.indpred is null;
```

```text
     redundant     |        covered_by
-------------------+---------------------------
 orders_status_idx | orders_status_created_idx
```

The query compares column lists as text (`3` against `3 5`) because `indkey` arrays are numbered from 0, which makes direct array comparison awkward. It skips unique indexes, since those enforce a rule and aren't redundant even when another index covers their columns, and partial indexes, which only cover some rows. It doesn't compare operator classes or index types, so check a hit before dropping it: a `text_pattern_ops` index or a GIN index is not the same as a plain B-tree on the same column.

## Applying the fix safely

On a busy production table, plain `CREATE INDEX` blocks writes until it finishes. Use the concurrent form instead:

```sql
create index concurrently orders_customer_id_idx on orders (customer_id);
drop index concurrently orders_status_idx;
```

It takes longer and can't run inside a transaction, but the table stays writable throughout.

## Doing this in DearSQL

[DearSQL](/) runs the same checks for you. Right-click a database or schema and choose **Review Indexes**: it reads up to 200 tables and opens a script with a `CREATE INDEX` for each unindexed foreign key and a `DROP INDEX` for each index another one covers, each with a comment saying when it's fine to leave it alone. Nothing runs until you click Run. See [Browsing data](/docs/browsing-data) for the details.

<img src="/docs/review-indexes.png" alt="An index review script in DearSQL: a CREATE INDEX for an unindexed foreign key and a DROP INDEX for a redundant index, each under a comment" width="800" />

If you use a coding agent, the same review is available to it as the `review_indexes` tool, so it can check before suggesting an index rather than guessing; see [Database tools for agents](/docs/ai-database-tools).
