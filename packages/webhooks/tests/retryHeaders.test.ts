import { describe, expect, it } from "vitest";
import {
  parseDeliveryAttemptHeaders,
  parseRetryAfterHeader,
} from "../src/retryHeaders.js";
import { buildSampleWebhookDelivery } from "./deliveryHarness.js";

describe("@sunbrook/webhooks retryHeaders", () => {
  it("parses delta-seconds Retry-After values into whole seconds", () => {
    expect(parseRetryAfterHeader("45", 1_711_382_400_000)).toBe(45);
    expect(parseRetryAfterHeader(" 0 ", 1_711_382_400_000)).toBe(0);
    expect(parseRetryAfterHeader(undefined, 1_711_382_400_000)).toBeNull();
  });

  it("parses HTTP-date Retry-After headers relative to explicit nowMs", () => {
    const nowMs = Date.parse("Mon, 25 Mar 2024 16:00:00 GMT");
    const future = "Mon, 25 Mar 2024 16:02:15 GMT";
    const past = "Mon, 25 Mar 2024 15:58:00 GMT";
    expect(parseRetryAfterHeader(future, nowMs)).toBe(135);
    expect(parseRetryAfterHeader(past, nowMs)).toBe(0);
    expect(parseRetryAfterHeader("not-a-date", nowMs)).toBeNull();
  });

  it("extracts stable delivery ID and incrementing attempt count across retries", () => {
    const first = buildSampleWebhookDelivery({ deliveryId: "dlv_retry_1", attempt: 1 });
    const third = buildSampleWebhookDelivery({
      deliveryId: "dlv_retry_1",
      attempt: 3,
      retryAfter: "12",
    });
    const meta1 = parseDeliveryAttemptHeaders(first.headers);
    const meta3 = parseDeliveryAttemptHeaders(third.headers);
    expect(meta1).toEqual({
      deliveryId: "dlv_retry_1",
      attemptNumber: 1,
      retryAfterSeconds: null,
    });
    expect(meta3).toEqual({
      deliveryId: "dlv_retry_1",
      attemptNumber: 3,
      retryAfterSeconds: 12,
    });
  });

  it("falls back to attempt 1 on malformed attempt headers and returns null without delivery id", () => {
    expect(parseDeliveryAttemptHeaders({ "x-sunbrook-delivery-attempt": "2" })).toBeNull();
    const meta = parseDeliveryAttemptHeaders({
      "x-sunbrook-delivery-id": "dlv_bad_attempt",
      "x-sunbrook-delivery-attempt": "-4",
    });
    expect(meta?.attemptNumber).toBe(1);
  });
});
