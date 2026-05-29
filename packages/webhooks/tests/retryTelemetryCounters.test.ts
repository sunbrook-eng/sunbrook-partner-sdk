import { describe, expect, it } from "vitest";

interface TelemetryEvent {
  readonly topic: string;
  readonly attempt: number;
  readonly status: number;
  readonly tsMs: number;
}

class WebhookRetryTelemetry {
  private events: TelemetryEvent[] = [];

  constructor(private readonly windowMs: number) {}

  record(ev: TelemetryEvent): void {
    this.events.push(ev);
  }

  failedByTopic(nowMs: number): Record<string, number> {
    this.events = this.events.filter((e) => nowMs - e.tsMs <= this.windowMs);
    const out: Record<string, number> = {};
    for (const ev of this.events) {
      if (ev.status >= 500 || ev.status === 429) {
        out[ev.topic] = (out[ev.topic] ?? 0) + 1;
      }
    }
    return out;
  }
}

describe("@sunbrook/webhooks sliding-window retry telemetry (release/2.4)", () => {
  it("counts failed retries per topic inside a 15-minute window", () => {
    const m = new WebhookRetryTelemetry(15 * 60 * 1000);
    const t0 = Date.parse("2026-05-29T10:00:00Z");
    m.record({ topic: "order.created", attempt: 1, status: 503, tsMs: t0 });
    m.record({ topic: "settlement.batch_posted", attempt: 2, status: 429, tsMs: t0 + 30_000 });
    expect(m.failedByTopic(t0 + 60_000)).toEqual({
      "order.created": 1,
      "settlement.batch_posted": 1,
    });
  });
});
