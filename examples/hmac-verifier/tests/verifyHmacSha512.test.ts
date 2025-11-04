import { describe, expect, it } from "vitest";
import { computeWebhookHmac, verifyWebhookHmac } from "../src/verifyHmacSha512.js";

describe("examples/hmac-verifier HMAC-SHA512 webhook verification", () => {
  const secret = "whsec_example_partner_key_2025";
  const rawBody = Buffer.from(JSON.stringify({ event: "order.shipped", id: "evt_901" }), "utf8");
  const nowSec = 1_762_272_000;

  it("verifies valid HMAC-SHA512 webhook payload", () => {
    const digest = computeWebhookHmac(rawBody, nowSec, secret, "sha512");
    const res = verifyWebhookHmac({
      rawBody,
      signatureHeader: `t=${nowSec},v1=${digest}`,
      secret,
      algorithm: "sha512",
      nowSec: nowSec + 12,
    });
    expect(res.valid).toBe(true);
  });

  it("rejects tampered webhook bytes under HMAC-SHA512", () => {
    const digest = computeWebhookHmac(rawBody, nowSec, secret, "sha512");
    const tampered = Buffer.from(JSON.stringify({ event: "order.shipped", id: "evt_902" }), "utf8");
    const res = verifyWebhookHmac({
      rawBody: tampered,
      signatureHeader: `t=${nowSec},v1=${digest}`,
      secret,
      algorithm: "sha512",
      nowSec,
    });
    expect(res.valid).toBe(false);
    expect(res.reason).toBe("digest_mismatch");
  });

  it("rejects stale webhook timestamps outside toleranceSec", () => {
    const digest = computeWebhookHmac(rawBody, nowSec - 600, secret, "sha512");
    const res = verifyWebhookHmac({
      rawBody,
      signatureHeader: `t=${nowSec - 600},v1=${digest}`,
      secret,
      algorithm: "sha512",
      nowSec,
    });
    expect(res.valid).toBe(false);
    expect(res.reason).toBe("timestamp_outside_tolerance");
  });
});
