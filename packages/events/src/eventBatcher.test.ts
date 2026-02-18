import { describe, expect, it } from "vitest";
import { batchEvents } from "./eventBatcher.js";

describe("batchEvents", () => {
  it("wakes immediately on AbortSignal and flushes buffered events", async () => {
    const ac = new AbortController();
    async function* slowSource(): AsyncGenerator<number> {
      yield 1;
      yield 2;
      await new Promise(() => {});
    }

    const batches: number[][] = [];
    setTimeout(() => ac.abort(), 30);
    const started = Date.now();
    for await (const batch of batchEvents(slowSource(), { maxBatchSize: 10, flushIntervalMs: 30_000, signal: ac.signal })) {
      batches.push(batch);
    }
    expect(Date.now() - started).toBeLessThan(500);
    expect(batches).toEqual([[1, 2]]);
  });
});
