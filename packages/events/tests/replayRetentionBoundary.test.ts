import { describe, expect, it } from "vitest";
import { FrozenClock } from "./clockTestHelper.js";

interface ReplayEntry {
  readonly id: string;
  readonly storedAtMs: number;
}

function filterRetained(entries: readonly ReplayEntry[], nowMs: number, ttlMs: number): ReplayEntry[] {
  return entries.filter((e) => nowMs - e.storedAtMs < ttlMs);
}

describe("@sunbrook/events replay retention cutoff across UTC midnight", () => {
  const FORTY_EIGHT_HOURS_MS = 48 * 60 * 60 * 1000;

  it("evaluates replay retention consistently across 00:00 UTC midnight", () => {
    const clock = new FrozenClock("2024-12-18T23:59:59.500Z");
    const entries: ReplayEntry[] = [{ id: "evt_mid_1", storedAtMs: clock.nowMs() }];
    clock.advanceMs(1_000);
    expect(clock.nowIso()).toBe("2024-12-19T00:00:00.500Z");
    expect(filterRetained(entries, clock.nowMs(), FORTY_EIGHT_HOURS_MS)).toHaveLength(1);
    clock.advanceMs(FORTY_EIGHT_HOURS_MS - 1_000);
    expect(filterRetained(entries, clock.nowMs(), FORTY_EIGHT_HOURS_MS)).toHaveLength(0);
  });
});
