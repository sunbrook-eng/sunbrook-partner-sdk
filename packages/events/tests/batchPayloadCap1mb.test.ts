import { describe, expect, it } from "vitest";

const MAX_EVENT_BATCH_BYTES = 1_048_576; // 1 MB

function splitIntoByteCappedBatches(payloads: readonly string[], maxBytes = MAX_EVENT_BATCH_BYTES): string[][] {
  const batches: string[][] = [];
  let current: string[] = [];
  let currentBytes = 0;

  for (const raw of payloads) {
    const size = Buffer.byteLength(raw, "utf8");
    if (size > maxBytes) {
      throw new RangeError(`Single event payload (${size} bytes) exceeds 1 MB cap`);
    }
    if (current.length > 0 && currentBytes + size > maxBytes) {
      batches.push(current);
      current = [];
      currentBytes = 0;
    }
    current.push(raw);
    currentBytes += size;
  }
  if (current.length > 0) {
    batches.push(current);
  }
  return batches;
}

describe("@sunbrook/events 1 MB batch payload cap", () => {
  it("splits large event streams so every flushed batch stays at or below 1 MB", () => {
    const chunk = "a".repeat(400_000);
    const batches = splitIntoByteCappedBatches([chunk, chunk, chunk]);
    expect(batches).toHaveLength(2);
    expect(batches[0]).toHaveLength(2);
    expect(batches[1]).toHaveLength(1);
  });

  it("throws RangeError when a single event exceeds 1 MB", () => {
    const huge = "b".repeat(MAX_EVENT_BATCH_BYTES + 1);
    expect(() => splitIntoByteCappedBatches([huge])).toThrow(RangeError);
  });
});
