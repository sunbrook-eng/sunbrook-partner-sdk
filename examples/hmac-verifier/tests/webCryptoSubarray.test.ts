import { describe, expect, it } from "vitest";
import { computeWebhookHmac } from "../src/verifyHmacSha512.js";
import { verifyWebhookWebCryptoSha512 } from "../src/webCryptoSha512.js";
import { copyExactViewBytes } from "../src/bufferSlice.js";

describe("examples/hmac-verifier non-zero byteOffset Uint8Array slices", () => {
  it("verifies HMAC-SHA512 over a pooled subarray without leaking surrounding bytes", async () => {
    const secret = "whsec_subarray_sha512";
    const nowSec = 1_770_200_000;
    const json = new TextEncoder().encode(JSON.stringify({ event: "asn.received", id: "evt_77" }));
    const pool = new Uint8Array(json.byteLength + 32);
    pool.fill(0x58);
    pool.set(json, 16);
    const slice = pool.subarray(16, 16 + json.byteLength);

    const isolated = copyExactViewBytes(slice);
    expect(isolated.byteOffset).toBe(0);
    expect(isolated.byteLength).toBe(json.byteLength);

    const hex = computeWebhookHmac(Buffer.from(isolated), nowSec, secret, "sha512");
    const res = await verifyWebhookWebCryptoSha512({
      rawBytes: slice,
      signatureHeader: `t=${nowSec},v1=${hex}`,
      secret,
      nowSec,
    });
    expect(res).toEqual({ valid: true });
  });
});
