import { describe, expect, it, vi } from "vitest";
import { sleepWithBackoff, withRetry } from "../src/backoff.js";
import { SunbrookHttpError } from "../src/errors.js";

describe("sleepWithBackoff AbortSignal cleanup", () => {
  it("rejects immediately when signal is already aborted", async () => {
    const ac = new AbortController();
    ac.abort(new Error("shutdown"));
    await expect(sleepWithBackoff(10_000, ac.signal)).rejects.toThrow("shutdown");
  });

  it("clears timer when aborted mid-sleep and stops withRetry", async () => {
    vi.useFakeTimers();
    try {
      const ac = new AbortController();
      let attempts = 0;
      const promise = withRetry(
        async () => {
          attempts += 1;
          throw new SunbrookHttpError("unavailable", { statusCode: 503, method: "GET", url: "https://api.sunbrook.example/v2/items" });
        },
        { maxRetries: 4, baseDelayMs: 5000, maxDelayMs: 30_000, signal: ac.signal, random: () => 0.5 },
      );
      await Promise.resolve();
      ac.abort(new Error("cancelled"));
      await expect(promise).rejects.toThrow("cancelled");
      expect(attempts).toBe(1);
      expect(vi.getTimerCount()).toBe(0);
    } finally {
      vi.useRealTimers();
    }
  });
});
