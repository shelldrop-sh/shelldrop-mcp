# shelldrop-mcp

Zero-dependency stdio bridge for the read-only [Shell Drop MCP server](https://shelldrop.sh/mcp/) (`https://mcp.shelldrop.sh/mcp`).

Answers SSH, Mosh, `~/.ssh/config`, Tmux, Herdr, and iOS/iPadOS/iPhone Duo terminal setup questions directly inside Claude Desktop, Claude Code, Cursor, Codex, and any stdio MCP client.

## Usage

```bash
npx -y shelldrop-mcp
```

### Claude Desktop / Cursor MCP config

```json
{
  "mcpServers": {
    "shelldrop": {
      "command": "npx",
      "args": ["-y", "shelldrop-mcp"]
    }
  }
}
```

### Direct Streamable HTTP (no wrapper required)

If your client supports remote Streamable HTTP MCP servers directly, point it at:

```text
https://mcp.shelldrop.sh/mcp
```

## Privacy & Security

- Read-only reference tools only (no shell execution, no authentication, no accounts, no tracking).
- Zero npm runtime dependencies (uses Node.js built-in `fetch` and `node:readline`).
- License: MIT.

Built by [Shell Drop](https://shelldrop.sh/).
