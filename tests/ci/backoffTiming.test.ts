import { describe, expect, it } from "vitest";
import { VirtualClock } from "./virtualClock.js";

function computeCappedBackoffMs(attempt: number, baseMs: number, maxMs: number, jitterFactor: number): number {
  const raw = Math.min(maxMs, baseMs * 2 ** attempt);
  return Math.round(raw * jitterFactor);
}

describe("deterministic backoff retry schedule", () => {
  it("records exact capped exponential delays on VirtualClock", async () => {
    const clock = new VirtualClock(1_718_726_400_000);
    const start = clock.nowMs();
    const factors = [0.75, 0.9, 1.0, 0.85];
    for (let attempt = 0; attempt < factors.length; attempt += 1) {
      const delay = computeCappedBackoffMs(attempt, 100, 500, factors[attempt]);
      await clock.sleep(delay);
    }
    expect(clock.sleeps()).toEqual([75, 180, 400, 425]);
    expect(clock.nowMs() - start).toBe(1080);
  });

  it("rejects negative clock adjustments", () => {
    const clock = new VirtualClock();
    expect(() => clock.advance(-1)).toThrow(RangeError);
  });
});
