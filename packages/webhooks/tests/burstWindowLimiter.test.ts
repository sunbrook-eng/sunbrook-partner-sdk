import { describe, expect, it } from "vitest";
import { BurstLimiter, parseRateLimitHeaders } from "../src/burstLimiter.js";

describe("@sunbrook/webhooks BurstLimiter token bucket and headers", () => {
  it("allows calls up to configured burstCap and throttles the overflow call", () => {
    const limiter = new BurstLimiter({ sustainedRpm: 60, burstCap: 3 });
    const r1 = limiter.tryAcquire();
    const r2 = limiter.tryAcquire();
    const r3 = limiter.tryAcquire();
    const r4 = limiter.tryAcquire();
    expect(r1.allowed).toBe(true);
    expect(r2.allowed).toBe(true);
    expect(r3.allowed).toBe(true);
    expect(r4.allowed).toBe(false);
    expect(r4.retryAfterMs).toBeGreaterThan(0);
  });

  it("parses X-Sunbrook-RateLimit-* response headers cleanly", () => {
    const snapshot = parseRateLimitHeaders({
      "x-sunbrook-ratelimit-limit": "120",
      "x-sunbrook-ratelimit-remaining": "14",
      "x-sunbrook-ratelimit-reset": "1718726460",
    });
    expect(snapshot).toEqual({
      limit: 120,
      remaining: 14,
      resetEpochSeconds: 1_718_726_460,
    });
  });
});
