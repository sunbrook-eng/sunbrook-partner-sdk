const encoder = new TextEncoder();

export async function verifyEdgeDraft(
  rawBody: Uint8Array,
  timestamp: string,
  expectedHex: string,
  secret: string,
): Promise<boolean> {
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const prefix = encoder.encode(`${timestamp}.`);
  const data = new Uint8Array(prefix.length + rawBody.length);
  data.set(prefix, 0);
  data.set(rawBody, prefix.length);
  const sigBuf = await crypto.subtle.sign("HMAC", key, data);
  const computedHex = [...new Uint8Array(sigBuf)]
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
  return computedHex === expectedHex.toLowerCase();
}
