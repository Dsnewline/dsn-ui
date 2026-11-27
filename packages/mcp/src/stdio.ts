import { startStdioServer } from "./server.js";

startStdioServer().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : "MCP server failed to start";
  console.error(message);
  process.exit(1);
});
