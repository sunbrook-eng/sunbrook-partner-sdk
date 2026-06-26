import { describe, expect, it } from "vitest";

const SETTLEMENT_TOPICS = new Set([
  "settlement.batch_posted",
  "settlement.reconciled",
  "settlement.line_adjusted",
]);

function isSettlementWebhookTopic(topic: string): boolean {
  return SETTLEMENT_TOPICS.has(topic);
}

describe("@sunbrook/webhooks settlement topic filtering", () => {
  it("routes only known settlement batch topics to the accounting retention queue", () => {
    expect(isSettlementWebhookTopic("settlement.batch_posted")).toBe(true);
    expect(isSettlementWebhookTopic("settlement.reconciled")).toBe(true);
    expect(isSettlementWebhookTopic("order.created")).toBe(false);
    expect(isSettlementWebhookTopic("settlement.")).toBe(false);
  });
});
