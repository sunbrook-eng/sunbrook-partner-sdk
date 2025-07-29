import { describe, expect, it } from "vitest";
import { FrozenClock } from "./clockTestHelper.js";

interface DlqCheckpointRecord {
  readonly eventId: string;
  readonly cursor: string;
  readonly replayedAtMs: number;
}

class DlqRetentionStore {
  private rows: DlqCheckpointRecord[] = [];

  constructor(
    private readonly ttlMs: number,
    private readonly maxRows: number
  ) {}

  record(eventId: string, cursor: string, nowMs: number): void {
    this.rows = this.rows.filter((r) => r.eventId !== eventId);
    this.rows.push({ eventId, cursor, replayedAtMs: nowMs });
    this.prune(nowMs);
  }

  prune(nowMs: number): number {
    const before = this.rows.length;
    const cutoff = nowMs - this.ttlMs;
    this.rows = this.rows.filter((r) => r.replayedAtMs > cutoff);
    if (this.rows.length > this.maxRows) {
      this.rows = this.rows.slice(this.rows.length - this.maxRows);
    }
    return before - this.rows.length;
  }

  hasEvent(eventId: string): boolean {
    return this.rows.some((r) => r.eventId === eventId);
  }

  size(): number {
    return this.rows.length;
  }
}

describe("@sunbrook/events DlqRetentionStore checkpoint TTL and row-cap eviction", () => {
  const FOURTEEN_DAYS_MS = 14 * 24 * 60 * 60 * 1000;

  it("evicts checkpoints past 14-day retention TTL and enforces maxRows cap", () => {
    const clock = new FrozenClock("2025-07-01T00:00:00.000Z");
    const store = new DlqRetentionStore(FOURTEEN_DAYS_MS, 2);
    store.record("evt_dlq_1", "cur_1", clock.nowMs());
    clock.advanceMs(FOURTEEN_DAYS_MS + 1_000);
    store.record("evt_dlq_2", "cur_2", clock.nowMs());
    store.record("evt_dlq_3", "cur_3", clock.nowMs() + 1_000);
    store.record("evt_dlq_4", "cur_4", clock.nowMs() + 2_000);
    expect(store.hasEvent("evt_dlq_1")).toBe(false);
    expect(store.hasEvent("evt_dlq_2")).toBe(false);
    expect(store.hasEvent("evt_dlq_3")).toBe(true);
    expect(store.hasEvent("evt_dlq_4")).toBe(true);
    expect(store.size()).toBe(2);
  });
});
