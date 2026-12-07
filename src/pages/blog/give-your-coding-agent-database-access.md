---
layout: ../../layouts/BlogPostLayout.astro
title: "Give Claude Code or Codex read-only access to your database with MCP"
description: "How to let a coding agent look at your real schema and data without handing it a shell that can run anything: read-only query tools over MCP, writes only with your approval."
pubDate: "2026-12-07"
author: "dunkbing"
tags: ["mcp", "claude-code", "codex", "postgresql"]
---

Coding agents write better SQL when they can see the database. Without it, an agent guesses column names from your models, writes a join on a column that was renamed last month, or suggests an index that already exists. With it, it can check.

The quick way to give it that access is a shell: tell the agent the connection string and let it run `psql`. That works, but `psql` runs whatever it's given, and an agent working fast in a terminal is exactly the user you don't want typing `DELETE` without a `WHERE` against the wrong host. This post shows a more careful setup: database tools over MCP that read by default and ask before they write.

## What the agent actually needs

Most of what an agent does with a database is reading structure, not data:

- which tables exist, and what a column is really called
- a table's columns, types, keys and indexes, and which tables point at it
- a few rows, to see what the data looks like
- the query plan of a query it just wrote

That's a short list of tools, and none of them needs write access. [DearSQL](/) ships them as an MCP server (`dearsql --mcp`) and as plain shell commands, using the connections you already saved in the app: `search_schema`, `describe_table`, `list_tables`, `run_query`, `explain_query`, `review_indexes`, `profile_table` and a few more.

## Setting it up

Install DearSQL (macOS on Apple silicon, or Linux; on Windows use the installer from the [homepage](/)):

```sh
curl -fsSL https://dearsql.dev/install.sh | sh
```

Then register the server with your agent. In Claude Code, the plugin adds the server and a skill with the workflow (search before writing SQL, explain before suggesting an index):

```sh
claude plugin marketplace add dunkbing/dearsql
claude plugin install dearsql@dearsql
```

Or just the server, at user level so it works in every project:

```sh
claude mcp add -s user dearsql -- dearsql --mcp
```

In Codex:

```sh
codex mcp add dearsql -- dearsql --mcp
```

Any other MCP client that's configured with JSON takes the same command under `mcpServers`:

```json
"dearsql": { "command": "dearsql", "args": ["--mcp"] }
```

Or skip all of that and paste one line into the agent: `Set up DearSQL for me by following https://dearsql.dev/agent-setup.md`. The guide tells it how to install and register itself, and to stop and ask before touching your shell profile.

Restart the agent so it picks up the new tools. To check what it will see, run `dearsql connections` yourself: it lists your saved connections by name, and passwords stay encrypted in DearSQL rather than being printed or passed to the agent.

## What "read-only" means here

`run_query` accepts one read-only statement: `SELECT`, `WITH`, `SHOW`, `EXPLAIN` and the like. Anything that writes is refused before it reaches the database, including a write hidden after a semicolon:

```sql
SELECT 1; DROP TABLE users   -- rejected
```

A plain `EXPLAIN` of an `UPDATE` is allowed, since it only plans the statement; `EXPLAIN ANALYZE` of one isn't, because it runs it. On Redis and MongoDB the same tool only accepts read commands.

Results are capped too: 50 rows a page and 1,000 per query, with long values cut short, so a careless `SELECT *` on a big table can't flood the conversation or leak a whole table into it.

## When the agent does need to write

Sometimes you do want the change: the migration it just wrote, an index it suggested. With `--allow-writes`, the server adds an `execute_sql` tool marked as destructive, so your agent asks you before each call (the Claude Code plugin turns this on). Without the flag, the tool doesn't exist.

Inside the DearSQL app, the built-in assistant goes one step further: every write stops in the chat with **Run**, **Allow for this chat** and **Reject**, and connections tagged `prod` always ask. A connection marked read-only in its settings refuses every change, whichever agent asks.

## A typical session

Ask the agent "why is the orders page slow?", and with these tools it can do the work instead of guessing: `search_schema` to find the tables, `describe_table` for their indexes, `explain_query` on the query from your code, and `review_indexes` to see what's missing. Then it tells you the fix, such as an index on `orders.customer_id`, and leaves running it to you.

The full list of tools and their options is in [Database tools for agents](/docs/ai-database-tools), and the command-line side in [Command line](/docs/command-line).
