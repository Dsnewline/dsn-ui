import { timingSafeEqual } from "node:crypto";
import type { Access } from "./registry-types.js";

export type ProAuthorizer = (token: string | undefined) => boolean;

function safeEqual(left: string, right: string): boolean {
  const a = Buffer.from(left);
  const b = Buffer.from(right);
  if (a.length !== b.length) {
    timingSafeEqual(a, a);
    return false;
  }
  return timingSafeEqual(a, b);
}

/** Future Pro access. An empty allowlist never grants Pro. */
export function createEnvProAuthorizer(env: NodeJS.ProcessEnv = process.env): ProAuthorizer {
  const tokens = (env.DSN_MCP_PRO_TOKENS ?? "")
    .split(",")
    .map((token) => token.trim())
    .filter((token) => token.length > 0);

  return (token) => {
    if (!token || tokens.length === 0) return false;
    return tokens.some((allowed) => safeEqual(token, allowed));
  };
}

export function tokenFromAuthorization(header: string | undefined): string | undefined {
  if (!header) return undefined;
  const match = /^Bearer\s+(\S+)$/i.exec(header.trim());
  return match?.[1];
}

export function resolveAccess(
  authorization: string | undefined,
  authorize: ProAuthorizer = createEnvProAuthorizer(),
): Access {
  const pro = authorize(tokenFromAuthorization(authorization));
  return { availability: pro ? "pro" : "community", pro };
}
