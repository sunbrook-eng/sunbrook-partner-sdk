import { describe, expect, it } from "vitest";

export type FailureBucket = "throttled_429" | "transient_5xx" | "client_4xx" | "ok";

interface RetainedAttempt {
  readonly deliveryId: string;
  readonly status: number;
  readonly timestampMs: number;
}

export function classifyDeliveryStatus(status: number): FailureBucket {
  if (status >= 200 && status < 300) return "ok";
  if (status === 429) return "throttled_429";
  if (status >= 500) return "transient_5xx";
  return "client_4xx";
}

export function summarizeRetentionWindow(
  records: readonly RetainedAttempt[],
  nowMs: number,
  windowMs: number
): Record<FailureBucket, number> {
  const counts: Record<FailureBucket, number> = {
    throttled_429: 0,
    transient_5xx: 0,
    client_4xx: 0,
    ok: 0,
  };
  for (const r of records) {
    if (nowMs - r.timestampMs <= windowMs) {
      counts[classifyDeliveryStatus(r.status)] += 1;
    }
  }
  return counts;
}

describe("@sunbrook/webhooks summarizeRetentionWindow status bucketing", () => {
  const SIXTY_MIN_MS = 60 * 60 * 1000;

  it("buckets failed webhook deliveries inside a 60-minute sliding window", () => {
    const now = Date.parse("2025-11-20T15:00:00Z");
    const rows: RetainedAttempt[] = [
      { deliveryId: "dlv_old", status: 503, timestampMs: now - SIXTY_MIN_MS - 1_000 },
      { deliveryId: "dlv_1", status: 429, timestampMs: now - 300_000 },
      { deliveryId: "dlv_2", status: 502, timestampMs: now - 120_000 },
      { deliveryId: "dlv_3", status: 503, timestampMs: now - 60_000 },
      { deliveryId: "dlv_4", status: 413, timestampMs: now - 30_000 },
      { deliveryId: "dlv_5", status: 200, timestampMs: now - 10_000 },
    ];
    expect(summarizeRetentionWindow(rows, now, SIXTY_MIN_MS)).toEqual({
      throttled_429: 1,
      transient_5xx: 2,
      client_4xx: 1,
      ok: 1,
    });
  });
});
