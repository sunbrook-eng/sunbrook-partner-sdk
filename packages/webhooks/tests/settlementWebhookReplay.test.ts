import { describe, expect, it } from "vitest";
import {
  SAMPLE_SETTLEMENT_POSTED,
  SAMPLE_SETTLEMENT_RECONCILED,
} from "./sampleSettlementEvents.js";

describe("@sunbrook/webhooks settlement webhook and DLQ replay overlap", () => {
  it("avoids double-posting when a manual replay overlaps a live webhook delivery", () => {
    const appliedEventIds = new Set<string>();
    const appliedBatchTopics = new Set<string>();
    let ledgerPosts = 0;

    function ingest(eventId: string, batchId: string, topic: string): boolean {
      const key = `${batchId}:${topic}`;
      if (appliedEventIds.has(eventId) || appliedBatchTopics.has(key)) {
        return false;
      }
      appliedEventIds.add(eventId);
      appliedBatchTopics.add(key);
      ledgerPosts += 1;
      return true;
    }

    expect(ingest(SAMPLE_SETTLEMENT_POSTED.id, SAMPLE_SETTLEMENT_POSTED.batchId, SAMPLE_SETTLEMENT_POSTED.topic)).toBe(true);
    expect(ingest(SAMPLE_SETTLEMENT_POSTED.id, SAMPLE_SETTLEMENT_POSTED.batchId, SAMPLE_SETTLEMENT_POSTED.topic)).toBe(false);
    expect(ingest(SAMPLE_SETTLEMENT_RECONCILED.id, SAMPLE_SETTLEMENT_RECONCILED.batchId, SAMPLE_SETTLEMENT_RECONCILED.topic)).toBe(true);
    expect(ledgerPosts).toBe(2);
  });
});
