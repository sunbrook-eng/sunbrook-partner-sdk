import { createHmac, randomUUID } from "node:crypto";

export interface MockWebhookOptions {
  payload: Record<string, unknown>;
  secret: string;
  timestampOffsetSeconds?: number;
  tamperBody?: boolean;
  clockFn?: () => number;
}

export interface SignedMockWebhook {
  rawBody: Buffer;
  headers: Record<string, string>;
}

export function buildSignedWebhookCall(opts: MockWebhookOptions): SignedMockWebhook {
  const nowMs = (opts.clockFn ?? Date.now)();
  const nowSeconds = Math.floor(nowMs / 1000) + (opts.timestampOffsetSeconds ?? 0);
  const timestamp = String(nowSeconds);
  const serialized = JSON.stringify(opts.payload);
  const signedBytes = Buffer.from(serialized, "utf8");
  const digest = createHmac("sha256", opts.secret)
    .update(`${timestamp}.`)
    .update(signedBytes)
    .digest("hex");
  const wireBody = opts.tamperBody ? Buffer.from(`${serialized} `, "utf8") : signedBytes;
  return {
    rawBody: wireBody,
    headers: {
      "content-type": "application/json",
      "x-sunbrook-delivery-id": randomUUID(),
      "x-sunbrook-timestamp": timestamp,
      "x-sunbrook-signature": `v1=${digest}`,
    },
  };
}
