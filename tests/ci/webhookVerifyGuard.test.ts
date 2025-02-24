import { createHmac, timingSafeEqual } from "node:crypto";
import { describe, expect, it } from "vitest";

const IS_CI = Boolean(process.env.CI);

function signPayload(secret: string, body: Buffer): Buffer {
  return createHmac("sha256", secret).update(body).digest();
}

describe("webhook HMAC-SHA256 batch check", () => {
  it.skipIf(IS_CI)("verifies 500 payloads under 50ms locally", () => {
    const secret = "whsec_test_local_key";
    const payload = Buffer.from(JSON.stringify({ id: "evt_100", type: "order.created" }), "utf8");
    const expected = signPayload(secret, payload);
    const start = performance.now();
    for (let i = 0; i < 500; i += 1) {
      const actual = signPayload(secret, payload);
      expect(timingSafeEqual(actual, expected)).toBe(true);
    }
    expect(performance.now() - start).toBeLessThan(50);
  });
});
