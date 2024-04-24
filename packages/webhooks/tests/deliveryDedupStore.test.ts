import { describe, expect, it } from "vitest";
import { parseDeliveryAttemptHeaders } from "../src/retryHeaders.js";
import { buildSampleWebhookDelivery } from "./deliveryHarness.js";

class LocalDedupRetentionStore {
  private readonly seen = new Map<string, number>();

  constructor(private readonly retentionMs: number) {}

  tryClaim(deliveryId: string, nowMs: number): boolean {
    this.evictExpired(nowMs);
    if (this.seen.has(deliveryId)) {
      return false;
    }
    this.seen.set(deliveryId, nowMs + this.retentionMs);
    return true;
  }

  release(deliveryId: string): void {
    this.seen.delete(deliveryId);
  }

  evictExpired(nowMs: number): number {
    let removed = 0;
    for (const [id, expiresAt] of this.seen.entries()) {
      if (expiresAt <= nowMs) {
        this.seen.delete(id);
        removed += 1;
      }
    }
    return removed;
  }

  size(): number {
    return this.seen.size;
  }
}

describe("LocalDedupRetentionStore delivery deduplication and TTL eviction", () => {
  const SEVENTY_TWO_HOURS_MS = 72 * 60 * 60 * 1000;

  it("deduplicates retried deliveries with the same X-Sunbrook-Delivery-Id", () => {
    const store = new LocalDedupRetentionStore(SEVENTY_TWO_HOURS_MS);
    const t0 = 1_713_974_400_000;
    const first = parseDeliveryAttemptHeaders(
      buildSampleWebhookDelivery({ deliveryId: "dlv_dup_01", attempt: 1 }).headers
    )!;
    const retry = parseDeliveryAttemptHeaders(
      buildSampleWebhookDelivery({ deliveryId: "dlv_dup_01", attempt: 2 }).headers
    )!;
    expect(store.tryClaim(first.deliveryId, t0)).toBe(true);
    expect(store.tryClaim(retry.deliveryId, t0 + 120_000)).toBe(false);
  });

  it("allows retry after explicit lock release on failed handler execution", () => {
    const store = new LocalDedupRetentionStore(SEVENTY_TWO_HOURS_MS);
    const t0 = 1_713_974_400_000;
    expect(store.tryClaim("dlv_fail_02", t0)).toBe(true);
    store.release("dlv_fail_02");
    expect(store.tryClaim("dlv_fail_02", t0 + 30_000)).toBe(true);
  });

  it("evicts entries once local retention TTL expires", () => {
    const store = new LocalDedupRetentionStore(SEVENTY_TWO_HOURS_MS);
    const t0 = 1_713_974_400_000;
    store.tryClaim("dlv_old_03", t0);
    expect(store.evictExpired(t0 + SEVENTY_TWO_HOURS_MS)).toBe(1);
    expect(store.size()).toBe(0);
  });
});
