// Fastify raw-body request verifier for custom-relay x-partner-signature-sha512 webhooks.
import { extractDeliveryHeaders } from "./headerCanonicalizer.js";
import { verifyDualSecretHmac } from "./dualSecretMiddleware.js";

export interface FastifyRawRequest {
  readonly rawBody: Buffer;
  readonly headers: Record<string, string | string[] | undefined>;
}

export function verifyFastifyWebhookRequest(
  req: FastifyRawRequest,
  opts: { readonly primarySecret: string; readonly previousSecret?: string; readonly nowSec?: number }
): { readonly statusCode: number; readonly body: Record<string, unknown> } {
  const { signature, deliveryId } = extractDeliveryHeaders(req.headers, "x-partner-signature-sha512");
  const result = verifyDualSecretHmac({
    rawBody: req.rawBody,
    signatureHeader: signature,
    primarySecret: opts.primarySecret,
    previousSecret: opts.previousSecret,
    algorithm: "sha512",
    nowSec: opts.nowSec,
  });
  if (!result.valid) {
    return { statusCode: 401, body: { error: result.reason, deliveryId } };
  }
  return {
    statusCode: 200,
    body: { ok: true, deliveryId, matchedKeySlot: result.matchedKeySlot },
  };
}
