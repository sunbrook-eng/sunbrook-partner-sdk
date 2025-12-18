import { describe, expect, it } from "vitest";

interface CompactWebhookRecord {
  readonly deliveryId: string;
  readonly status: number;
  readonly previewBytes: number;
}

class CompactRetentionLog {
  private readonly entries: CompactWebhookRecord[] = [];
  private bytes = 0;

  constructor(
    private readonly maxEntries: number,
    private readonly maxBytes: number
  ) {}

  push(deliveryId: string, status: number, preview: string): void {
    const previewBytes = Buffer.byteLength(preview, "utf8");
    this.entries.push({ deliveryId, status, previewBytes });
    this.bytes += previewBytes;
    while (this.entries.length > this.maxEntries || this.bytes > this.maxBytes) {
      const removed = this.entries.shift();
      if (!removed) break;
      this.bytes -= removed.previewBytes;
    }
  }

  stats(): { count: number; bytes: number } {
    return { count: this.entries.length, bytes: this.bytes };
  }
}

describe("@sunbrook/webhooks CompactRetentionLog byte and entry caps", () => {
  it("holds count and retained bytes under cap across 5,000 failed deliveries", () => {
    const log = new CompactRetentionLog(250, 64_000);
    const samplePreview = "x".repeat(128);
    for (let i = 0; i < 5_000; i += 1) {
      log.push(`dlv_mem_${i}`, i % 3 === 0 ? 503 : 429, samplePreview);
    }
    const { count, bytes } = log.stats();
    expect(count).toBeLessThanOrEqual(250);
    expect(bytes).toBeLessThanOrEqual(64_000);
  });
});
