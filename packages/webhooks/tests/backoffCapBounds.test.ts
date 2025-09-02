import { describe, expect, it } from "vitest";
import { computeRetryDelayMs } from "../src/retryJitter.js";

interface ScheduledRetryEntry {
  readonly deliveryId: string;
  readonly attempt: number;
  readonly waitMs: number;
}

describe("@sunbrook/webhooks 30s backoff cap across consecutive attempts", () => {
  it("caps individual waits at 30_000 ms across 10 consecutive failed webhook attempts", () => {
    const trail: ScheduledRetryEntry[] = [];
    for (let attempt = 1; attempt <= 10; attempt += 1) {
      const waitMs = computeRetryDelayMs({
        attempt,
        baseDelayMs: 500,
        maxDelayMs: 30_000,
        rng: () => 0.9,
      });
      trail.push({ deliveryId: "dlv_cap_01", attempt, waitMs });
    }
    expect(trail).toHaveLength(10);
    expect(Math.max(...trail.map((t) => t.waitMs))).toBeLessThanOrEqual(30_000);
    const totalWaitMs = trail.reduce((acc, t) => acc + t.waitMs, 0);
    expect(totalWaitMs).toBeGreaterThan(30_000);
  });
});
