import type { IncomingMessage, Server, ServerResponse } from "node:http";
import { verifyRawHmacSha256 } from "./rawBodyMiddleware.js";

export interface ExpressWebhookConfig {
  readonly secret: string;
  readonly toleranceSec?: number;
}

export async function readRawRequestBuffer(req: IncomingMessage): Promise<Buffer> {
  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }
  return Buffer.concat(chunks);
}

export async function handleRawWebhookRequest(
  req: IncomingMessage,
  res: ServerResponse,
  config: ExpressWebhookConfig,
): Promise<void> {
  const rawBody = await readRawRequestBuffer(req);
  const sigHeader = req.headers["x-sunbrook-signature"];
  const headerValue = Array.isArray(sigHeader) ? sigHeader[0] : sigHeader;
  if (!verifyRawHmacSha256(rawBody, headerValue, config.secret, undefined, config.toleranceSec ?? 300)) {
    res.statusCode = 401;
    res.end(JSON.stringify({ error: "invalid_signature" }));
    return;
  }
  res.statusCode = 200;
  res.end(JSON.stringify({ received: true }));
}

export async function shutdownWebhookServer(server: Server): Promise<void> {
  server.closeAllConnections();
  await new Promise<void>((resolve) => server.close(() => resolve()));
}
