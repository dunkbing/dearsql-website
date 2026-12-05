# Set up DearSQL for a coding agent

You are a coding agent, and the user asked you to set up DearSQL so you can work with their databases. When you finish, DearSQL's database tools (schema search, read-only queries, query plans, index review) will be available to you over MCP, or as `dearsql` shell commands. Work through the steps in order, and tell the user what you did at the end.

## 1. Check whether it is installed

```sh
dearsql --version
```

If that prints a version, go to step 3.

## 2. Install it

macOS (Apple silicon) and Linux (x86_64 or ARM64): run the installer. It asks no questions, checks the download's signature (macOS) or SHA-256 (Linux), installs the app and puts the `dearsql` command in `~/.local/bin`:

```sh
curl -fsSL https://dearsql.dev/install.sh | sh
```

If `dearsql` is still not found afterwards, `~/.local/bin` is not on the `PATH`. Use the full path `~/.local/bin/dearsql` in the steps below, and tell the user which line the installer printed for adding it to their shell profile; don't edit their profile without asking.

Windows: there is no install script. Ask the user to download and run the installer from https://dearsql.dev, then use the full path to the app as the command below: `%LOCALAPPDATA%\DearSQL\DearSQL.exe`.

Intel Macs are not supported.

## 3. Register the MCP server with yourself

Register it at user level, so it works in every project. Use the command for the agent you are; if `dearsql` is not on the `PATH`, put its full path in place of `dearsql`.

Claude Code: the plugin adds the server and a skill with the workflow (search before writing SQL, explain before suggesting an index):

```sh
claude plugin marketplace add dunkbing/dearsql
claude plugin install dearsql@dearsql
```

If plugins are unavailable, register only the server: `claude mcp add -s user dearsql -- dearsql --mcp`.

Codex: register the server and add the skill:

```sh
codex mcp add dearsql -- dearsql --mcp
mkdir -p ~/.agents/skills/dearsql && curl -fsSL https://raw.githubusercontent.com/dunkbing/dearsql/main/plugins/dearsql/skills/dearsql/SKILL.md -o ~/.agents/skills/dearsql/SKILL.md
```

Gemini CLI: `gemini mcp add -s user dearsql dearsql --mcp`, or on versions without `gemini mcp`, the `mcpServers` entry below in `~/.gemini/settings.json`.

Cursor, Windsurf, Claude Desktop and any other MCP client configured with JSON: add this under `mcpServers` in its MCP config file (Cursor: `~/.cursor/mcp.json`), keeping the entries already there:

```json
"dearsql": { "command": "dearsql", "args": ["--mcp"] }
```

No MCP support: skip this step and use the same tools as shell commands. `dearsql tools` lists them, and `dearsql <tool> --help` describes one.

Writes: the Claude Code plugin starts the server with `--allow-writes`, which adds `execute_sql`, and Claude Code asks the user before each call. Elsewhere, leave `--allow-writes` out unless the user asks for it: without it the tools are read-only.

## 4. Check it works

```sh
dearsql connections
```

This lists the connections the user saved in the DearSQL app; their passwords stay encrypted in DearSQL and are never printed. If the list is empty, that's fine: the user can add connections in the app, and every tool also takes a connection URL or a SQLite, DuckDB or CSV file path, for example `dearsql tables -c ./app.db`.

## 5. Tell the user

Say what you installed, where you registered the server, and that a new session (or a restart of the agent) is needed before the MCP tools show up. Point them to https://dearsql.dev/docs/ai-database-tools for what the tools do.
