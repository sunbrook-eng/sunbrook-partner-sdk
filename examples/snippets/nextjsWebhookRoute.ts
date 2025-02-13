import { assertWebhookPayloadSize, verifyWebhookSignature } from "@sunbrook/webhooks";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request): Promise<Response> {
  const signingSecret = process.env.SUNBROOK_WEBHOOK_SECRET;
  if (!signingSecret) {
    return Response.json({ error: "Missing SUNBROOK_WEBHOOK_SECRET" }, { status: 500 });
  }

  const rawBuffer = Buffer.from(await request.arrayBuffer());
  try {
    assertWebhookPayloadSize(rawBuffer);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Payload too large";
    return Response.json({ error: message }, { status: 413 });
  }

  const signature = request.headers.get("x-sunbrook-signature") ?? "";
  const timestamp = request.headers.get("x-sunbrook-timestamp") ?? "";
  try {
    verifyWebhookSignature({ rawBody: rawBuffer, signature, timestamp, secret: signingSecret });
  } catch {
    return Response.json({ error: "Invalid webhook signature" }, { status: 401 });
  }

  const event = JSON.parse(rawBuffer.toString("utf8")) as { id: string; type: string };
  return Response.json({ ok: true, deliveryId: event.id }, { status: 200 });
}
