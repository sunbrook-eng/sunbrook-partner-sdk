import { describe, expect, it } from "vitest";
import { computeDecorrelatedDelay, withRetry } from "../src/backoff.js";
import { SunbrookHttpError, SunbrookRateLimitError } from "../src/errors.js";

describe("backoff and retry helper", () => {
  it("stays within [baseDelayMs, maxDelayMs]", () => {
    let delay = 250;
    for (let i = 0; i < 20; i += 1) {
      delay = computeDecorrelatedDelay(delay, { baseDelayMs: 250, maxDelayMs: 5000, random: () => 0.5 });
      expect(delay).toBeGreaterThanOrEqual(250);
      expect(delay).toBeLessThanOrEqual(5000);
    }
  });

  it("retries retryable errors up to maxRetries and respects retryAfterMs", async () => {
    const sleeps: number[] = [];
    let calls = 0;
    const result = await withRetry(
      async () => {
        calls += 1;
        if (calls < 3) {
          throw new SunbrookRateLimitError("slow down", {
            method: "GET",
            url: "https://api.sunbrook.example/v1/items",
            retryAfterMs: 1200,
          });
        }
        return "ok";
      },
      { maxRetries: 3, baseDelayMs: 100, maxDelayMs: 5000, random: () => 0.2, sleep: async (ms) => { sleeps.push(ms); } },
    );
    expect(result).toBe("ok");
    expect(sleeps).toEqual([1200, 1200]);
  });

  it("stops immediately on non-retryable 400 errors", async () => {
    let calls = 0;
    await expect(
      withRetry(
        async () => {
          calls += 1;
          throw new SunbrookHttpError("invalid", { statusCode: 400, method: "POST", url: "https://api.sunbrook.example/v1/orders" });
        },
        { maxRetries: 3, sleep: async () => {} },
      ),
    ).rejects.toBeInstanceOf(SunbrookHttpError);
    expect(calls).toBe(1);
  });
});
