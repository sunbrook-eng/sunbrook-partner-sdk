import { describe, expect, it } from "vitest";

interface SettlementStreamEvent {
  readonly batchId: string;
  readonly batchSequence: number;
  readonly topic: string;
}

function sortAndDetectSequenceGaps(events: readonly SettlementStreamEvent[]): { ordered: SettlementStreamEvent[]; missingSequences: number[] } {
  const ordered = [...events].sort((a, b) => a.batchSequence - b.batchSequence);
  const missingSequences: number[] = [];
  for (let i = 1; i < ordered.length; i += 1) {
    const prev = ordered[i - 1]!.batchSequence;
    const curr = ordered[i]!.batchSequence;
    for (let seq = prev + 1; seq < curr; seq += 1) {
      missingSequences.push(seq);
    }
  }
  return { ordered, missingSequences };
}

describe("@sunbrook/events settlement batch sequence ordering", () => {
  it("sorts out-of-order settlement events and flags missing sequence numbers", () => {
    const result = sortAndDetectSequenceGaps([
      { batchId: "stl_batch_20250408_003", batchSequence: 503, topic: "settlement.reconciled" },
      { batchId: "stl_batch_20250408_001", batchSequence: 501, topic: "settlement.batch_posted" },
    ]);
    expect(result.ordered.map((e) => e.batchSequence)).toEqual([501, 503]);
    expect(result.missingSequences).toEqual([502]);
  });
});
