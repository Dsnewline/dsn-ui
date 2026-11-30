# @dsnewline/mcp

MCP server and generated component registry for DSN UI.

<<<<<<< HEAD
The registry is produced from `@dsnewline/ui` exports, `apps/docs` component metadata, design tokens, and theme presets. Do not maintain a second component catalog by hand.
=======
The registry is produced from `@dsnewline/ui` exports, `packages/mcp/meta` component metadata, design tokens, and theme presets. Do not maintain a second component catalog by hand.
>>>>>>> f81a7022d0b802f3075f4ba038bb01295a62613f

```bash
pnpm --filter @dsnewline/mcp generate
pnpm --filter @dsnewline/mcp test
```

## Transports

- STDIO: `dsn-ui mcp` or `node packages/mcp/dist/stdio.js`
- Streamable HTTP: `dsn-ui mcp --http --port 3333`

The HTTP server is prepared for `https://mcp.ui.dsnewline.ru/mcp`. Community components are public. Pro components stay hidden unless `DSN_MCP_PRO_TOKENS` contains a matching bearer token.

npm publish stays disabled until it is explicitly approved.
