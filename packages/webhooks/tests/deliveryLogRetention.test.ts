import { describe, expect, it } from "vitest";
import { parseDeliveryAttemptHeaders } from "../src/retryHeaders.js";
import { buildSampleWebhookDelivery } from "./deliveryHarness.js";

interface DeliveryLogEntry {
  readonly deliveryId: string;
  readonly eventId: string;
  readonly attempts: number[];
  readonly lastStatus: number;
  readonly updatedAtMs: number;
}

class WebhookDeliveryLogStore {
  private readonly entries = new Map<string, DeliveryLogEntry>();

  constructor(private readonly retentionMs: number) {}

  recordAttempt(headers: Record<string, string>, status: number, nowMs: number): DeliveryLogEntry {
    const meta = parseDeliveryAttemptHeaders(headers);
    if (!meta) {
      throw new Error("Missing x-sunbrook-delivery-id header");
    }
    const existing = this.entries.get(meta.deliveryId);
    const attempts = existing ? [...existing.attempts, meta.attemptNumber] : [meta.attemptNumber];
    const next: DeliveryLogEntry = {
      deliveryId: meta.deliveryId,
      eventId: headers["x-sunbrook-event-id"] ?? "",
      attempts,
      lastStatus: status,
      updatedAtMs: nowMs,
    };
    this.entries.set(meta.deliveryId, next);
    return next;
  }

  pruneExpired(nowMs: number): number {
    let pruned = 0;
    for (const [id, entry] of this.entries.entries()) {
      if (nowMs - entry.updatedAtMs >= this.retentionMs) {
        this.entries.delete(id);
        pruned += 1;
      }
    }
    return pruned;
  }

  listFailed(): DeliveryLogEntry[] {
    return [...this.entries.values()].filter((e) => e.lastStatus >= 400);
  }
}

describe("@sunbrook/webhooks WebhookDeliveryLogStore grouping and 7-day pruning", () => {
  const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;

  it("groups failed webhook retries under a single delivery-log entry", () => {
    const log = new WebhookDeliveryLogStore(SEVEN_DAYS_MS);
    const t0 = Date.parse("2024-10-08T12:00:00Z");
    const d1 = buildSampleWebhookDelivery({ deliveryId: "dlv_log_10", attempt: 1 });
    const d2 = buildSampleWebhookDelivery({ deliveryId: "dlv_log_10", attempt: 2 });
    log.recordAttempt(d1.headers, 503, t0);
    const updated = log.recordAttempt(d2.headers, 502, t0 + 60_000);
    expect(updated.attempts).toEqual([1, 2]);
    expect(log.listFailed()).toHaveLength(1);
  });

  it("prunes expired delivery-log entries after local 7-day retention elapses", () => {
    const log = new WebhookDeliveryLogStore(SEVEN_DAYS_MS);
    const t0 = Date.parse("2024-10-01T00:00:00Z");
    const d = buildSampleWebhookDelivery({ deliveryId: "dlv_old_11", attempt: 1 });
    log.recordAttempt(d.headers, 500, t0);
    expect(log.pruneExpired(t0 + SEVEN_DAYS_MS - 1)).toBe(0);
    expect(log.pruneExpired(t0 + SEVEN_DAYS_MS)).toBe(1);
    expect(log.listFailed()).toHaveLength(0);
  });
});
