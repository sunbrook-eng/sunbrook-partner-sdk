import { createHmac, timingSafeEqual } from "node:crypto";

export type HmacDigestAlgorithm = "sha256" | "sha512";

export interface VerifyWebhookOptions {
  readonly rawBody: Buffer;
  readonly signatureHeader: string;
  readonly secret: string;
  readonly algorithm?: HmacDigestAlgorithm;
  readonly toleranceSec?: number;
  readonly nowSec?: number;
}

export interface VerifyWebhookOutcome {
  readonly valid: boolean;
  readonly reason?: string;
  readonly timestampSec?: number;
}

export function computeWebhookHmac(
  rawBody: Buffer,
  timestampSec: number,
  secret: string,
  algorithm: HmacDigestAlgorithm = "sha256"
): string {
  const hmac = createHmac(algorithm, secret);
  hmac.update(`${timestampSec}.`, "utf8");
  hmac.update(rawBody);
  return hmac.digest("hex");
}

export function parseTimestampedHeader(
  headerValue: string,
  prefix = "v1"
): { timestampSec: number; hexDigest: string } | null {
  let timestampSec: number | null = null;
  let hexDigest: string | null = null;
  for (const part of headerValue.split(",")) {
    const [k, v] = part.trim().split("=", 2);
    if (k === "t" && v && /^\d+$/.test(v)) {
      timestampSec = Number.parseInt(v, 10);
    } else if (k === prefix && v) {
      hexDigest = v.trim().toLowerCase();
    }
  }
  if (timestampSec === null || !hexDigest) {
    return null;
  }
  return { timestampSec, hexDigest };
}

export function verifyWebhookHmac(opts: VerifyWebhookOptions): VerifyWebhookOutcome {
  const algorithm = opts.algorithm ?? "sha256";
  const toleranceSec = opts.toleranceSec ?? 300;
  const nowSec = opts.nowSec ?? Math.floor(Date.now() / 1000);
  const parsed = parseTimestampedHeader(opts.signatureHeader);
  if (!parsed) {
    return { valid: false, reason: "malformed_signature_header" };
  }
  if (Math.abs(nowSec - parsed.timestampSec) > toleranceSec) {
    return { valid: false, reason: "timestamp_outside_tolerance", timestampSec: parsed.timestampSec };
  }
  const expectedHex = computeWebhookHmac(opts.rawBody, parsed.timestampSec, opts.secret, algorithm);
  const actualBuf = Buffer.from(parsed.hexDigest, "hex");
  const expectedBuf = Buffer.from(expectedHex, "hex");
  if (!timingSafeEqual(actualBuf, expectedBuf)) {
    return { valid: false, reason: "digest_mismatch", timestampSec: parsed.timestampSec };
  }
  return { valid: true, timestampSec: parsed.timestampSec };
}
