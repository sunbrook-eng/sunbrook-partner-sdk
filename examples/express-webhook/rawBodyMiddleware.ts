import { createHmac, timingSafeEqual } from "node:crypto";

export interface ParsedSigHeader {
  readonly timestamp: number;
  readonly digestHex: string;
}

export function parseSignatureHeader(header: string): ParsedSigHeader | null {
  let timestamp: number | null = null;
  let digestHex: string | null = null;
  for (const part of header.split(",")) {
    const [k, v] = part.trim().split("=");
    if (k === "t" && v && /^\d+$/.test(v)) timestamp = Number(v);
    if (k === "v1" && v && /^[0-9a-f]{64}$/i.test(v)) digestHex = v.toLowerCase();
  }
  return timestamp !== null && digestHex !== null ? { timestamp, digestHex } : null;
}

export function verifyRawHmacSha256(
  rawBody: Buffer,
  signatureHeader: string | undefined,
  secret: string,
  nowSec = Math.floor(Date.now() / 1000),
  toleranceSec = 300,
): boolean {
  if (!signatureHeader || !Buffer.isBuffer(rawBody)) return false;
  const parsed = parseSignatureHeader(signatureHeader);
  if (!parsed) return false;
  if (Math.abs(nowSec - parsed.timestamp) > toleranceSec) return false;

  const expected = createHmac("sha256", secret)
    .update(`${parsed.timestamp}.`)
    .update(rawBody)
    .digest();
  const actual = Buffer.from(parsed.digestHex, "hex");
  if (expected.length !== actual.length) return false;
  return timingSafeEqual(expected, actual);
}
