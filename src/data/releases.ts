export const GITHUB_RELEASE_BASE =
  "https://github.com/dunkbing/dearsql/releases/download";

export interface SparkleInfo {
  edSignature: string;
  length: number;
  // windows: installer arguments WinSparkle passes when it runs the installer itself. apps from
  // FIRST_SETUP_EXE on stage updates with their own arguments, so this is for older apps only
  installerArguments?: string;
}

export interface Release {
  version: string;
  date: string; // ISO date (YYYY-MM-DD)
  changes: string[];
  sparkle?: SparkleInfo & {
    minimumSystemVersion?: string; // defaults to "14.0"
  };
  windows?: SparkleInfo; // the x64 installer (sparkle:os "windows", what x64 builds read)
  windowsArm64?: SparkleInfo; // the arm64 installer, from 0.8.3 ("windows-arm64")
}

export const releases: Release[] = [
  // no date yet = upcoming: download links skip it, the changelog says "upcoming", and with
  // no signatures the appcast skips it too. fill in date and signatures at release
  {
    version: "0.8.10",
    date: "",
    changes: [
      "On Windows and Linux, a connection an agent saves with `dearsql connect` now appears in the open app within a couple of seconds, without a relaunch.",
      "The `dearsql` command stops at an unknown command or flag and suggests the closest match, instead of guessing.",
      "Agent tool errors no longer show the password of a connection URL.",
      "The selection border in a query result's first column is the full row height.",
      "On Windows, clicking minimize, maximize or close in a window that is not maximized no longer hits the button next to it.",
    ],
  },
  {
    version: "0.8.9",
    date: "2026-12-14",
    changes: [
      "DearSQL now shows up in Open With for SQLite, DuckDB, CSV and Excel files on macOS, Windows and Linux. It never makes itself the default app for CSV or Excel files.",
      "An Excel workbook opens in one tab, with its sheets as tabs under the grid like in Excel, instead of a table per sheet in the sidebar. The sheet tabs scroll when there are many, and the workbook tab reopens on the sheet you left it on.",
    ],
    sparkle: {
      edSignature:
        "Ut+P2q2gxMeREWpyMRsSh3p/9jcQKvNKUlF7SvG6ONkdN2jI6/pCYIAnv+0zVl3Vm67DstTzTpBovhU+GnYhAA==",
      length: 22117440,
    },
    windows: {
      edSignature:
        "h3GTkpYU4A7U0ezCLI/q/AP+EJ6ioHI4s6Wtk3dQdHf47nsrPVc2hGcaweZxFuZOMANwKeuXlgKtF6ANvm8HBg==",
      length: 15896087,
    },
    windowsArm64: {
      edSignature:
        "EvjmRRean84GJ54ND5RXF2J+wdubAxohSV1JMZlRF7HoWlRDEYksYaHJbPLcsr3xXLpvmLPAXgAPsYUPyYiIBw==",
      length: 16311464,
    },
  },
  {
    version: "0.8.8",
    date: "2026-12-11",
    changes: [
      "Windows has a portable version: download DearSQL-x64-portable.exe (or the ARM64 one) and run it, with nothing to install. It keeps your connections in your user profile like the installed app, and tells you when a new version is out instead of updating itself.",
    ],
    sparkle: {
      edSignature:
        "bN5X6o8yJPaUAG6NY+8o544JbyqFqRsC3Pe6LIrwaN1XUAY4dxGMKl6RWQRO0MfutDgg396SIgBXjQsmZyDSAQ==",
      length: 22109980,
    },
    windows: {
      edSignature:
        "VUeZyRJOkNSsE6hp+MKcdp8B3T2bJiXT+82uXMvaVLckBOS4d8hkRrZRoClz48TqCRyfYHx9Rbu5YZ3K9it9BQ==",
      length: 15890526,
    },
    windowsArm64: {
      edSignature:
        "gSLVitktmnUaO0JmuDtD82aLPDpDjC2kV7+CunGBuWp/KfywsJ4r23+x1aBUJNN2BFn4HhKOepieTkimb63iAA==",
      length: 16302386,
    },
  },
  {
    version: "0.8.7",
    date: "2026-12-10",
    changes: [
      "Connections an agent saves with the dearsql connect command are tagged agent and coloured purple, like the ones it adds in the app, so they group in the sidebar and the agent can rename or remove them.",
      "DearSQL runs on FreeBSD 14 and later (amd64): the same GTK app as on Linux, with SQLite, DuckDB, PostgreSQL, MySQL, MongoDB, Redis, SQL Server and S3. Install the package with pkg; dearsql upgrade, run as root, installs later releases, and the app tells you when one is out.",
      "dearsql connect --save-as with the name of a connection the command line or an agent saved now updates it, so a moved SSH jump host or a rotated password can be fixed without the app. A URL with new credentials is tried as given before it replaces the saved ones.",
      "Opening a database or Excel file at the free tier's connection limit now says so, instead of doing nothing.",
      "Editing a connection that uses an SSH tunnel while it is open no longer saves the tunnel's local address as the database host.",
    ],
    sparkle: {
      edSignature:
        "Gp5pGE9QGXCzB3MGx6JIY8chnig4bjAoiFPLxi/VlDxX2+8IRDG4gk950k3qcNKkXjDJck2NPyymalsgBvKiBw==",
      length: 22107967,
    },
    windows: {
      edSignature:
        "/bqJQhAA/D5mSOvDHJbM0IURz0Nm4pht5NhayUvU0GRjzIoxmrNl5ozQnJIQAJq2hjchPo1XyWoDDst+AcwqBg==",
      length: 15893638,
    },
    windowsArm64: {
      edSignature:
        "yLET41TC1w94FNTTHJ3BMsooGskDCFscrMkhGHSVQuCMrpKPP0SJXRtY4tdw1T/LKrQHCXg8ggNg+62wV9JKCA==",
      length: 16301738,
    },
  },
  {
    version: "0.8.6",
    date: "2026-12-09",
    changes: [
      "Connection URLs can carry an SSH tunnel (?dearsql_ssh=user@bastion&dearsql_ssh_key=~/.ssh/id_ed25519), so agents and the dearsql command can reach a database behind a bastion host.",
      "Excel: a sheet whose name starts or ends with a space can be queried. Its table is named without the spaces (\"Sheet A \" is \"Sheet A\"), or gets _2 when another sheet already has that name.",
    ],
    sparkle: {
      edSignature:
        "bvykTKyUeGCeU/8SMx6YltRm5p5U6KrjpDvykalqeUHlfXtrBadWv70fxtp1dsY74KjktcDfXSfToD0Km25fBQ==",
      length: 22070430,
    },
    windows: {
      edSignature:
        "7Hp2q9J0j44U82wrx8dHQBG3TLQmQPyFEJ19Dq317TxThS8H01Z0KuaKqeWD7DASOkdhf4qhUcFDzCf7kToJBQ==",
      length: 15868725,
    },
    windowsArm64: {
      edSignature:
        "J/VrPtes7ZbSw6lcdB0d51uYko/JIesN3zazJ5wQnhe+19fQTuMxm8tho4vuFvk+sQLq9LnHAnagPXaPxLu2Aw==",
      length: 16275860,
    },
  },
  {
    version: "0.8.5",
    date: "2026-12-07",
    changes: [
      "Opening a file (dropped on the window, from the sidebar menu or from Finder) expands it in the sidebar and lists its tables, including a file that is already there. Before, the new connection stayed collapsed, so an Excel workbook seemed not to open.",
      "Right-click a database or CSV file in the sidebar and choose Show in Finder (Show in Explorer on Windows, Open Containing Folder on Linux) to find it on disk. Excel workbooks now have their own icon instead of SQLite's.",
    ],
    sparkle: {
      edSignature:
        "/DLrzfy3FQ97FDNkomd8XeDBe93ih7GUlfbAqShtJSa40vA5TVctn9pb0rjjJKmk86Kh+fCSv1qFoxysgIl4CQ==",
      length: 22067820,
    },
    windows: {
      edSignature:
        "v1aipOUL+RJ6okP3dyPkFmCjHgq7455DqDDS5hEopKWWy7x5kjczfuf4oN9L2PD19aNnL5Gt8KFbv8pfcZ22Aw==",
      length: 15865821,
    },
    windowsArm64: {
      edSignature:
        "InGQP38MQRWK6MYDWclrxv35XOYRYwjifo9+HszzOyU6iOoeCHDb9FeY+livI2KKBqii47IfDKQQSp+VLJ2TDA==",
      length: 16273905,
    },
  },
  {
    version: "0.8.4",
    date: "2026-12-05",
    changes: [
      "Assistant: connections the agent adds are tagged \"agent\" and coloured purple, and the agent can list, change and remove its own connections (each change asks you first). Local SQLite, DuckDB and CSV files save without asking.",
      "Claude Code plugin: the agent can run writes (execute_sql), and Claude Code asks you before each one.",
      "Table inspector: the Value tab's editor is flat, and the Metadata tab drops the column filter.",
      "Agent tools: run_query accepts a plain EXPLAIN of an UPDATE or DELETE, which only plans it; EXPLAIN ANALYZE of a write is still refused.",
    ],
    sparkle: {
      edSignature:
        "QmmIuhYc/8DZGM4Fk0GmczI1v4z2DP5zqrOdFW4G7MVtgcrKsETG+Bzvs5BT+ePAU4RBlhGwPs6WNTc3rItjDA==",
      length: 22066916,
    },
    windows: {
      edSignature:
        "LGRW6/Sk6uk2CSw5a0B3lfGRt7RfZp4LSbiC4zMUJ1J/cgbCWgi1EPcN7wcZBuT9g9aG60mruSZwSAUfZuhIAg==",
      length: 15861876,
    },
    windowsArm64: {
      edSignature:
        "ceNAx6yTNY4Hjl619QjVlR9Zrh/s7kxTKciEjGgINgEMJO6Q3wFpCswT7d3hA4oF+yEC1oiaA6xgEI5RkGYmBg==",
      length: 16278190,
    },
  },
  {
    version: "0.8.3",
    date: "2026-12-02",
    changes: [
      "SQL, MongoDB and Redis editors (with their unsaved text), table viewers (with their filter, sort and page) and CSV files reopen when you restart DearSQL, including after an update, and each workspace keeps its own. A tab connects only when you switch to it. Turn it off in Settings → Tabs.",
      "Table viewer: a filter that is not valid SQL shows the error instead of \"No rows match the filter\".",
      "Windows on ARM: a native ARM64 build, with its own installer and updates. Oracle connections are not available there, since Oracle publishes no Instant Client for it.",
    ],
    sparkle: {
      edSignature:
        "HDBHAflOC5kknjMVEnk+qDIjL5dIdhr/AQCHcFjixc8GmeUwsCJ/23wND6UfOucx4ZwDvFJ9+CuRh8QiGdvoAg==",
      length: 22058213,
    },
    windows: {
      edSignature:
        "0eTUVzMEU00BUFH5P8tXYMuS+dysAvsTP5G5KMaj1FUYCCCI0ucQw37S41FnMoD138MIalx+Kw5alK+bMBx2Dw==",
      length: 15855816,
    },
    windowsArm64: {
      edSignature:
        "e8wgxAjZA8b93TJp+PmYuxJ9taEEl3cULa2t4kwuZz7swh+9iQTKMkbwPBo7pihwDo2FHU61+AWe5QX4wuZpCg==",
      length: 16265944,
    },
  },
  {
    version: "0.8.2",
    date: "2026-11-29",
    changes: [
      "SQL Server: queries returning sql_variant columns (SERVERPROPERTY, extended event settings) show their values instead of crashing on Linux or showing raw bytes.",
      "Linux: exporting tables no longer crashes when the save dialog opens.",
      "macOS 26: the app icon's background follows light and dark mode.",
    ],
    sparkle: {
      edSignature:
        "w8yy1p02fVYc7IqNbPJO0Sgx/ArElffzex/Wo9uas+8BdxWGidXvUKA0regKsuMPARJGRzyu/xIAz4xPSUwIAw==",
      length: 22053582,
    },
    windows: {
      edSignature:
        "s+aNzPSQzYC8SRP3ctIIk6dDTO96BnFat22Idd37q+isgTWmziuF0ACXgJwTzZLqbgnlnOToXze/hY0NQlGqAg==",
      length: 15840494,
    },
  },
  {
    version: "0.8.1",
    date: "2026-11-22",
    changes: [
      "macOS: in-app updates work again. If 0.7.7 or an early download of 0.8.0 showed \"An error occurred while running the updater\", download DearSQL once from dearsql.dev; updates install by themselves after that.",
      "iCloud sync is now a choice in Settings → iCloud, off by default. If you synced before, turn it on there to keep syncing.",
      "The New Connection dialog opens instantly, even with many saved connections.",
      "The SQL and MongoDB editors give the full width to the editor and results: the Assistant side strip is gone. Open the assistant chat from a connection instead.",
    ],
    sparkle: {
      edSignature:
        "xfdrnHwkAmLALiWY/dHk8Cqw0hakFYFR+h4je1kGguJRmlRmMmDaRGjknz2aFT+3pdLPvOVlXMi/pUxh0XCDAA==",
      length: 20565586,
    },
    windows: {
      edSignature:
        "6Xzjig5dLWJfvNX4bgjm43cW3+y6R4XOLeBSEbozpHSHy7jWwKMxQ26FQJDGPIa9kC7PdEg+sAFZqhTYJMnkAA==",
      length: 15840400,
    },
  },
  {
    version: "0.8.0",
    date: "2026-11-21",
    changes: [
      "Excel workbooks: open a .xlsx and query its sheets with SQL (each sheet is a table), import a sheet into a table, and export tables or query results to Excel with real numbers and dates, a bold header and filters.",
      "Report-style sheets read correctly: the header is found below a title, empty side columns and blank rows are left out, and an error cell such as #N/A no longer turns a number column into text.",
      "AI agents work with Excel too: they see how each sheet is laid out, and can save a query's rows as a spreadsheet (export_query, or `dearsql export report.xlsx \"SELECT ...\"`), with your approval in the chat.",
      "Results and table grids draw up to 50x faster on wide results, and Shift with the arrow keys, Home/End and Page Up/Down extends the selection.",
      "Cancel in the SQL editor stops the query on the server, not just the wait.",
      "A System theme that follows the macOS light or dark appearance.",
      "Faster paging through table data and faster table lists on MySQL.",
      "Agent tools reconnect a dropped PostgreSQL session by themselves, and can read a long value whole.",
      "`dearsql connect --save-as <name>` saves a connection under the name you choose.",
      "The window is outlined while you drag files over it.",
    ],
    sparkle: {
      edSignature:
        "os6a2MW7LfBAyP84caBVqCw1inKtyXSGF2heSQmIoge+OShj+Qs5nMOnbOucYP8Q9lLdR5QJG0cMpt9uvBEcDw==",
      length: 20583497,
    },
    windows: {
      edSignature:
        "RlU21lZxgxNHrI0Qpew8PCiDzYu+2T1NTevE2HP1f8XihBK1dvKSeNvt4m1h8DauMWR7IkpLyxGRvaLFcgJMDQ==",
      length: 15847875,
    },
  },
  {
    version: "0.7.7",
    date: "2026-11-14",
    changes: [
      "Windows: DearSQL installs with a setup program instead of an MSI. Updates now install in the background while you work and take effect when DearSQL restarts, with Restart Now or Later. Updating from 0.7.6 runs the setup once, keeping your install folder, shortcuts and settings.",
      "Typing with an input method (Chinese, Japanese, Korean, Vietnamese) composes right in the field on macOS, Windows and Linux, with the usual underline and candidate window.",
      "Colour emoji show in results, editors and the chat, and Korean text shows on every desktop. On macOS, Ctrl-Cmd-Space opens the emoji picker.",
      "A refreshed theme: primary buttons in the accent colour, rounded menus and popups, and light-theme popups on white with a border.",
      "SQL editor: Left and Right collapse a selection, typing after an undo clears redo, and the comment shortcut uses # in Redis.",
      "Windows: on a machine without a usable GPU DearSQL draws in software instead of failing to start, and a minimized window draws nothing.",
    ],
    sparkle: {
      edSignature:
        "Yg4nh19mjiC96OiOjfJ5eprKjt5FA6VaEM7FGPJLSWxin3bE2huGrkN8kipFZcwIkRLcr6IGXgQZup10DHpwBg==",
      length: 20227463,
    },
    // no installerArguments: 0.7.6 cannot close itself for a silent run, so its update shows the wizard
    windows: {
      edSignature:
        "BUs0C+/zMRY/rVlu98pEGBWMaIGqJYvNHlwO+tG/KQhh818jgF6JQf00QBuTdI91BleUVAyrXXZ2ruPS91kcCg==",
      length: 15567765,
    },
  },
  {
    version: "0.7.6",
    date: "2026-11-11",
    changes: [
      "SSH tunnels run inside DearSQL instead of through the ssh program, so they work the same everywhere: password and passphrase-protected keys now work on Windows too, and many connections share one SSH session. ~/.ssh/config aliases and known_hosts still apply; jump hosts (ProxyJump) and ssh-agent are not supported.",
      "The title bar is drawn in the app's theme on macOS, Windows and Linux: the sidebar toggle, new connection, workspace picker and settings sit in one row beside the window buttons, and a double-click on the empty bar zooms the window (on macOS, or minimizes it, following your Dock settings).",
      "Alerts, prompts and the license dialog look the same on every platform, in the app's theme.",
      "An idle window no longer redraws frames that haven't changed, so DearSQL uses less CPU and battery while you read results (macOS and Windows).",
      "A new app icon: the orb on its own, without the dark square around it.",
      "`dearsql --mcp` sees connections saved after it started (with `dearsql connect` or in the app), so an agent can use them without restarting.",
    ],
    sparkle: {
      edSignature:
        "12ge4//oQho2omDs3lAMXk0W9TRdk9PoAn1gGi9PzvES7qb8QrazxGRogPOnZ2SFyzF+9NbN4u/5+8RObx8pAg==",
      length: 20203481,
    },
    windows: {
      edSignature:
        "hvCNX7RsO7o78TdA6L7JGxSwfpnWC8t/CakJRd2TJZILRW8G8VBRbssY6/L5u9+5dvZw6Lkzk50T4DsQ8fc8BQ==",
      length: 17211392,
    },
  },
  {
    version: "0.7.5",
    date: "2026-11-09",
    changes: [
      "Grok (xAI's Grok Build) joins the coding agents in the chat.",
      "`dearsql upgrade` installs the latest release from the terminal, over the copy you run it from.",
      "Claude Code, Gemini CLI and Codex now run on Bun (yours, or one DearSQL sets up the first time), so an older Node from a version manager no longer makes them quit right after starting. When an agent does quit, the chat shows its last output.",
      "Agent sign-in: Codex moves to the maintained codex-acp package (the old one picked a model ChatGPT accounts can't use), and Claude Code's Log in with Claude opens a Terminal running claude /login, with Continue in the chat.",
      "Gemini's Log in with Google opens your browser even when DearSQL was started from an SSH session.",
      "The model you pick for an agent is remembered for its next chats, so Codex no longer starts on a model from its own config that your account can't use.",
    ],
    sparkle: {
      edSignature:
        "hS9idiNmyfKilzZ48moFXu5e/hyzHMSQuiZZFPB4YSCudwMYS32wPNkNwDI3W4odYsTmgzZC2N2UF/cmjiqQAQ==",
      length: 20512091,
    },
    windows: {
      edSignature:
        "7DnX7nO/EarLQSbZRZlvIV0fKC90cid4kHcm/J4X4g2fzodNDUaQlHSJ3FZ91dHkmPoWa2jewxEAjQPU8S+DCg==",
      length: 17182720,
    },
  },
  {
    version: "0.7.4",
    date: "2026-11-08",
    changes: [
      "Compare Schema With: pick two databases of the same kind (dev and production, or two schemas) and get a script that would make the first match the second. Nothing runs until you click Run.",
      "Review Indexes: a database's unindexed foreign keys and redundant indexes, with the statements to fix them, opened as a script.",
      "Profile: a table's nulls, distinct values, min and max and most common values per column, in the inspector's new Profile tab or as a query from the table's menu (Profile Columns).",
      "ScyllaDB connections, on the Cassandra backend: keyspaces, tables, CQL editor and completion.",
      "Cassandra and ScyllaDB: TLS + Verify Host checks each node's certificate, TLS + Verify CA refuses to connect without a CA file instead of skipping the check, and table DDL comes from the server's own DESCRIBE.",
      "Coding agents: profile_table and diff_schema, over MCP and as dearsql commands.",
      "Query plans: Explain in the SQL editor shows the plan as a tree on PostgreSQL, MySQL and SQLite, and flags likely problems: full scans a filter mostly throws away, tables scanned once per join row, big or spilled sorts. Analyze adds real row counts and per-step timings, with slow steps and bad estimates highlighted.",
      "Charts: query results and tables can be drawn as bar, line, area, scatter or pie charts, with grouping by the X column.",
      "JSON view: results and tables switch between the grid and the rows as JSON.",
      "Delete preview: saving deletes shows the rows foreign keys reach in other tables, deleted by a cascade, set to NULL, or blocking the delete.",
      "Open Quickly: press ⌘P (Ctrl+P) to jump to any loaded table or view by name.",
      "SQL editor: query parameters. Write :name in a query and DearSQL asks for the values before running.",
      "SQL editor: a play icon next to each statement runs just that statement; hovering it outlines what will run.",
      "S3 browser: a Type column, multi-select (click, Shift, Cmd, or drag across rows), and Copy, Cut, Paste and Delete on the selection, also across buckets of a connection.",
      "Coding agents: new tools explain_query (the plan with its warnings), review_indexes (foreign keys with no index, indexes another one covers) and explain_finding, two MCP prompts (diagnose-slow-query, review-schema), and S3 tools (list_objects, read_object, copy, delete, upload, download), in the assistant chat, over MCP and as dearsql commands.",
      "Claude Code plugin: `/plugin install dearsql --marketplace dunkbing/dearsql` registers the tools and a skill that teaches the workflow; Codex can use the same skill.",
      "SQLite: foreign keys are enforced by default, so ON DELETE CASCADE and blocked deletes work as declared (SQLite itself leaves them off).",
      "SQL editor: syntax checking uses the database's own parser on PostgreSQL, MySQL, MariaDB, SQL Server, SQLite, DuckDB, CockroachDB and TiDB, so valid queries such as ::casts, RETURNING and ON CONFLICT are no longer flagged. Other engines are no longer checked.",
      "SQL editor: syntax errors are underlined where the database stopped reading, with the message on hover.",
      "SQL editor: Opt+Backspace deletes a word and Cmd+Backspace the rest of the line (Ctrl+Backspace and Ctrl+Shift+Backspace on Linux and Windows).",
      "SQL editor: typing in long scripts is faster, and an idle editor no longer re-highlights its whole text every frame.",
      "SQL editor: selected text is easier to see, and errors such as a write on a read-only connection show in the results again.",
      "Sidebar: schemas with around 1,000 tables and views open in a quarter of a second and scroll smoothly.",
      "A frame-rate counter in the bottom-right corner, with Settings → Performance to hide it, turn off VSync (macOS, Windows) and pick a frame rate limit.",
      "Assistant: agents found on your PATH start when DearSQL is opened from the Dock or Finder.",
      "Assistant: the chat input lines up with the conversation instead of running edge to edge.",
      "Assistant: a reopened chat shows your messages as you typed them, without the schema DearSQL attached, and Chat History has New on its menu.",
      "PostgreSQL: index columns show in key order, not table order.",
      "SQL Server: a failed query shows the server's error instead of \"General SQL Server error: Check messages from the SQL Server\".",
    ],
    sparkle: {
      edSignature:
        "H/xekIWU9IIjrIoPpHNA90X35wQRwaMPhsDUlhFQ05bm0xhuMs2AnSWS0KpijE/7lIbbcoPlcFhDtH3xs5UVDQ==",
      length: 20511202,
    },
    windows: {
      edSignature:
        "ZLj5l8w4lMwFm56EpY8eM7l2ZEExmxFh0tBdP/ahK0I+s/IXlrkmW2FACvoxg8lqSRaPOWXESpusUmT6GFpwCA==",
      length: 17186816,
    },
  },
  {
    version: "0.7.3",
    date: "2026-11-08",
    changes: [
      "CSV files open in a spreadsheet-style editor: edit cells, paste blocks from a spreadsheet, insert and delete rows, undo, and save back in the file's own format. Filter rows with a SQL condition.",
      "S3-compatible object storage: browse buckets on Amazon S3, Cloudflare R2, MinIO, Wasabi and other S3 services, with upload, download, delete and share links.",
      "New connection types: TiDB and CockroachDB.",
      "Command line: dearsql connect with a URL or file saves the connection, so it shows up in the app too.",
      "Assistant chat: select and copy any message text, tables and Mermaid diagrams render, and SQL code blocks are highlighted with a copy icon.",
      "18 themes to pick from in Settings: One, Ayu, Gruvbox, VS Code, Catppuccin, Solarized and GitHub in dark and light, plus Tokyo Night, Nord and Dracula.",
      "Ctrl+Tab lists just your tabs and matches the other menus; menus and dropdowns are roomier.",
    ],
    sparkle: {
      edSignature:
        "eRfLN3Q///YP1f7xolwpCdcvascvVY+h+of4zl0R+9s2RG9Jbh0LsH5PBlDgof6wDyhcKdlG6yol9L8Bm8ziDA==",
      length: 19998922,
    },
    windows: {
      edSignature:
        "Ha4G/Cu2EUohQVQn9xR1N5sZwjxfgPHtXtciL8eG6XgKd8EhTt87rPhfHPHcws80At04gjI0oAQWK3v7I1XTCw==",
      length: 16740352,
    },
  },
  {
    version: "0.7.2",
    date: "2026-11-07",
    changes: [
      "Command line: your agent's database tools run as plain commands too (dearsql search, describe, query and more), and dearsql --tui has a new look.",
      "Uses noticeably less memory, and the download is smaller.",
      "Saved passwords are encrypted with a key kept in a file in ~/.dearsql, so the Keychain no longer asks for access. Switch back in Settings → Security; installs already on the Keychain stay on it.",
      "New font (JetBrains Mono), clearer table headers and centred row numbers.",
      "Cassandra: fixed a crash when disconnecting while the keyspace list was loading.",
    ],
    sparkle: {
      edSignature:
        "xVafyTT08FAsfgNbuycoW8O8JEVBddWQ+VZm5qPdO3k1mhXKdNGSCyLtwUwQGZth5Hub8UBeS30ELdADqAo2AQ==",
      length: 18704979,
    },
    windows: {
      edSignature:
        "6GAu/K9HmKcQ5rz4k749uQ0bH77a5WGKmIvhtwJ05jGi1eq2KK1Hq8l1oOpxFcTgg/WUsaRFlaR0rAMQa9kGCg==",
      length: 15253504,
    },
  },
  {
    version: "0.7.1",
    date: "2026-11-04",
    changes: [
      "SQL Server (macOS, Windows): the Encrypt option now really encrypts the connection, so Azure SQL connects.",
      "Linux: the AppImage now runs on Ubuntu 22.04 and other systems with glibc 2.35.",
    ],
    sparkle: {
      edSignature:
        "haHttjzhO9aHTbglyTKAfiVfgVZdvJmY93tCdZuV6DxsJHtY+QSoWCO8t4j5RGIKSppySZvqb942Hav2wU5iDA==",
      length: 22114014,
    },
    windows: {
      edSignature:
        "sivbBGiESmJRuzEEjU6ocB06NNK48rqsgPP9br6kZCRcNhssJ6VkBO886kJKB+xUmslNGn9l24+OIKoi/fX+BA==",
      length: 17223680,
    },
  },
  {
    version: "0.7.0",
    date: "2026-11-04",
    changes: [
      "AI: the agent can change data and add connections after you approve it in the chat; production connections always ask.",
      "dearsql --mcp: connect by URL or file, --allow-writes to let agents run changes, and dearsql --version.",
      "PostgreSQL: much faster table list on large schemas.",
      "PostgreSQL: real type names for enums, domains, extension types and arrays.",
      "SQLite: BLOBs and values with NUL bytes load intact.",
      "Clearer buttons in dialogs; custom background shaders removed; smaller downloads.",
      "macOS: sharp app icon at small sizes.",
    ],
    sparkle: {
      edSignature:
        "rbn4r0zWQpvVIVxMqNdOc6fXlwWc/8UfkKpOFGGCQvhTVMFCHHJe9BYdDo5lmtHgU1Tpx9h8FcX9nNTtRmtgBg==",
      length: 22112813,
    },
    windows: {
      edSignature:
        "oI0f3Wo3hfeKPvMXebXTJFyo++aqy+X9gayqef5OupSVGwBQRvr2uEj4vYynGbnX1pKVmLiM7DOkz6a4phSeBA==",
      length: 17231872,
    },
  },
  {
    version: "0.6.0",
    date: "2026-10-11",
    changes: [
      "Command line: dearsql --tui terminal client, --mcp server for agents, and --lsp for editors.",
      "Schema-aware SQL completion: aliases, CTEs, dialect keywords and column types.",
      "Table DDL: Copy DDL, Export → DDL, and a DDL tab in the table inspector.",
      "AI: assistant chats per connection with chat history; rebuilt agent database tools.",
      "Colour and tag connections, and group the sidebar by tag.",
      "Export and CSV import run in the background with progress and cancel.",
      "PostgreSQL: stream large results instead of loading them whole.",
      "Linux: ARM64 (aarch64) AppImage.",
      "Fix UI freezes when closing tabs or disconnecting during slow queries.",
    ],
    sparkle: {
      edSignature:
        "YiqIPuQIzO7OSyIQUIo4mUEGqYho+MRpi9n0qqURizSR/UnQTo+UsDVd/I6TokE5tBpW6iJ9oI19mW6KxgASAw==",
      length: 29118418,
    },
    windows: {
      edSignature:
        "EJG4sWbR9TTiaEOPxOZ87OAex+K33YFzmqIIxvrijRnEal5ugOJbueI7nGjZa4w03qs+Al4A7UXm3h685VyGDA==",
      length: 17203200,
    },
  },
  {
    version: "0.5.0",
    date: "2026-09-26",
    changes: [
      "Add DuckDB backend, with CSV file support.",
      "AI: sidebar tab driving Claude Code, Gemini CLI, Codex, Cursor and Antigravity over ACP, with model selection.",
      "Follow foreign keys to the referenced row.",
      "Add read-only connections.",
      "Export to Markdown and HTML.",
      "Windows: enable Snap Layouts for the title bar.",
    ],
    sparkle: {
      edSignature:
        "QqXmLEk5KYQvXBIzBfBJmL4p91UAQPtx2Lg6S5LvwKbH7HY0ctmy35PfTwauxzyLBDBpUnV0JOtfxKoli4lMCA==",
      length: 27133168,
    },
    windows: {
      edSignature:
        "c4/QnqbUh6JD2K4eGRk24pefSdmbVC9OrQ5z9OHG2vwn+leCWpc46f58NxOGEixuEIKx0C23VtjmBsdXIInrDg==",
      length: 15994880,
    },
  },
  {
    version: "0.4.14",
    date: "2026-08-24",
    changes: [
      "MySQL: import and export a whole database as a SQL dump.",
      "Add multi-row deletion and select all.",
      "Encrypt saved credentials with a per-install OS keystore secret.",
      "UI polish: tab bar, buttons, controls, dialogs, and smaller scrollbar.",
      "Fix light-mode table buttons.",
    ],
    sparkle: {
      edSignature:
        "LZ/2L6TmNX6cVIJvVvfrcodAMVYMd8IZJHj9dK6newktWEV/VTZS6uQeguR1NABUGe3RtzxtXrim46zwxkzHBQ==",
      length: 14686971,
    },
    windows: {
      edSignature:
        "shjnoWmInyyfnEOQQDlCFRGnuK/Wxm0FRtbdXUxkI+mppADcKYaZ3vB6CUnmZUF3Xc01zCeUwoytHFkVhSA3BQ==",
      length: 8523776,
    },
  },
  {
    version: "0.4.13",
    date: "2026-08-10",
    changes: [
      "Add query timing waterfall for PostgreSQL and MySQL.",
      "SSH: support private key passphrase and surface SSH errors.",
      "MySQL: connect without a default schema when no database is given.",
      "Show last shader error.",
      "Fix database drop by deferring it out of the render loop.",
    ],
    sparkle: {
      edSignature:
        "a5gG7dRHlkHV56uK+JIkfgx62y00ZSGY9wpOpnTFtTJKFHsRZSFKrrSO4j86QWGKLLkXhml1yXJZRz9MJ4AXBA==",
      length: 14639702,
    },
    windows: {
      edSignature:
        "bFrVx5jPsmOVLWeRAgpJR/Is6cTzFHV0GvwFyP6v2IfyrkVZHg/sm/lvo8+5ew4leN3yJtTAvHOr2uMk7trgDA==",
      length: 8491008,
    },
  },
  {
    version: "0.4.12",
    date: "2026-06-15",
    changes: ["Fix save/load shader."],
    sparkle: {
      edSignature:
        "ZPiZycD3D+H5bzEJhjqnHZ7k9X34bAjVZMz8N/7WEuExealI5jGt6g8D7v8JdyLpq1gzAD1+KcdBLM854jHuDg==",
      length: 14634418,
    },
    windows: {
      edSignature:
        "gugVS8AMDyXLpd+0nb/fM6t6WTtPKGNAUjhGOV9+eeaqb08SV4CBpMyfbFnUcGNm7XAw5QAaGGsMgYTFpj6LCw==",
      length: 8482816,
    },
  },
  {
    version: "0.4.11",
    date: "2026-06-14",
    changes: ["Add custom shader."],
    sparkle: {
      edSignature:
        "5aK+KV7wXG9TJcr24XczfEi6wJwcs/zKQPmdLyh3z/cKfgnWkPwgw6iKLYuQtMrO+7plHTW6zPUhJ9SckpDNDA==",
      length: 14634241,
    },
    windows: {
      edSignature:
        "OrPgtZfdztHDCBKT6ocx1J/Qjg1cDsyK0+Bv3GL5avnTDkw89pjfFEOQdkUDThSOjPnpd8SAa1GLbDOlqrcyBg==",
      length: 8482816,
    },
  },
  {
    version: "0.4.10",
    date: "2026-05-21",
    changes: [
      "Replace platform-specific connection dialogs with a unified ImGui dialog.",
      "MSSQL: display SQL Server PRINT messages in query results.",
      "Add connection URL parsing.",
    ],
    sparkle: {
      edSignature:
        "+QX9OUXtDS4jHo7hF4XJbWqQ9MuP4W/Goz5fBZb3R2xp+gQgP9HEimVzotYhQmdCgUsfe+3K3vKOC0bOzps1Bg==",
      length: 11443851,
    },
    windows: {
      edSignature:
        "DxuG/iwQW3YcWWMSGZ0zTPdtbOHd2L82VdcVWe7tvOChqIViIdQVRZm+6i4KGFa8Sm5rKM2C5YOCP3cBPbnLAg==",
      length: 8486912,
    },
  },
  {
    version: "0.4.9",
    date: "2026-05-20",
    changes: [
      "Add table cell context menu.",
      "Add duplicate/delete row buttons.",
      "Add cell copy/paste shortcuts and selected-cell border.",
      "Add total row count badge.",
      "Fix: bundle modern type2-runtime in AppImage.",
    ],
    sparkle: {
      edSignature:
        "R2ZR7ocd7ftCgrTN6zr/L/cQU8F8DuakBkQI/GyojRaVjaLRPy7G1F7G/balbC5BptD5HVbWuboWC227rHr1CA==",
      length: 11424799,
    },
    windows: {
      edSignature:
        "67nkjsn6SUDDLeIvdL3edT1xfBtZDM3+tDbVi1Jf5aQdsFupNQu6FmmOek1nnJZ2cJhCyPS9ir+33pdYZEm+Dw==",
      length: 8466432,
    },
  },
  {
    version: "0.4.8",
    date: "2026-05-12",
    changes: [
      "Show table size in sidebar for PostgreSQL and SQLite.",
      "Fix sidebar: keep scrollbar from shifting layout.",
    ],
    sparkle: {
      edSignature:
        "POItYG0cZFNPW++xyP7uhFeNGaef1aa4VEiCzifi4LtBQRJBgP23gq247vscy+/tuzOVdaRvkxm+ZfT3u7cPBw==",
      length: 11416314,
    },
    windows: {
      edSignature:
        "dQzJSv+2f7ByrzCXdtHHxiikL3rZcGEBj1ON6bZPAaW+aMWnpxXpogV1bieYWExlH0EkKTMfnnRFARrmxw5TCw==",
      length: 8454144,
    },
  },
  {
    version: "0.4.7",
    date: "2026-05-06",
    changes: [
      "Fix CJK (Chinese/Japanese/Korean) rendering in sidebar.",
      "Fix MySQL: force TCP protocol and correct sslmode verify semantics.",
      "Fix CSV: async file load and tighter toolbar.",
      "Show full error messages.",
    ],
    sparkle: {
      edSignature:
        "S+QEAKzrO6UA1NmKeS2gc9fCvDXlmnRgr4MjeNS4XrCnlPgnQDIYk1dr5n9LQmVHPRQ9ROAxHaIvxhiFugWZCQ==",
      length: 11411836,
    },
    windows: {
      edSignature:
        "uvJeoS/RbENaRh8eoHMc9cufT+/RoNm1d78ttq2YDAZ6P1pynd/ryJlufAUMEzvxVMtUz4VJMtH33pgQLu98Cg==",
      length: 8450048,
    },
  },
  {
    version: "0.4.6",
    date: "2026-05-03",
    changes: [
      "Cassandra support.",
      "Sequence viewers for PostgreSQL and SQLite.",
      "Schema filter badge in the sidebar for PostgreSQL and MSSQL.",
      "Diagram UI improvements.",
      "Table view: horizontal scroll now tracks correctly during arrow-key cell navigation.",
      "Table view: bool-cell click reliability.",
    ],
    sparkle: {
      edSignature:
        "725MnE5wgwPnzdmYRAN/qv0NoRebARbgporuAg4lL3htoMnmjU1Xo0sDNxXPdhcBWhXykOTOnIBBYBbhoofPBg==",
      length: 11410819,
    },
    windows: {
      edSignature:
        "TTKZmyrDE5cdz3TX7qcK1RQDk53SO8ZPsoA1zERjABLdieVw4bEalsKn7KbjyZwOPyZNpnnGCxVubx52hOCtAg==",
      length: 8445952,
    },
  },
  {
    version: "0.4.5",
    date: "2026-04-24",
    changes: ["Add Postgres backup and restore options."],
    sparkle: {
      edSignature:
        "4qYto2zaB4uB7eFjkP7gl7uqB4mjrdwBkOZFezrJASdJCjCJfvXxhQH85rytRlT7H6TVgIYtc/5G9W2Y3BxbCw==",
      length: 10553697,
    },
    windows: {
      edSignature:
        "IHO5I2yDNpZFkHlldtwF/EmjehTnjs799oZ8jctxMJVDDrqjvIhdgIGwABT1UK8MvAteLK7Gmdu3SHftskyHBA==",
      length: 7970816,
    },
  },
  {
    version: "0.4.4",
    date: "2026-04-22",
    changes: ["Add table cells selection."],
    sparkle: {
      edSignature:
        "/9hxzx6m22f9WkaFyVMXlv9WV1fNAaAM0SH85nuoRhMoFXNRuYILiUTgzVHkF+FOa+OPSEvFXEfAyhn+N3FnCg==",
      length: 10533095,
    },
    windows: {
      edSignature:
        "Uznd31v74P0cCb0sxDUEhWjxK2u2c6uoUsnxOZd+URN906TtAvCvnrpEWWjkCBeGnvlh30eKgNDIlDvW2PblBg==",
      length: 7950336,
    },
  },
  {
    version: "0.4.3",
    date: "2026-04-14",
    changes: ["Refine UI.", "Bug fixes."],
    sparkle: {
      edSignature:
        "uBCNuvdq/AGBos2DdUEojuNlrqO0oeUrHf3JfaH0BHPSJKqUrVNipwc+wwRKcNYcG760fYJMynlSmHFy/z2DAA==",
      length: 10534225,
    },
    windows: {
      edSignature:
        "XQsI6smDpn3kfH2ZiohGjj2U7ZLxZJVAGQXycrAaJ9jMkqs8uVioM7dwP1yx2bqRvWhWfJD4jUub5XbO8CDQBw==",
      length: 7942144,
    },
  },
  {
    version: "0.4.2",
    date: "2026-04-12",
    changes: [
      "Add auto-increment support to table editor.",
      "Optimize GTK cursor updates on Linux.",
      "Add date/time picker for table cell editing.",
      "Fix menu popover styles.",
    ],
    sparkle: {
      edSignature:
        "mGvMX0JrTDqAi+hOOq+VhdoWwF048RSz8n1GMwNCoBa337vg9k9UkPQtvpeI1bXuOaLGUluwN696QaetEHLdCg==",
      length: 10534275,
    },
    windows: {
      edSignature:
        "hF6rhXnSl1hW4zU8hCpPRxMrRXGF8TmUCgrW0Q8csz0CnCg0W15as63Q01t4pPepum/NYqriYycZ63fzzXvMCg==",
      length: 7999488,
    },
  },
  {
    version: "0.4.1",
    date: "2026-04-08",
    changes: [
      "Render boolean cells as checkboxes instead of t/f strings.",
      "Show 1 line for table cell only.",
      "Fix auto-complete input: anchor popup to input, not end-icon button.",
      "Fix text editor: correct line numbers and click hit-test when scrolled.",
      "Fix text editor: jump to line edge on up/down at first/last line.",
    ],
    sparkle: {
      edSignature:
        "9BzhftAbIDwOk9IsXO85Rm9Wd5nVbrYkd5NyqHYFisrkAo3AQ2F3jqY5BNhkymc5YHdWvkLsbI32WKugz4exAg==",
      length: 10515734,
    },
    windows: {
      edSignature:
        "aToEY09ORdbqEoO+qE5xRZGNigMBFIUGQQu/LPx3sWRnmyHt4WTEW1qFAfSU4u/qJsj5TdnFVPhTRFcxWw3CCQ==",
      length: 7811072,
    },
  },
  {
    version: "0.4.0",
    date: "2026-04-07",
    changes: [
      "Fix filter auto-complete.",
      "Fix Japanese/Chinese fonts.",
      "Display routines/functions node.",
      "Add routine viewer tab.",
      "Show/hide db from the list.",
      "Improve save dialog: SQL editor, editable SQL, cmd+s shortcut.",
    ],
    sparkle: {
      edSignature:
        "4tLbUmzziB6Mm+Rq6ktJyXfTclMitLdMTODAElTJ4I3zcwQP4VwoQOLCO908u7T4UHQ3mflVi+VqFzFe+t7kAQ==",
      length: 10504016,
    },
    windows: {
      edSignature:
        "AwwpLUCRFDUlPoQw1pruEEBPe9jjKLpGzSuoMX/vv0DauYAVsLY3lYQMlZxPuPCqTElZNmyH5ryV1JxcOHkOBw==",
      length: 7802880,
    },
  },
  {
    version: "0.3.7",
    date: "2026-04-03",
    changes: [
      "Make tables selectable.",
      "Update app colorscheme.",
      "Bug fixes.",
    ],
    sparkle: {
      edSignature:
        "MMMENJaEdAxe/v80rST2R8BJQV9w7NS/Yj28qxetA6/YYubn6VQBMhplXpWMRadlbwWRBQj6EKdMiqHBZJgSAQ==",
      length: 10004011,
    },
    windows: {
      edSignature:
        "UEwHcACQrc5mKSYKAVLYAS15bb45rMqkIm2zljYlvI5Pz5OZEFGtXGDer6nIa/QasyE+9PJqPnBc12ynAgZ1DQ==",
      length: 7385088,
    },
  },
  {
    version: "0.3.6",
    date: "2026-03-31",
    changes: ["Bug fixes."],
    sparkle: {
      edSignature:
        "SRieqOdy4VUO0guyiv7UGb4xus+hRnhcfYV+FYadMzf3pNqUhtGGDtkdqpaIoOlFM0wdAxXa4/Arvz76BwlCAA==",
      length: 9989952,
    },
    windows: {
      edSignature:
        "nWHpQz6VOrrcbuCb4V/S00G/QGed3SMyNWXM+9Urbus6wvu5bFRUK+pR7Xdy26WJZ8VrWzq0Pri8/PloneCcBw==",
      length: 7376896,
    },
  },
  {
    version: "0.3.5",
    date: "2026-03-25",
    changes: ["Bug fixes."],
    sparkle: {
      edSignature:
        "WCP9E0Bc+A1N6RKMJFwjeiRDa5oPmddGsdlwp9MnHFCMNCsaN87Oxo5fMjkWkx0tARvBn8d8tDugrfnFLcKVAA==",
      length: 9973571,
    },
    windows: {
      edSignature:
        "0eMZpXb2GDAT0uzvSmVb15oTIS0cYG8ZppO/0R0xyu88hR+2O2oVgAnvAU34wqVxxy0nbbS6VKJi5pm99LS4Dw==",
      length: 7360512,
    },
  },
  {
    version: "0.3.3",
    date: "2026-03-22",
    changes: ["Fixed saving scripts."],
    sparkle: {
      edSignature:
        "ZxWRWSDbFpsPx1iFlU1DzwE3lm7zoPz/wTCjXX2MavCnuOfpLB3iOKk0h6UdJd1hLGcP8HyU1mKs0uQsyQqxDQ==",
      length: 9850386,
    },
    windows: {
      edSignature:
        "5FAmCdzOFA4HLE5AU9SO+KTdZ1jDZNVkzWMhAFWXK2wsIKFJP/9E3xr8uGIsIXFHZB80gr7pLOyFZA7qKMtqCw==",
      length: 7303168,
    },
  },
  {
    version: "0.3.2",
    date: "2026-03-21",
    changes: [
      "Added SQL query save.",
      "Fixed app unresponsive after idle mode on macOS and Windows.",
    ],
    sparkle: {
      edSignature:
        "iNNRmhpNQ9y0p8i4hCfl43/Vq97Dy+pvUjYdd5bPHTRN2PYBZdNE4boB09A6VwaNTak+mbtCH+4aXfrsJiNOCw==",
      length: 9850495,
    },
    windows: {
      edSignature:
        "qkeL5fuMPRqNzA+AavoIXtllL+col9SngJKtM5PDBDrI6iNC6t+t22ax/uLHiPM5zOZxv3Wg5aGE2PuCkZNYDA==",
      length: 7303168,
    },
  },
  {
    version: "0.3.1",
    date: "2026-03-19",
    changes: [
      "Added data importer.",
      "Replaced table edit dialog with inline tab.",
      "Added Windows support.",
      "Improved Linux idle mode when inactive and unfocused.",
    ],
    sparkle: {
      edSignature:
        "Js3lyrKY6h11NsfenuHYavqgteU/cqW8dZnz+UlrkeTt0gSUexPKV5hHl97sUrOQGuMrC+gp7twapxVtFqsfBQ==",
      length: 9838209,
    },
    windows: {
      edSignature:
        "tqQS5CJboRxP4R2YAv5XH1tPAkeoXMGGPccA+VKi47358oP57pfF92oXkO9MGgnfz1pm725xXIzgSSp6f8OfAw==",
      length: 7294976,
    },
  },
  {
    version: "0.3.0",
    date: "2026-03-15",
    changes: [
      "Added CSV editor.",
      "Added file open support and close tabs on connection removal.",
      "Switched to libmariadb.",
      "Fixed connection pool reconnect handling.",
    ],
    sparkle: {
      edSignature:
        "fImgqEM2c8M6nWmjXCpxmOspw3eH+szIo2GNeG70XBE+m+lwUVPvEe0GKDZoz1x3wBWhu7VaoEJxnQ0P1E45Dw==",
      length: 9802568,
    },
  },
  {
    version: "0.2.3",
    date: "2026-03-13",
    changes: [
      "Added Oracle database support.",
      "Added table export to JSON and CSV.",
      "Added editor font size setting.",
      "Added Oracle client install status and improved macOS client install flow.",
      "Fixed Linux build issues and other stability improvements.",
    ],
    sparkle: {
      edSignature:
        "Hb0zpz6CN1yPvJrveUzeb43iOSsHEtg73ILtPcJntWS963lRYnN9YdugYvMHODwu82YAzR3+zkkDIDk96xc9Bg==",
      length: 11774071,
    },
  },
  {
    version: "0.2.2",
    date: "2026-03-10",
    changes: [
      "Added Redshift support.",
      "Added MongoDB query editor and AI assistant.",
      "Added connection rename option with native input dialog.",
      "Added MSSQL database selector in SQL editor.",
      "Added system database visibility option.",
      "Fixed PostgreSQL deferred schema loading.",
    ],
    sparkle: {
      edSignature:
        "OExRLjM9cCWiNa26CS8Ul6au4T9hfEu1AST3q+YvXdKVMZ5xSupqUSx62XSypWxa62lyb3z7EL20l4qUA1wdCw==",
      length: 11474389,
    },
  },
  {
    version: "0.2.1",
    date: "2026-03-08",
    changes: [
      "Added Redis commands runner and pub/sub.",
      "Added MSSQL support.",
      "Bug fixes and improvements.",
    ],
    sparkle: {
      edSignature:
        "ZLSghE/Ajl7uo1YPR1eGwJ/XEh630qkdcC6aSnI2TRPGAMwC8Jplx4eoep0Bv4R9XLQ3cVdA3uW5yCBLQvH2CA==",
      length: 11404707,
    },
  },
  {
    version: "0.2.0",
    date: "2026-03-02",
    changes: [
      "Added native alert dialog.",
      "Fixed MySQL crash.",
      "Fixed tab flash and improved light theme contrast.",
      "Disabled form fields while connecting.",
    ],
    sparkle: {
      edSignature:
        "M92iGtb0rFuhN6m8/VaEYtVQ088yRr75QKO/zpj+4FrqzX5rn1QN4+KCZzC4DBQZwY9OJI1vg4Jl44PcurJtCg==",
      length: 10971438,
    },
  },
  {
    version: "0.1.12",
    date: "2026-02-27",
    changes: [
      "Added one-click SQL formatting.",
      "Added shortcuts: Ctrl+Enter run, Ctrl+/ comment, Ctrl+F/Ctrl+H find and replace.",
      "Improved autocomplete with type indicators.",
      "Synced editor colors with app theme.",
      "Fixed AI chat input affecting the SQL editor.",
    ],
    sparkle: {
      edSignature:
        "zRy8rUrkw+jchbh2iTuM7BukuFDHcxcKA8u3CNl8OW3/V+GmQuxx3OFX81/34e2iz2hdge/gAAWUGA2BfDkfBQ==",
      length: 10972813,
    },
  },
  {
    version: "0.1.11",
    date: "2026-02-27",
    changes: [
      "Replaced the old input with a custom SQL editor.",
      "Added tree-sitter SQL syntax highlighting.",
      "Added autocomplete for SQL keywords and database objects.",
      "Added line numbers, cursor and selection improvements, keyboard and mouse navigation.",
      "Added undo/redo and full clipboard support.",
    ],
  },
  {
    version: "0.1.9",
    date: "2026-02-22",
    changes: [
      "Added AI chat panel.",
      "Added database/schema selection dropdowns to SQL editor tab.",
      "Fixed refresh crash.",
    ],
    sparkle: {
      edSignature:
        "FQwijLCE1b6koqfwKqZiViMR8biepXvmIFf//28krSzDpZqbeDjVo3espPbTms9OIOkLZmP989DdQWOxAhUuDg==",
      length: 10020499,
    },
  },
];

export function dmgUrl(version: string): string {
  return `${GITHUB_RELEASE_BASE}/v${version}/DearSQL.dmg`;
}

// the first release whose windows download is the inno setup exe (per user, staged updates); it
// removes the msi earlier releases shipped. set it to the real version if that isn't 0.7.7
export const FIRST_SETUP_EXE = "0.7.7";

function atLeast(version: string, min: string): boolean {
  const a = version.split(".").map(Number);
  const b = min.split(".").map(Number);
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    const d = (a[i] ?? 0) - (b[i] ?? 0);
    if (d !== 0) return d > 0;
  }
  return true;
}

export function windowsUrl(version: string): string {
  return atLeast(version, FIRST_SETUP_EXE)
    ? `${GITHUB_RELEASE_BASE}/v${version}/DearSQL-x64-setup.exe`
    : `${GITHUB_RELEASE_BASE}/v${version}/DearSQL-x64.msi`;
}

export function windowsArm64Url(version: string): string {
  return `${GITHUB_RELEASE_BASE}/v${version}/DearSQL-arm64-setup.exe`;
}

export function appImageUrl(
  version: string,
  arch: "x86_64" | "aarch64" = "x86_64",
): string {
  return `${GITHUB_RELEASE_BASE}/v${version}/DearSQL-${arch}.AppImage`;
}

// format ISO date to RFC 822 for Sparkle
export function toRfc822(isoDate: string): string {
  const d = new Date(isoDate + "T00:00:00Z");
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  return `${days[d.getUTCDay()]}, ${String(d.getUTCDate()).padStart(2, "0")} ${months[d.getUTCMonth()]} ${d.getUTCFullYear()} 00:00:00 +0000`;
}

export function freebsdPkgUrl(version: string): string {
  return `${GITHUB_RELEASE_BASE}/v${version}/dearsql-freebsd-amd64.pkg`;
}

// the first release with the portable windows exes (DearSQL-<arch>-portable.exe)
export const FIRST_PORTABLE_EXE = "0.8.8";

export function windowsPortableUrl(version: string, arch: "x64" | "arm64" = "x64"): string | null {
  return atLeast(version, FIRST_PORTABLE_EXE)
    ? `${GITHUB_RELEASE_BASE}/v${version}/DearSQL-${arch}-portable.exe`
    : null;
}
