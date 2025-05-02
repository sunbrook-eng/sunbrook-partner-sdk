import { describe, expect, it } from "vitest";
import { z } from "zod";
import { createCursorPageSchema, iterateCursorItems, iterateCursorPages } from "../src/pagination.js";
import { SunbrookError } from "../src/errors.js";

describe("cursor pagination helpers", () => {
  it("validates cursor pages and iterates across multiple pages", async () => {
    const pageSchema = createCursorPageSchema(z.object({ id: z.string() }));
    const pages = [
      pageSchema.parse({ items: [{ id: "a" }], nextCursor: "c2", hasMore: true }),
      pageSchema.parse({ items: [{ id: "b" }], nextCursor: null, hasMore: false }),
    ];
    const collected: string[] = [];
    for await (const item of iterateCursorItems(async (cursor) => (cursor === "c2" ? pages[1] : pages[0]))) {
      collected.push(item.id);
    }
    expect(collected).toEqual(["a", "b"]);
  });

  it("throws SDK_PAGINATION_STALLED if nextCursor repeats", async () => {
    const gen = iterateCursorPages(async () => ({ items: [1], nextCursor: "same", hasMore: true }), {
      initialCursor: "same",
    });
    await expect(async () => {
      for await (const _p of gen) {
        // drain
      }
    }).rejects.toBeInstanceOf(SunbrookError);
  });
});
