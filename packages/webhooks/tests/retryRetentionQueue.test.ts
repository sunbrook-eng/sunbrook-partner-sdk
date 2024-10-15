import { describe, expect, it } from "vitest";
import { buildSampleWebhookDelivery } from "./deliveryHarness.js";

interface QueuedWebhookRetry {
  readonly deliveryId: string;
  readonly eventId: string;
  readonly failedAtMs: number;
  readonly lastStatus: number;
}

class LocalRetryRetentionQueue {
  private items: QueuedWebhookRetry[] = [];

  constructor(
    private readonly maxRetentionMs: number,
    private readonly maxItems: number
  ) {}

  enqueue(item: QueuedWebhookRetry, nowMs: number): void {
    this.evict(nowMs);
    const existingIdx = this.items.findIndex((i) => i.deliveryId === item.deliveryId);
    if (existingIdx >= 0) {
      this.items[existingIdx] = item;
    } else {
      this.items.push(item);
    }
    if (this.items.length > this.maxItems) {
      this.items = this.items.slice(this.items.length - this.maxItems);
    }
  }

  evict(nowMs: number): number {
    const before = this.items.length;
    const cutoff = nowMs - this.maxRetentionMs;
    this.items = this.items.filter((i) => i.failedAtMs > cutoff);
    return before - this.items.length;
  }

  snapshot(nowMs: number): QueuedWebhookRetry[] {
    this.evict(nowMs);
    return [...this.items];
  }
}

describe("@sunbrook/webhooks LocalRetryRetentionQueue dedup and TTL bounds", () => {
  const SEVENTY_TWO_HOURS_MS = 72 * 60 * 60 * 1000;

  it("deduplicates repeated failed delivery attempts in the local retry retention queue", () => {
    const q = new LocalRetryRetentionQueue(SEVENTY_TWO_HOURS_MS, 50);
    const t0 = Date.parse("2024-10-15T12:00:00Z");
    const d = buildSampleWebhookDelivery({ deliveryId: "dlv_q_1", eventId: "evt_q_1" });
    q.enqueue({ deliveryId: d.deliveryId, eventId: d.eventId, failedAtMs: t0, lastStatus: 503 }, t0);
    q.enqueue({ deliveryId: d.deliveryId, eventId: d.eventId, failedAtMs: t0 + 30_000, lastStatus: 502 }, t0 + 30_000);
    const items = q.snapshot(t0 + 60_000);
    expect(items).toHaveLength(1);
    expect(items[0]?.lastStatus).toBe(502);
  });

  it("enforces both 72-hour local retention TTL and max-item FIFO cap", () => {
    const q = new LocalRetryRetentionQueue(SEVENTY_TWO_HOURS_MS, 2);
    const t0 = Date.parse("2024-10-12T00:00:00Z");
    q.enqueue({ deliveryId: "dlv_1", eventId: "evt_1", failedAtMs: t0, lastStatus: 503 }, t0);
    const t1 = t0 + SEVENTY_TWO_HOURS_MS + 1_000;
    q.enqueue({ deliveryId: "dlv_2", eventId: "evt_2", failedAtMs: t1, lastStatus: 500 }, t1);
    q.enqueue({ deliveryId: "dlv_3", eventId: "evt_3", failedAtMs: t1 + 1_000, lastStatus: 503 }, t1 + 1_000);
    q.enqueue({ deliveryId: "dlv_4", eventId: "evt_4", failedAtMs: t1 + 2_000, lastStatus: 429 }, t1 + 2_000);
    expect(q.snapshot(t1 + 2_000).map((i) => i.deliveryId)).toEqual(["dlv_3", "dlv_4"]);
  });
});
