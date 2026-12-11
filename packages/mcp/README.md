# @rinci-labs/mcp

An MCP server that gives coding agents the Rinci UI component API, the ready-made blocks and the install steps for each framework. Everything is bundled at build time: it makes no network requests.

## Tools

| Tool                | Returns                                                        |
| ------------------- | -------------------------------------------------------------- |
| `list_components`   | Every React component with its import path and exports         |
| `get_component`     | Exports, types, docs link, usage guidance and an example       |
| `list_blocks`       | Ids of the ready-made page sections                            |
| `get_block`         | Full source of one block as a single file                      |
| `get_install_guide` | Install and Tailwind CSS setup for React, Solid, Vue or Svelte |

## Use it

Claude Code:

```sh
claude mcp add rinci-ui -- npx -y @rinci-labs/mcp
```

Cursor, VS Code, Windsurf and other clients that read an `mcpServers` block:

```json
{
  "mcpServers": {
    "rinci-ui": {
      "command": "npx",
      "args": ["-y", "@rinci-labs/mcp"]
    }
  }
}
```

Docs: https://ui.rin.ci/agents

## License

MIT
