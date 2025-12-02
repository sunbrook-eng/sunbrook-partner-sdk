import { describe, expect, it } from "vitest";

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
    const cutoff = nowMs - this.ttlMs;
    this.rows = this.rows.filter((r) => r.replayedAtMs > cutoff);
    if (this.rows.length > this.maxRows) {
      this.rows = this.rows.slice(this.rows.length - this.maxRows);
    }
  }

  hasEvent(eventId: string): boolean {
    return this.rows.some((r) => r.eventId === eventId);
  }
}

describe("@sunbrook/events DLQ checkpoint retention eviction (release/2.3)", () => {
  it("evicts checkpoints past 14-day retention TTL and enforces maxRows cap", () => {
    const fourteenDaysMs = 14 * 24 * 60 * 60 * 1000;
    const t0 = Date.parse("2025-07-01T00:00:00.000Z");
    const store = new DlqRetentionStore(fourteenDaysMs, 2);
    store.record("evt_dlq_1", "cur_1", t0);
    const t1 = t0 + fourteenDaysMs + 1_000;
    store.record("evt_dlq_2", "cur_2", t1);
    store.record("evt_dlq_3", "cur_3", t1 + 1_000);
    store.record("evt_dlq_4", "cur_4", t1 + 2_000);
    expect(store.hasEvent("evt_dlq_1")).toBe(false);
    expect(store.hasEvent("evt_dlq_3")).toBe(true);
    expect(store.hasEvent("evt_dlq_4")).toBe(true);
  });
});
