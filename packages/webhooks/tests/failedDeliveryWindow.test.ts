import { describe, expect, it } from "vitest";

interface DeliveryOutcomeSample {
  readonly deliveryId: string;
  readonly status: number;
  readonly timestampMs: number;
}

class FailedDeliverySlidingWindow {
  private samples: DeliveryOutcomeSample[] = [];

  constructor(private readonly windowMs: number) {}

  record(deliveryId: string, status: number, nowMs: number): void {
    this.samples.push({ deliveryId, status, timestampMs: nowMs });
    this.trim(nowMs);
  }

  trim(nowMs: number): void {
    const floor = nowMs - this.windowMs;
    this.samples = this.samples.filter((s) => s.timestampMs > floor);
  }

  failureRate(nowMs: number): number {
    this.trim(nowMs);
    if (this.samples.length === 0) {
      return 0;
    }
    const failed = this.samples.filter((s) => s.status >= 500 || s.status === 429).length;
    return failed / this.samples.length;
  }

  countFailed(nowMs: number): number {
    this.trim(nowMs);
    return this.samples.filter((s) => s.status >= 500 || s.status === 429).length;
  }
}

describe("@sunbrook/webhooks failed delivery sliding window", () => {
  const FIFTEEN_MIN_MS = 15 * 60 * 1000;

  it("computes retryable failure rate inside a 15-minute sliding window", () => {
    const win = new FailedDeliverySlidingWindow(FIFTEEN_MIN_MS);
    const t0 = Date.parse("2024-10-15T10:00:00Z");
    win.record("dlv_1", 200, t0);
    win.record("dlv_2", 200, t0 + 1_000);
    win.record("dlv_3", 503, t0 + 2_000);
    win.record("dlv_4", 429, t0 + 3_000);
    expect(win.countFailed(t0 + 4_000)).toBe(2);
    expect(win.failureRate(t0 + 4_000)).toBeCloseTo(0.5, 5);
  });

  it("ages out earlier failed webhook samples once the window advances", () => {
    const win = new FailedDeliverySlidingWindow(FIFTEEN_MIN_MS);
    const t0 = Date.parse("2024-10-15T10:00:00Z");
    win.record("dlv_old", 502, t0);
    win.record("dlv_ok", 200, t0 + FIFTEEN_MIN_MS + 5_000);
    expect(win.countFailed(t0 + FIFTEEN_MIN_MS + 5_000)).toBe(0);
    expect(win.failureRate(t0 + FIFTEEN_MIN_MS + 5_000)).toBe(0);
  });
});
