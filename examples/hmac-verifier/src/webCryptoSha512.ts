import { parseTimestampedHeader } from "./verifyHmacSha512.js";

const encoder = new TextEncoder();

export function decodeHexStrict(hex: string, expectedBytes: number): Uint8Array | null {
  const cleaned = hex.trim();
  if (cleaned.length !== expectedBytes * 2 || !/^[0-9a-f]+$/i.test(cleaned)) {
    return null;
  }
  const out = new Uint8Array(expectedBytes);
  for (let i = 0; i < expectedBytes; i += 1) {
    out[i] = Number.parseInt(cleaned.slice(i * 2, i * 2 + 2), 16);
  }
  return out;
}

export async function verifyWebhookWebCryptoSha512(input: {
  readonly rawBytes: Uint8Array;
  readonly signatureHeader: string;
  readonly secret: string;
  readonly toleranceSec?: number;
  readonly nowSec?: number;
}): Promise<{ valid: boolean; reason?: string }> {
  const parsed = parseTimestampedHeader(input.signatureHeader);
  if (!parsed) {
    return { valid: false, reason: "malformed_signature_header" };
  }
  const nowSec = input.nowSec ?? Math.floor(Date.now() / 1000);
  const toleranceSec = input.toleranceSec ?? 300;
  if (Math.abs(nowSec - parsed.timestampSec) > toleranceSec) {
    return { valid: false, reason: "timestamp_outside_tolerance" };
  }
  const sigBytes = decodeHexStrict(parsed.hexDigest, 64);
  if (!sigBytes) {
    return { valid: false, reason: "invalid_digest_length" };
  }
  const key = await globalThis.crypto.subtle.importKey(
    "raw",
    encoder.encode(input.secret),
    { name: "HMAC", hash: "SHA-512" },
    false,
    ["verify"]
  );
  const prefix = encoder.encode(`${parsed.timestampSec}.`);
  const payload = new Uint8Array(prefix.byteLength + input.rawBytes.byteLength);
  payload.set(prefix, 0);
  payload.set(input.rawBytes, prefix.byteLength);
  const ok = await globalThis.crypto.subtle.verify("HMAC", key, sigBytes, payload);
  return ok ? { valid: true } : { valid: false, reason: "digest_mismatch" };
}
