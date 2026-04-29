// Express raw-body middleware verifying custom-relay x-partner-signature-sha512 webhooks.
import { extractDeliveryHeaders } from "./headerCanonicalizer.js";
import { verifyDualSecretHmac } from "./dualSecretMiddleware.js";

export interface MinimalExpressReq {
  readonly body: Buffer | unknown;
  readonly headers: Record<string, string | string[] | undefined>;
}

export interface MinimalExpressRes {
  status: (code: number) => { json: (payload: unknown) => void };
}

export function createExpressHmacSha512Handler(opts: {
  readonly primarySecret: string;
  readonly previousSecret?: string;
  readonly signatureHeaderName?: string;
}) {
  return (req: MinimalExpressReq, res: MinimalExpressRes): void => {
    if (!Buffer.isBuffer(req.body)) {
      res.status(400).json({ error: "raw_buffer_required" });
      return;
    }
    const { signature, deliveryId } = extractDeliveryHeaders(
      req.headers,
      opts.signatureHeaderName ?? "x-partner-signature-sha512"
    );
    const check = verifyDualSecretHmac({
      rawBody: req.body,
      signatureHeader: signature,
      primarySecret: opts.primarySecret,
      previousSecret: opts.previousSecret,
      algorithm: "sha512",
    });
    if (!check.valid) {
      res.status(401).json({ error: check.reason, deliveryId });
      return;
    }
    res.status(200).json({ ok: true, deliveryId, matchedKeySlot: check.matchedKeySlot });
  };
}
