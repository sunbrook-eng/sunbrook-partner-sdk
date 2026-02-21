import { describe, expect, it } from "vitest";
import { batchEvents } from "../src/eventBatcher.js";

interface StreamedOrderEvent {
  readonly id: string;
  readonly sequence: number;
}

describe("@sunbrook/events EventBatcher flush window and checkpointing", () => {
  it("commits checkpoints per flushed batch without losing trailing events", async () => {
    async function* source(): AsyncGenerator<StreamedOrderEvent> {
      for (let i = 1; i <= 5; i += 1) {
        yield { id: `evt_b_${i}`, sequence: i };
      }
    }

    const committedBatches: string[][] = [];
    const committedIds = new Set<string>();

    for await (const batch of batchEvents(source(), { maxBatchSize: 2, flushIntervalMs: 200 })) {
      const ids = batch.map((e) => e.id);
      committedBatches.push(ids);
      for (const id of ids) {
        committedIds.add(id);
      }
    }

    expect(committedBatches).toEqual([
      ["evt_b_1", "evt_b_2"],
      ["evt_b_3", "evt_b_4"],
      ["evt_b_5"],
    ]);
    expect(committedIds.size).toBe(5);
  });
});
