import { describe, expect, it } from "vitest";
import { replayDeadLetters, type DeadLetterRecord } from "./deadLetterReplay.js";

function makeRecords(count: number): DeadLetterRecord[] {
  return Array.from({ length: count }, (_, idx) => ({
    cursor: `cur_${idx + 1}`,
    eventId: `evt_${idx + 1}`,
    eventType: "order.updated",
    lastStatusCode: 503,
    failedAt: "2025-07-01T12:00:00Z",
    payload: `{"seq":${idx + 1}}`,
  }));
}

describe("replayDeadLetters", () => {
  it("flushes onCheckpoint for trailing partial batches", async () => {
    const checkpoints: string[] = [];
    const summary = await replayDeadLetters({
      checkpointEvery: 4,
      fetchPage: async () => ({ items: makeRecords(6) }),
      deliver: async () => {},
      onCheckpoint: (cur) => {
        checkpoints.push(cur);
      },
    });
    expect(summary.deliveredCount).toBe(6);
    expect(checkpoints).toEqual(["cur_4", "cur_6"]);
  });

  it("flushes progress made before AbortSignal fires", async () => {
    const ac = new AbortController();
    const checkpoints: string[] = [];
    const summary = await replayDeadLetters({
      checkpointEvery: 10,
      signal: ac.signal,
      fetchPage: async () => ({ items: makeRecords(5) }),
      deliver: async (rec) => {
        if (rec.eventId === "evt_2") ac.abort();
      },
      onCheckpoint: (cur) => {
        checkpoints.push(cur);
      },
    });
    expect(summary.deliveredCount).toBe(2);
    expect(checkpoints).toEqual(["cur_2"]);
  });
});
