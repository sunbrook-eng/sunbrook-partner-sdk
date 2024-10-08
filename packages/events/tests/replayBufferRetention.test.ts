import { describe, expect, it } from "vitest";
import { formatEventCursor, parseEventCursor } from "../src/streamCursor.js";

interface BufferedEventRecord {
  readonly cursorToken: string;
  readonly topic: string;
  readonly receivedAtMs: number;
  readonly failed: boolean;
}

class LocalReplayRetentionBuffer {
  private records: BufferedEventRecord[] = [];

  constructor(
    private readonly maxAgeMs: number,
    private readonly maxEntries: number
  ) {}

  push(streamId: string, sequence: string, topic: string, nowMs: number, failed = false): string {
    const cursorToken = formatEventCursor({ streamId, sequence });
    this.records.push({ cursorToken, topic, receivedAtMs: nowMs, failed });
    this.compact(nowMs);
    return cursorToken;
  }

  compact(nowMs: number): void {
    const cutoff = nowMs - this.maxAgeMs;
    this.records = this.records.filter((r) => r.receivedAtMs > cutoff);
    if (this.records.length > this.maxEntries) {
      this.records = this.records.slice(this.records.length - this.maxEntries);
    }
  }

  replayAfter(cursorToken: string): BufferedEventRecord[] {
    const parsed = parseEventCursor(cursorToken);
    const idx = this.records.findIndex((r) => r.cursorToken === formatEventCursor(parsed));
    return idx >= 0 ? this.records.slice(idx + 1) : [...this.records];
  }
}

describe("@sunbrook/events LocalReplayRetentionBuffer TTL and capacity eviction", () => {
  const FORTY_EIGHT_HOURS_MS = 48 * 60 * 60 * 1000;

  it("retains recent stream cursors and replays entries after a reconnect checkpoint", () => {
    const buf = new LocalReplayRetentionBuffer(FORTY_EIGHT_HOURS_MS, 100);
    const base = Date.parse("2024-10-08T08:00:00Z");
    const c1 = buf.push("orders", "101", "order.created", base);
    buf.push("orders", "102", "order.updated", base + 5_000, true);
    buf.push("orders", "103", "shipment.dispatched", base + 10_000);
    const missed = buf.replayAfter(c1);
    expect(missed.map((m) => m.cursorToken)).toEqual(["orders:102", "orders:103"]);
    expect(missed[0]?.failed).toBe(true);
  });

  it("evicts entries older than local replay retention age and caps buffer length", () => {
    const buf = new LocalReplayRetentionBuffer(FORTY_EIGHT_HOURS_MS, 2);
    const base = Date.parse("2024-10-06T08:00:00Z");
    buf.push("orders", "201", "order.created", base);
    buf.push("orders", "202", "order.updated", base + FORTY_EIGHT_HOURS_MS + 1_000);
    buf.push("orders", "203", "order.updated", base + FORTY_EIGHT_HOURS_MS + 2_000);
    buf.push("orders", "204", "order.updated", base + FORTY_EIGHT_HOURS_MS + 3_000);
    expect(buf.replayAfter("orders:201").map((r) => r.cursorToken)).toEqual([
      "orders:203",
      "orders:204",
    ]);
  });
});
