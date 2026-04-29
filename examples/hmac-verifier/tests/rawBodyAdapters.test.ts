import { describe, expect, it } from "vitest";
import { computeWebhookHmac } from "../src/verifyHmacSha512.js";
import { createExpressHmacSha512Handler } from "../src/expressRoute.js";
import { verifyFastifyWebhookRequest } from "../src/fastifyPlugin.js";

describe("examples/hmac-verifier Express & Fastify HMAC-SHA512 webhook adapters", () => {
  const secret = "whsec_adapter_sha512_2026";
  const nowSec = Math.floor(Date.now() / 1000);
  const utf8Payload = Buffer.from(JSON.stringify({ event: "catalog.updated", label: "café-organic" }), "utf8");

  it("returns 400 when Express middleware parsed JSON instead of raw Buffer", () => {
    const handler = createExpressHmacSha512Handler({ primarySecret: secret });
    let statusCode = 0;
    let jsonBody: unknown;
    handler(
      { body: { parsed: true }, headers: {} },
      { status: (code) => ({ json: (p) => { statusCode = code; jsonBody = p; } }) }
    );
    expect(statusCode).toBe(400);
    expect(jsonBody).toEqual({ error: "raw_buffer_required" });
  });

  it("accepts signed UTF-8 webhook payload in Fastify helper", () => {
    const hex = computeWebhookHmac(utf8Payload, nowSec, secret, "sha512");
    const res = verifyFastifyWebhookRequest(
      {
        rawBody: utf8Payload,
        headers: {
          "x-partner-signature-sha512": `t=${nowSec},v1=${hex}`,
          "x-sunbrook-delivery-id": "deliv_utf8_01",
        },
      },
      { primarySecret: secret, nowSec }
    );
    expect(res.statusCode).toBe(200);
    expect(res.body.deliveryId).toBe("deliv_utf8_01");
  });
});
