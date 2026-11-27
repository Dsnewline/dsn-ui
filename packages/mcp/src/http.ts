import { randomUUID } from "node:crypto";
import { fileURLToPath } from "node:url";
import path from "node:path";
import express, { type Request, type Response } from "express";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import { isInitializeRequest } from "@modelcontextprotocol/sdk/types.js";
import { resolveAccess } from "./auth.js";
import { createMcpServer } from "./server.js";

const PLANNED_HOST = "mcp.ui.dsnewline.ru";

const transports = new Map<string, StreamableHTTPServerTransport>();

function allowedHosts(): Set<string> {
  const extra = (process.env.DSN_MCP_ALLOWED_HOSTS ?? "")
    .split(",")
    .map((host) => host.trim())
    .filter(Boolean);
  return new Set(["localhost", "127.0.0.1", "[::1]", PLANNED_HOST, ...extra]);
}

function hostAllowed(req: Request): boolean {
  const host = req.headers.host?.split(":")[0];
  if (!host) return true;
  return allowedHosts().has(host);
}

function sendJsonRpcError(res: Response, status: number, message: string) {
  res.status(status).json({
    jsonrpc: "2.0",
    error: { code: -32000, message },
    id: null,
  });
}

export async function startHttpServer(options: { port?: number; host?: string } = {}): Promise<void> {
  const port = options.port ?? Number(process.env.PORT ?? 3333);
  const host = options.host ?? process.env.HOST ?? "127.0.0.1";
  const app = express();
  app.disable("x-powered-by");
  app.use(express.json({ limit: "1mb" }));

  app.get("/health", (_req, res) => {
    res.json({
      ok: true,
      name: "dsn-ui",
      transport: "streamable-http",
      plannedHost: `https://${PLANNED_HOST}/mcp`,
    });
  });

  app.get("/", (_req, res) => {
    res.type("text/plain").send(
      `DSN UI MCP server\nStreamable HTTP: POST /mcp\nPlanned public host: https://${PLANNED_HOST}/mcp\n`,
    );
  });

  app.options("/mcp", (req, res) => {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization, mcp-session-id, mcp-protocol-version");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, DELETE, OPTIONS");
    res.status(204).end();
  });

  app.post("/mcp", async (req, res) => {
    res.setHeader("Access-Control-Allow-Origin", "*");
    if (!hostAllowed(req)) {
      sendJsonRpcError(res, 403, "Host is not allowed");
      return;
    }

    const sessionId = req.header("mcp-session-id");
    try {
      let transport = sessionId ? transports.get(sessionId) : undefined;
      if (!transport && !sessionId && isInitializeRequest(req.body)) {
        transport = new StreamableHTTPServerTransport({
          sessionIdGenerator: () => randomUUID(),
          onsessioninitialized: (id) => {
            if (transport) transports.set(id, transport);
          },
        });
        transport.onclose = () => {
          if (transport?.sessionId) transports.delete(transport.sessionId);
        };
        const access = resolveAccess(req.header("authorization"));
        const server = createMcpServer(access);
        await server.connect(transport);
      }
      if (!transport) {
        sendJsonRpcError(res, 400, "Bad Request: No valid session ID provided");
        return;
      }
      await transport.handleRequest(req, res, req.body);
    } catch (error) {
      console.error(error instanceof Error ? error.message : "MCP request failed");
      if (!res.headersSent) sendJsonRpcError(res, 500, "Internal server error");
    }
  });

  const sessionRequest = async (req: Request, res: Response) => {
    res.setHeader("Access-Control-Allow-Origin", "*");
    const sessionId = req.header("mcp-session-id");
    const transport = sessionId ? transports.get(sessionId) : undefined;
    if (!transport) {
      res.status(400).send("Invalid or missing session ID");
      return;
    }
    await transport.handleRequest(req, res);
  };

  app.get("/mcp", sessionRequest);
  app.delete("/mcp", sessionRequest);

  await new Promise<void>((resolve) => {
    app.listen(port, host, () => {
      console.error(`DSN UI MCP listening on http://${host}:${port}/mcp`);
      console.error(`Planned public host: https://${PLANNED_HOST}/mcp`);
      resolve();
    });
  });
}

const invoked = process.argv[1] ? path.resolve(process.argv[1]) : "";
const self = path.resolve(fileURLToPath(import.meta.url));
if (invoked === self) {
  startHttpServer().catch((error: unknown) => {
    console.error(error instanceof Error ? error.message : "HTTP server failed");
    process.exit(1);
  });
}
