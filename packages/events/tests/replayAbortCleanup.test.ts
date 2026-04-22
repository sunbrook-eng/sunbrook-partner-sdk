import { describe, expect, it } from "vitest";
import { batchEvents } from "../src/eventBatcher.js";
import { withScopedAbort } from "./abortScopeHelper.js";

describe("@sunbrook/events replay abort listener cleanup", () => {
  it("avoids MaxListenersExceededWarning across 25 sequential batchEvents aborts", async () => {
    const warnings: string[] = [];
    const onWarning = (w: Error): void => {
      warnings.push(w.name);
    };
    process.on("warning", onWarning);
    try {
      for (let i = 0; i < 25; i += 1) {
        await withScopedAbort(async ({ controller, signal }) => {
          async function* singleItem(): AsyncGenerator<number> {
            yield i;
          }
          const collected: number[][] = [];
          for await (const b of batchEvents(singleItem(), { maxBatchSize: 4, flushIntervalMs: 50, signal })) {
            collected.push(b);
          }
          expect(collected).toEqual([[i]]);
          controller.abort();
        });
      }
      expect(warnings).toEqual([]);
    } finally {
      process.off("warning", onWarning);
    }
  });
});
