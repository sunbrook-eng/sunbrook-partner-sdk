import { describe, expect, it } from "vitest";
import { FrozenClock } from "../../events/tests/clockTestHelper.js";

interface RetryEvent {
  readonly deliveryId: string;
  readonly failedAtMs: number;
}

function countActiveInWindow(events: readonly RetryEvent[], nowMs: number, windowMs: number): number {
  return events.filter((e) => nowMs - e.failedAtMs <= windowMs).length;
}

describe("@sunbrook/webhooks sliding window UTC midnight boundary", () => {
  const THIRTY_MIN_MS = 30 * 60 * 1000;

  it("keeps failed webhook attempts counted across UTC midnight until window expires", () => {
    const clock = new FrozenClock("2024-12-18T23:50:00.000Z");
    const items: RetryEvent[] = [
      { deliveryId: "dlv_mid_a", failedAtMs: clock.nowMs() },
      { deliveryId: "dlv_mid_b", failedAtMs: clock.nowMs() + 120_000 },
    ];
    clock.advanceMinutes(15);
    expect(clock.nowIso()).toBe("2024-12-19T00:05:00.000Z");
    expect(countActiveInWindow(items, clock.nowMs(), THIRTY_MIN_MS)).toBe(2);
    clock.advanceMinutes(16);
    expect(countActiveInWindow(items, clock.nowMs(), THIRTY_MIN_MS)).toBe(1);
  });
});
