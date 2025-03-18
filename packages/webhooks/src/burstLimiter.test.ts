import { describe, expect, it } from "vitest";
import { BurstLimiter, parseRateLimitHeaders } from "./burstLimiter.js";

describe("BurstLimiter", () => {
  it("enforces burstCap and refills deterministically using virtual timestamps", () => {
    const t0 = 1_742_300_000_000;
    const limiter = new BurstLimiter({ sustainedRpm: 60, burstCap: 3 }, t0);

    expect(limiter.tryAcquire(1, t0)).toEqual({ allowed: true, remainingTokens: 2, retryAfterMs: 0 });
    expect(limiter.tryAcquire(1, t0)).toEqual({ allowed: true, remainingTokens: 1, retryAfterMs: 0 });
    expect(limiter.tryAcquire(1, t0)).toEqual({ allowed: true, remainingTokens: 0, retryAfterMs: 0 });

    const denied = limiter.tryAcquire(1, t0 + 250);
    expect(denied.allowed).toBe(false);
    expect(denied.retryAfterMs).toBe(750);

    const refilled = limiter.tryAcquire(1, t0 + 1000);
    expect(refilled).toEqual({ allowed: true, remainingTokens: 0, retryAfterMs: 0 });
  });

  it("does not lose tokens when clock moves backward slightly", () => {
    const t0 = 1_742_300_000_000;
    const limiter = new BurstLimiter({ sustainedRpm: 120, burstCap: 2 }, t0);
    expect(limiter.tryAcquire(1, t0 - 500).allowed).toBe(true);
  });

  it("parses case-insensitive Sunbrook rate-limit headers", () => {
    const snap = parseRateLimitHeaders({
      "X-Sunbrook-RateLimit-Limit": "120",
      "x-sunbrook-ratelimit-remaining": "44",
      "X-SUNBROOK-RATELIMIT-RESET": "1742300060",
    });
    expect(snap).toEqual({ limit: 120, remaining: 44, resetEpochSeconds: 1742300060 });
  });
});
