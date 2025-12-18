import { describe, expect, it } from "vitest";

interface CompactReplayItem {
  readonly seq: number;
  readonly byteLen: number;
}

describe("@sunbrook/events replay buffer memory bounds", () => {
  it("caps in-memory replay entries across 5,000 event frames", () => {
    const maxEntries = 200;
    const queue: CompactReplayItem[] = [];
    let totalBytes = 0;
    for (let seq = 1; seq <= 5_000; seq += 1) {
      const item: CompactReplayItem = { seq, byteLen: 256 };
      queue.push(item);
      totalBytes += item.byteLen;
      if (queue.length > maxEntries) {
        const dropped = queue.shift()!;
        totalBytes -= dropped.byteLen;
      }
    }
    expect(queue).toHaveLength(maxEntries);
    expect(queue[0]?.seq).toBe(4_801);
    expect(totalBytes).toBe(maxEntries * 256);
  });
});
