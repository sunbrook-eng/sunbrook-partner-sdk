import { describe, expect, it } from "vitest";
import { computeWebhookHmac } from "../src/verifyHmacSha512.js";
import { verifyWebhookWebCryptoSha512 } from "../src/webCryptoSha512.js";

describe("examples/hmac-verifier SubtleCrypto HMAC-SHA512", () => {
  const secret = "whsec_edge_sha512_test_key";
  const bodyText = JSON.stringify({ event: "inventory.updated", sku: "SB-104" });
  const bodyBytes = new TextEncoder().encode(bodyText);
  const nowSec = 1_766_160_000;

  it("verifies HMAC-SHA512 digest computed by Node crypto", async () => {
    const hex = computeWebhookHmac(Buffer.from(bodyBytes), nowSec, secret, "sha512");
    const res = await verifyWebhookWebCryptoSha512({
      rawBytes: bodyBytes,
      signatureHeader: `t=${nowSec},v1=${hex}`,
      secret,
      nowSec: nowSec + 5,
    });
    expect(res).toEqual({ valid: true });
  });

  it("rejects wrong secret and truncated HMAC-SHA512 digest", async () => {
    const hex = computeWebhookHmac(Buffer.from(bodyBytes), nowSec, "wrong_key", "sha512");
    const wrongRes = await verifyWebhookWebCryptoSha512({
      rawBytes: bodyBytes,
      signatureHeader: `t=${nowSec},v1=${hex}`,
      secret,
      nowSec,
    });
    expect(wrongRes).toEqual({ valid: false, reason: "digest_mismatch" });

    const shortRes = await verifyWebhookWebCryptoSha512({
      rawBytes: bodyBytes,
      signatureHeader: `t=${nowSec},v1=abcd`,
      secret,
      nowSec,
    });
    expect(shortRes).toEqual({ valid: false, reason: "invalid_digest_length" });
  });
});
