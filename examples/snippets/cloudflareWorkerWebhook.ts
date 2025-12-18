import { verifyWebhookSignatureWebCrypto } from "@sunbrook/webhooks/edge";

export interface WorkerEnv {
  SUNBROOK_WEBHOOK_SECRET: string;
}

const MAX_WEBHOOK_BYTES = 512 * 1024;

export default {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    if (request.method !== "POST") {
      return new Response("Method Not Allowed", { status: 405 });
    }
    const rawBytes = new Uint8Array(await request.arrayBuffer());
    if (rawBytes.byteLength > MAX_WEBHOOK_BYTES) {
      return Response.json({ error: "Payload exceeds 512 KB cap" }, { status: 413 });
    }
    const signature = request.headers.get("x-sunbrook-signature") ?? "";
    const timestamp = request.headers.get("x-sunbrook-timestamp") ?? "";
    const ok = await verifyWebhookSignatureWebCrypto({
      rawBody: rawBytes,
      signature,
      timestamp,
      secret: env.SUNBROOK_WEBHOOK_SECRET,
    });
    if (!ok) {
      return Response.json({ error: "Invalid webhook signature" }, { status: 401 });
    }
    const payload = JSON.parse(new TextDecoder().decode(rawBytes)) as { id: string; type: string };
    return Response.json({ received: payload.id }, { status: 200 });
  },
};
