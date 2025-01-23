import { describe, expect, it } from "vitest";

interface RingDeliveryItem {
  readonly deliveryId: string;
  readonly failed: boolean;
  readonly recordedAtMs: number;
}

class BoundedRetentionRing {
  private readonly buffer: Array<RingDeliveryItem | undefined>;
  private writeIdx = 0;
  private count = 0;

  constructor(private readonly capacity: number) {
    this.buffer = new Array<RingDeliveryItem | undefined>(capacity);
  }

  push(item: RingDeliveryItem): void {
    this.buffer[this.writeIdx] = item;
    this.writeIdx = (this.writeIdx + 1) % this.capacity;
    this.count = Math.min(this.count + 1, this.capacity);
  }

  ordered(): RingDeliveryItem[] {
    const out: RingDeliveryItem[] = [];
    const start = this.count < this.capacity ? 0 : this.writeIdx;
    for (let i = 0; i < this.count; i += 1) {
      const item = this.buffer[(start + i) % this.capacity];
      if (item) out.push(item);
    }
    return out;
  }
}

describe("@sunbrook/webhooks BoundedRetentionRing FIFO eviction", () => {
  it("overwrites oldest delivery entries deterministically on wrap-around", () => {
    const ring = new BoundedRetentionRing(3);
    ring.push({ deliveryId: "dlv_r1", failed: true, recordedAtMs: 1_000 });
    ring.push({ deliveryId: "dlv_r2", failed: false, recordedAtMs: 2_000 });
    ring.push({ deliveryId: "dlv_r3", failed: true, recordedAtMs: 3_000 });
    ring.push({ deliveryId: "dlv_r4", failed: false, recordedAtMs: 4_000 });
    expect(ring.ordered().map((x) => x.deliveryId)).toEqual(["dlv_r2", "dlv_r3", "dlv_r4"]);
  });
});
