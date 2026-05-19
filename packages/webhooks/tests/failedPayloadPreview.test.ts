import { describe, expect, it } from "vitest";
import { truncateUtf8Preview } from "../src/payloadPreview.js";
import { buildSampleWebhookDelivery } from "./deliveryHarness.js";

interface FailedDeliveryLogRow {
  readonly deliveryId: string;
  readonly status: number;
  readonly preview: string;
}

function formatFailedLogRow(deliveryId: string, status: number, rawBody: string): FailedDeliveryLogRow {
  return {
    deliveryId,
    status,
    preview: truncateUtf8Preview(rawBody, 128),
  };
}

describe("@sunbrook/webhooks failed delivery preview formatting", () => {
  it("truncates failed webhook body previews cleanly for delivery logs", () => {
    const sample = buildSampleWebhookDelivery({
      deliveryId: "dlv_prev_9",
      payload: { id: "evt_prev_9", memo: "Organic Jalape\u00f1o Snack Box ".repeat(12) },
    });
    const row = formatFailedLogRow(sample.deliveryId, 503, sample.body);
    expect(row.deliveryId).toBe("dlv_prev_9");
    expect(row.status).toBe(503);
    expect(row.preview.includes("\uFFFD")).toBe(false);
  });
});
