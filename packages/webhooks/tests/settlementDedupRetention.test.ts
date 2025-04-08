import { describe, expect, it } from "vitest";
import {
  SAMPLE_SETTLEMENT_POSTED,
  SAMPLE_SETTLEMENT_RECONCILED,
  type SettlementBatchWebhookPayload,
} from "./sampleSettlementEvents.js";

class InMemorySettlementLedger {
  private readonly deliveries = new Map<string, number>();
  private readonly appliedTopics = new Set<string>();

  apply(deliveryId: string, payload: SettlementBatchWebhookPayload, nowMs: number): "applied" | "duplicate_delivery" | "duplicate_topic" {
    if (this.deliveries.has(deliveryId)) {
      return "duplicate_delivery";
    }
    this.deliveries.set(deliveryId, nowMs);
    const key = `${payload.batchId}:${payload.topic}`;
    if (this.appliedTopics.has(key)) {
      return "duplicate_topic";
    }
    this.appliedTopics.add(key);
    return "applied";
  }

  pruneDeliveriesOlderThan(cutoffMs: number): number {
    let removed = 0;
    for (const [id, ts] of this.deliveries.entries()) {
      if (ts < cutoffMs) {
        this.deliveries.delete(id);
        removed += 1;
      }
    }
    return removed;
  }
}

describe("@sunbrook/webhooks settlement deduplication and 30-day cache pruning", () => {
  it("blocks both retry duplicates and replayed batch topics", () => {
    const ledger = new InMemorySettlementLedger();
    const t0 = Date.parse("2025-04-08T12:00:00Z");
    expect(ledger.apply("dlv_stl_1", SAMPLE_SETTLEMENT_POSTED, t0)).toBe("applied");
    expect(ledger.apply("dlv_stl_1", SAMPLE_SETTLEMENT_POSTED, t0 + 60_000)).toBe("duplicate_delivery");
    expect(ledger.apply("dlv_stl_replay", SAMPLE_SETTLEMENT_POSTED, t0 + 3_600_000)).toBe("duplicate_topic");
    expect(ledger.apply("dlv_stl_2", SAMPLE_SETTLEMENT_RECONCILED, t0 + 7_200_000)).toBe("applied");
  });

  it("prunes expired delivery-id cache rows past 30-day retention", () => {
    const ledger = new InMemorySettlementLedger();
    const t0 = Date.parse("2025-03-01T00:00:00Z");
    ledger.apply("dlv_old", SAMPLE_SETTLEMENT_POSTED, t0);
    const thirtyDaysMs = 30 * 24 * 60 * 60 * 1000;
    expect(ledger.pruneDeliveriesOlderThan(t0 + thirtyDaysMs + 1)).toBe(1);
  });
});
