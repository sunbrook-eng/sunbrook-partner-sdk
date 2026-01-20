import { describe, expect, it } from "vitest";
import { parseMultiSigHeader, verifyWebhookWebCrypto } from "./webCryptoVerifier.js";

const enc = new TextEncoder();

describe("WebCrypto pooled Uint8Array slices", () => {
  it("verifies a subarray with non-zero byteOffset cleanly", async () => {
    const ts = 1768900000;
    const raw = enc.encode('XXXX{"id":"evt_sub"}YYYY');
    const slice = raw.subarray(4, raw.length - 4);
    expect(slice.byteOffset).toBe(4);

    const key = await crypto.subtle.importKey("raw", enc.encode("whsec_slice"), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
    const mac = await crypto.subtle.sign("HMAC", key, enc.encode(`${ts}.{"id":"evt_sub"}`));
    const hex = [...new Uint8Array(mac)].map((b) => b.toString(16).padStart(2, "0")).join("");
    expect(await verifyWebhookWebCrypto(slice, `t=${ts},v1=${hex}`, "whsec_slice", ts + 5)).toBe(true);
  });

  it("caps parsed v1 digests at 8 entries", () => {
    const fakeHex = "a".repeat(64);
    const header = `t=1768900000,${Array.from({ length: 12 }, () => `v1=${fakeHex}`).join(",")}`;
    expect(parseMultiSigHeader(header)?.digests.length).toBe(8);
  });
});
