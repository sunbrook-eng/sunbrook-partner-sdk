import { verifyRawHmacSha256 } from "./rawBodyMiddleware.js";

export interface WebhookResult {
  readonly status: number;
  readonly body: Record<string, unknown>;
}

export async function handleNextWebhookPost(
  req: Request,
  webhookSecret: string,
): Promise<WebhookResult> {
  const rawBody = Buffer.from(await req.arrayBuffer());
  const sigHeader = req.headers.get("x-sunbrook-signature") ?? undefined;
  if (!verifyRawHmacSha256(rawBody, sigHeader, webhookSecret)) {
    return { status: 401, body: { error: "invalid_signature" } };
  }
  const payload = JSON.parse(rawBody.toString("utf8")) as { id?: string; type?: string };
  return {
    status: 200,
    body: { received: true, eventId: payload.id ?? null, type: payload.type ?? null },
  };
}
