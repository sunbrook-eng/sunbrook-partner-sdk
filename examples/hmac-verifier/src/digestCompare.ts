import { timingSafeEqual } from "node:crypto";
import type { HmacDigestAlgorithm } from "./verifyHmacSha512.js";

const STRICT_HEX_RX = /^[0-9a-f]+$/i;

export function expectedHexLength(algorithm: HmacDigestAlgorithm): number {
  return algorithm === "sha512" ? 128 : 64;
}

export interface DigestCompareResult {
  readonly matched: boolean;
  readonly reason?: "invalid_hex" | "invalid_digest_length" | "digest_mismatch";
}

export function safeCompareHexDigest(
  actualHex: string,
  expectedHex: string,
  algorithm: HmacDigestAlgorithm = "sha256"
): DigestCompareResult {
  const wantLen = expectedHexLength(algorithm);
  const trimmed = actualHex.trim();
  if (trimmed.length !== wantLen || expectedHex.length !== wantLen) {
    return { matched: false, reason: "invalid_digest_length" };
  }
  if (!STRICT_HEX_RX.test(trimmed) || !STRICT_HEX_RX.test(expectedHex)) {
    return { matched: false, reason: "invalid_hex" };
  }
  const actualBuf = Buffer.from(trimmed, "hex");
  const expectedBuf = Buffer.from(expectedHex, "hex");
  if (actualBuf.length !== expectedBuf.length) {
    return { matched: false, reason: "invalid_digest_length" };
  }
  return timingSafeEqual(actualBuf, expectedBuf)
    ? { matched: true }
    : { matched: false, reason: "digest_mismatch" };
}
