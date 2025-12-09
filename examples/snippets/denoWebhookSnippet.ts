// @ts-expect-error Deno npm specifier is not resolved by Node tsc
import { verifyWebhookSignature } from "npm:@sunbrook/webhooks@2.3.1";

// @ts-expect-error Deno global only exists in Deno Deploy runtime
Deno.serve(async (req: Request): Promise<Response> => {
  if (req.method !== "POST") {
    return new Response("Method Not Allowed", { status: 405 });
  }
  const rawBytes = new Uint8Array(await req.arrayBuffer());
  // @ts-expect-error Deno.env access
  const secret = Deno.env.get("SUNBROOK_WEBHOOK_SECRET") ?? "";
  const signature = req.headers.get("x-sunbrook-signature") ?? "";
  const timestamp = req.headers.get("x-sunbrook-timestamp") ?? "";
  try {
    verifyWebhookSignature({ rawBody: rawBytes, signature, timestamp, secret });
    return Response.json({ ok: true });
  } catch {
    return Response.json({ error: "Invalid signature" }, { status: 401 });
  }
});
