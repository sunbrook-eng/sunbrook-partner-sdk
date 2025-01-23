import { describe, expect, it } from "vitest";
import { formatEventCursor } from "../src/streamCursor.js";

interface ReplaySlot {
  readonly cursor: string;
  readonly byteSize: number;
}

class ByteBoundedReplayRing {
  private readonly queue: ReplaySlot[] = [];
  private totalBytes = 0;

  constructor(private readonly maxBytes: number) {}

  append(streamId: string, seq: number, byteSize: number): number {
    const cursor = formatEventCursor({ streamId, sequence: String(seq) });
    this.queue.push({ cursor, byteSize });
    this.totalBytes += byteSize;
    let evicted = 0;
    while (this.totalBytes > this.maxBytes && this.queue.length > 1) {
      const removed = this.queue.shift()!;
      this.totalBytes -= removed.byteSize;
      evicted += 1;
    }
    return evicted;
  }

  cursors(): string[] {
    return this.queue.map((q) => q.cursor);
  }
}

describe("@sunbrook/events ByteBoundedReplayRing cursor eviction", () => {
  it("evicts oldest cursors when total retained payload bytes exceed cap", () => {
    const ring = new ByteBoundedReplayRing(1_024);
    ring.append("inventory", 1, 400);
    ring.append("inventory", 2, 400);
    const evicted = ring.append("inventory", 3, 500);
    expect(evicted).toBe(1);
    expect(ring.cursors()).toEqual(["inventory:2", "inventory:3"]);
  });
});
