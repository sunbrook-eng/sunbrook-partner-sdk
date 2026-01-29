import { computeWebhookHmac, parseTimestampedHeader, type HmacDigestAlgorithm } from "./verifyHmacSha512.js";
import { safeCompareHexDigest } from "./digestCompare.js";

export interface DualSecretVerifyInput {
  readonly rawBody: Buffer;
  readonly signatureHeader: string;
  readonly primarySecret: string;
  readonly previousSecret?: string;
  readonly algorithm?: HmacDigestAlgorithm;
  readonly toleranceSec?: number;
  readonly nowSec?: number;
}

export interface DualSecretVerifyResult {
  readonly valid: boolean;
  readonly matchedKeySlot?: "primary" | "previous";
  readonly reason?: string;
}

export function verifyDualSecretHmac(input: DualSecretVerifyInput): DualSecretVerifyResult {
  const algorithm = input.algorithm ?? "sha256";
  const toleranceSec = input.toleranceSec ?? 300;
  const nowSec = input.nowSec ?? Math.floor(Date.now() / 1000);
  const parsed = parseTimestampedHeader(input.signatureHeader);
  if (!parsed) {
    return { valid: false, reason: "malformed_signature_header" };
  }
  if (Math.abs(nowSec - parsed.timestampSec) > toleranceSec) {
    return { valid: false, reason: "timestamp_outside_tolerance" };
  }
  const primaryExpected = computeWebhookHmac(input.rawBody, parsed.timestampSec, input.primarySecret, algorithm);
  const primaryCheck = safeCompareHexDigest(parsed.hexDigest, primaryExpected, algorithm);
  if (primaryCheck.matched) {
    return { valid: true, matchedKeySlot: "primary" };
  }
  if (input.previousSecret) {
    const prevExpected = computeWebhookHmac(input.rawBody, parsed.timestampSec, input.previousSecret, algorithm);
    const prevCheck = safeCompareHexDigest(parsed.hexDigest, prevExpected, algorithm);
    if (prevCheck.matched) {
      return { valid: true, matchedKeySlot: "previous" };
    }
  }
  return { valid: false, reason: primaryCheck.reason ?? "digest_mismatch" };
}
