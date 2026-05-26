import { describe, expect, it } from "vitest";

interface TelemetryEvent {
  readonly topic: string;
  readonly attempt: number;
  readonly status: number;
  readonly tsMs: number;
}

export class WebhookRetryTelemetry {
  private events: TelemetryEvent[] = [];
  private evictedCount = 0;

  constructor(private readonly windowMs: number) {}

  record(ev: TelemetryEvent): void {
    this.events.push(ev);
    this.trim(ev.tsMs);
  }

  trim(nowMs: number): void {
    const before = this.events.length;
    this.events = this.events.filter((e) => nowMs - e.tsMs <= this.windowMs);
    this.evictedCount += before - this.events.length;
  }

  failedByTopic(nowMs: number): Record<string, number> {
    this.trim(nowMs);
    const out: Record<string, number> = {};
    for (const ev of this.events) {
      if (ev.status >= 500 || ev.status === 429) {
        out[ev.topic] = (out[ev.topic] ?? 0) + 1;
      }
    }
    return out;
  }

  totalEvicted(): number {
    return this.evictedCount;
  }
}

describe("@sunbrook/webhooks sliding-window retry telemetry counters", () => {
  const FIFTEEN_MIN_MS = 15 * 60 * 1000;

  it("aggregates failed retries per topic and counts evicted window samples", () => {
    const metrics = new WebhookRetryTelemetry(FIFTEEN_MIN_MS);
    const t0 = Date.parse("2026-05-26T10:00:00Z");
    metrics.record({ topic: "order.created", attempt: 1, status: 503, tsMs: t0 });
    metrics.record({ topic: "settlement.batch_posted", attempt: 2, status: 429, tsMs: t0 + 60_000 });
    metrics.record({ topic: "settlement.batch_posted", attempt: 3, status: 502, tsMs: t0 + 120_000 });
    expect(metrics.failedByTopic(t0 + 180_000)).toEqual({
      "order.created": 1,
      "settlement.batch_posted": 2,
    });
    expect(metrics.failedByTopic(t0 + FIFTEEN_MIN_MS + 30_000)).toEqual({
      "settlement.batch_posted": 2,
    });
    expect(metrics.totalEvicted()).toBe(1);
  });
});
