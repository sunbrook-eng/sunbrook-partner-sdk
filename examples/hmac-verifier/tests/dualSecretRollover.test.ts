import { describe, expect, it } from "vitest";
import { computeWebhookHmac } from "../src/verifyHmacSha512.js";
import { verifyDualSecretHmac } from "../src/dualSecretMiddleware.js";
import { extractDeliveryHeaders } from "../src/headerCanonicalizer.js";

describe("examples/hmac-verifier dual-secret HMAC-SHA512 custom-relay secret rotation", () => {
  const rawBody = Buffer.from(JSON.stringify({ event: "shipment.created", id: "evt_552" }), "utf8");
  const nowSec = 1_769_700_000;
  const oldSecret = "whsec_partner_old_2025";
  const newSecret = "whsec_partner_new_2026";

  it("accepts both previous and primary secrets during partner key rollover", () => {
    const oldSig = `t=${nowSec},v1=${computeWebhookHmac(rawBody, nowSec, oldSecret, "sha512")}`;
    const newSig = `t=${nowSec},v1=${computeWebhookHmac(rawBody, nowSec, newSecret, "sha512")}`;

    expect(verifyDualSecretHmac({ rawBody, signatureHeader: oldSig, primarySecret: newSecret, previousSecret: oldSecret, algorithm: "sha512", nowSec })).toEqual({
      valid: true,
      matchedKeySlot: "previous",
    });
    expect(verifyDualSecretHmac({ rawBody, signatureHeader: newSig, primarySecret: newSecret, previousSecret: oldSecret, algorithm: "sha512", nowSec })).toEqual({
      valid: true,
      matchedKeySlot: "primary",
    });
  });

  it("extracts mixed-case webhook signature and delivery headers cleanly", () => {
    const parsed = extractDeliveryHeaders({
      "X-Partner-Signature-Sha512": "t=100,v1=abcd",
      "X-Sunbrook-Delivery-Id": "deliv_881",
    });
    expect(parsed.signature).toBe("t=100,v1=abcd");
    expect(parsed.deliveryId).toBe("deliv_881");
  });
});
