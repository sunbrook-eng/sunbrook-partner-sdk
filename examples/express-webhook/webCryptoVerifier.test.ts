import { describe, expect, it } from "vitest";
import { verifyWebhookWebCrypto } from "./webCryptoVerifier.js";

const enc = new TextEncoder();

async function signForTest(secret: string, ts: number, body: string): Promise<string> {
  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const mac = await crypto.subtle.sign("HMAC", key, enc.encode(`${ts}.${body}`));
  const hex = [...new Uint8Array(mac)].map((b) => b.toString(16).padStart(2, "0")).join("");
  return `t=${ts},v1=${hex}`;
}

describe("verifyWebhookWebCrypto", () => {
  it("accepts valid signature and rejects tampered body or stale timestamp", async () => {
    const ts = 1765200000;
    const body = '{"id":"evt_91","type":"order.shipped"}';
    const header = await signForTest("whsec_test_a", ts, body);
    expect(await verifyWebhookWebCrypto(enc.encode(body), header, "whsec_test_a", ts + 10)).toBe(true);
    expect(await verifyWebhookWebCrypto(enc.encode(body + " "), header, "whsec_test_a", ts + 10)).toBe(false);
    expect(await verifyWebhookWebCrypto(enc.encode(body), header, "whsec_test_a", ts + 900)).toBe(false);
  });
});
