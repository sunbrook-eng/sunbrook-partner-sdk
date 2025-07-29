import { describe, expect, it } from "vitest";
import { replayDeadLetters, type DeadLetterPage } from "../src/deadLetterReplay.js";

describe("@sunbrook/events DLQ partial-batch retry recovery", () => {
  it("resumes safely after a mid-batch failed delivery without duplicating committed events", async () => {
    const committed = new Set<string>();
    const checkpoints: string[] = [];
    let shouldFailSecond = true;

    const page: DeadLetterPage = {
      items: [
        { cursor: "cur_pb_1", eventId: "evt_pb_1", eventType: "order.updated", lastStatusCode: 503, failedAt: "2025-07-29T08:00:00Z", payload: JSON.stringify({ n: 1 }) },
        { cursor: "cur_pb_2", eventId: "evt_pb_2", eventType: "order.updated", lastStatusCode: 503, failedAt: "2025-07-29T08:01:00Z", payload: JSON.stringify({ n: 2 }) },
        { cursor: "cur_pb_3", eventId: "evt_pb_3", eventType: "order.updated", lastStatusCode: 503, failedAt: "2025-07-29T08:02:00Z", payload: JSON.stringify({ n: 3 }) },
      ],
    };

    await expect(
      replayDeadLetters({
        fetchPage: async () => page,
        deliver: async (rec) => {
          if (rec.eventId === "evt_pb_2" && shouldFailSecond) {
            throw new Error("transient downstream 503");
          }
          committed.add(rec.eventId);
        },
        onCheckpoint: async (cursor) => {
          checkpoints.push(cursor);
        },
        checkpointEvery: 5,
      })
    ).rejects.toThrow("transient downstream 503");

    expect([...committed]).toEqual(["evt_pb_1"]);
    shouldFailSecond = false;

    const deliveredOnRetry: string[] = [];
    const summary = await replayDeadLetters({
      fetchPage: async () => page,
      deliver: async (rec) => {
        if (committed.has(rec.eventId)) {
          return;
        }
        committed.add(rec.eventId);
        deliveredOnRetry.push(rec.eventId);
      },
      onCheckpoint: async (cursor) => {
        checkpoints.push(cursor);
      },
      checkpointEvery: 5,
    });

    expect(deliveredOnRetry).toEqual(["evt_pb_2", "evt_pb_3"]);
    expect(summary.deliveredCount).toBe(3);
    expect(checkpoints).toEqual(["cur_pb_3"]);
  });
});
