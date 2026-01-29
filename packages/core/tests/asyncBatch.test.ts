import { describe, expect, it } from "vitest";
import { batchAsyncIterable } from "../src/asyncBatch.js";
import { SunbrookError } from "../src/errors.js";

async function* fromArray<T>(values: readonly T[]): AsyncGenerator<T> {
  for (const v of values) {
    yield v;
  }
}

describe("batchAsyncIterable", () => {
  it("groups items by maxBatchSize and flushes trailing partial batch on eof", async () => {
    const batches = [];
    for await (const b of batchAsyncIterable(fromArray([1, 2, 3, 4, 5]), { maxBatchSize: 2 })) {
      batches.push(b);
    }
    expect(batches).toEqual([
      { items: [1, 2], flushedBy: "size", batchIndex: 0 },
      { items: [3, 4], flushedBy: "size", batchIndex: 1 },
      { items: [5], flushedBy: "eof", batchIndex: 2 },
    ]);
  });

  it("rejects invalid maxBatchSize immediately", async () => {
    const iter = batchAsyncIterable(fromArray([1]), { maxBatchSize: 0 });
    await expect(iter.next()).rejects.toBeInstanceOf(SunbrookError);
  });
});
