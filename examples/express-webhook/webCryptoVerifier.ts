const utf8 = new TextEncoder();

export function hexToBytes(hex: string): Uint8Array | null {
  if (hex.length !== 64 || !/^[0-9a-f]{64}$/i.test(hex)) return null;
  const out = new Uint8Array(32);
  for (let i = 0; i < 32; i += 1) {
    out[i] = Number.parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  }
  return out;
}

export function parseMultiSigHeader(header: string): { timestamp: number; digests: Uint8Array[] } | null {
  let timestamp: number | null = null;
  const digests: Uint8Array[] = [];
  for (const part of header.split(",")) {
    const [k, v] = part.trim().split("=");
    if (k === "t" && v && /^\d+$/.test(v)) timestamp = Number(v);
    if (k === "v1" && v && digests.length < 8) {
      const bytes = hexToBytes(v);
      if (bytes) digests.push(bytes);
    }
  }
  return timestamp !== null && digests.length > 0 ? { timestamp, digests } : null;
}

export async function verifyWebhookWebCrypto(
  rawBody: Uint8Array,
  signatureHeader: string | null,
  secrets: string | readonly string[],
  nowSec = Math.floor(Date.now() / 1000),
  toleranceSec = 300,
): Promise<boolean> {
  if (!signatureHeader) return false;
  const parsed = parseMultiSigHeader(signatureHeader);
  if (!parsed || Math.abs(nowSec - parsed.timestamp) > toleranceSec) return false;

  const prefix = utf8.encode(`${parsed.timestamp}.`);
  const signedPayload = new Uint8Array(prefix.length + rawBody.byteLength);
  signedPayload.set(prefix, 0);
  signedPayload.set(rawBody, prefix.length);

  const secretList = typeof secrets === "string" ? [secrets] : secrets;
  for (const secret of secretList) {
    const key = await crypto.subtle.importKey(
      "raw",
      utf8.encode(secret),
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["verify"],
    );
    for (const digest of parsed.digests) {
      if (await crypto.subtle.verify("HMAC", key, digest, signedPayload)) {
        return true;
      }
    }
  }
  return false;
}
