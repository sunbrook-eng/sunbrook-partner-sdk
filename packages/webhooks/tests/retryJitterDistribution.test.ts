import { describe, expect, it } from "vitest";
import { computeRetryDelayMs } from "../src/retryJitter.js";

describe("@sunbrook/webhooks computeRetryDelayMs jitter bounds", () => {
  it("honors the 30_000 ms per-attempt backoff cap across attempts", () => {
    const delays: number[] = [];
    for (let attempt = 1; attempt <= 8; attempt += 1) {
      const delay = computeRetryDelayMs({
        attempt,
        baseDelayMs: 500,
        maxDelayMs: 30_000,
        rng: () => 0.75,
      });
      delays.push(delay);
    }
    for (const d of delays) {
      expect(d).toBeGreaterThanOrEqual(0);
      expect(d).toBeLessThanOrEqual(30_000);
    }
    expect(delays[delays.length - 1]).toBeLessThanOrEqual(30_000);
  });

  it("honors server Retry-After ms with bounded additive jitter", () => {
    const delay = computeRetryDelayMs({
      attempt: 1,
      baseDelayMs: 500,
      maxDelayMs: 30_000,
      retryAfterMs: 12_000,
      rng: () => 0.5,
    });
    expect(delay).toBe(12_500);
  });
});
