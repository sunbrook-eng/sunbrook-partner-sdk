import { describe, expect, it } from "vitest";
import { replayDeadLetters, type DeadLetterRecord } from "../src/deadLetterReplay.js";

describe("@sunbrook/events settlement batch replay window", () => {
  it("replays missed settlement.batch_posted events in sequence order", async () => {
    const replayedBatches: string[] = [];
    const records: DeadLetterRecord[] = [
      {
        cursor: "cur_stl_1",
        eventId: "evt_stl_r1",
        eventType: "settlement.batch_posted",
        lastStatusCode: 503,
        failedAt: "2026-01-18T02:10:00Z",
        payload: JSON.stringify({ topic: "settlement.batch_posted", batchId: "stl_batch_20260118_001", batchSequence: 801 }),
      },
      {
        cursor: "cur_stl_2",
        eventId: "evt_ord_ignore",
        eventType: "order.created",
        lastStatusCode: 503,
        failedAt: "2026-01-18T02:11:00Z",
        payload: JSON.stringify({ topic: "order.created", orderId: "ORD-9910" }),
      },
      {
        cursor: "cur_stl_3",
        eventId: "evt_stl_r2",
        eventType: "settlement.reconciled",
        lastStatusCode: 503,
        failedAt: "2026-01-18T02:15:00Z",
        payload: JSON.stringify({ topic: "settlement.reconciled", batchId: "stl_batch_20260118_001", batchSequence: 802 }),
      },
    ];

    const summary = await replayDeadLetters({
      fetchPage: async () => ({ items: records }),
      deliver: async (rec) => {
        const parsed = JSON.parse(rec.payload) as { topic?: string; batchId?: string };
        const topic = String(parsed.topic ?? rec.eventType);
        if (topic.startsWith("settlement.")) {
          replayedBatches.push(`${parsed.batchId}:${topic}`);
        }
      },
    });

    expect(summary.deliveredCount).toBe(3);
    expect(replayedBatches).toEqual([
      "stl_batch_20260118_001:settlement.batch_posted",
      "stl_batch_20260118_001:settlement.reconciled",
    ]);
  });
});
