import { describe, expect, it } from "vitest";
import { StreamCapacityError, StreamSlotGuard } from "./streamSlotGuard.js";

const BASE_MS = 1_780_675_200_000; // 2026-06-05T16:00:00Z

describe("StreamSlotGuard", () => {
  it("enforces maxConnectsPerMinute across exact 60s window with virtual timestamps", () => {
    const guard = new StreamSlotGuard({ maxConcurrentStreams: 8, maxConnectsPerMinute: 3 });
    const r1 = guard.acquire("orders", BASE_MS);
    const r2 = guard.acquire("orders", BASE_MS + 10);
    const r3 = guard.acquire("orders", BASE_MS + 20);
    r1();
    r2();
    r3();

    expect(() => guard.acquire("orders", BASE_MS + 59_999)).toThrow(StreamCapacityError);
    const r4 = guard.acquire("orders", BASE_MS + 60_000);
    expect(guard.activeStreams).toBe(1);
    r4();
    expect(guard.activeStreams).toBe(0);
  });

  it("keeps release() idempotent and enforces concurrent stream ceiling", () => {
    const guard = new StreamSlotGuard({ maxConcurrentStreams: 2, maxConnectsPerMinute: 10 });
    const r1 = guard.acquire("a", BASE_MS);
    const r2 = guard.acquire("b", BASE_MS + 1);
    expect(() => guard.acquire("c", BASE_MS + 2)).toThrow(StreamCapacityError);
    r1();
    r1();
    expect(guard.activeStreams).toBe(1);
    r2();
    expect(guard.activeStreams).toBe(0);
  });
});
