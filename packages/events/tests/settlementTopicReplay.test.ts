import { describe, expect, it } from "vitest";

interface ReplayEnvelope {
  readonly eventId: string;
  readonly topic: string;
  readonly batchId?: string;
}

function selectSettlementReplays(items: readonly ReplayEnvelope[]): ReplayEnvelope[] {
  return items.filter((item) => item.topic.startsWith("settlement.") && Boolean(item.batchId));
}

describe("@sunbrook/events settlement topic replay filter", () => {
  it("selects only settlement events carrying a batchId during replay", () => {
    const selected = selectSettlementReplays([
      { eventId: "evt_1", topic: "order.created" },
      { eventId: "evt_2", topic: "settlement.batch_posted", batchId: "stl_batch_20260625_001" },
      { eventId: "evt_3", topic: "settlement.reconciled", batchId: "stl_batch_20260625_001" },
    ]);
    expect(selected.map((s) => s.eventId)).toEqual(["evt_2", "evt_3"]);
  });
});
