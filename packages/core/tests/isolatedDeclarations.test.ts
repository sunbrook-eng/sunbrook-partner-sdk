import { describe, expect, it } from "vitest";
import { z } from "zod";
import { apiErrorPayloadSchema, strictRecordSchema } from "../src/schemas.js";
import { createCursorPageSchema, type CursorPageSchema } from "../src/pagination.js";

describe("isolatedDeclarations explicit schema exports", () => {
  it("retains full static inference on CursorPageSchema and strictRecordSchema", () => {
    const itemSchema = strictRecordSchema({ sku: z.string(), qty: z.number().int() });
    const pageSchema: CursorPageSchema<typeof itemSchema> = createCursorPageSchema(itemSchema);
    const parsed = pageSchema.parse({
      items: [{ sku: "OAT-32", qty: 12 }],
      nextCursor: "cur_next",
      hasMore: true,
    });
    expect(parsed.items[0]?.sku).toBe("OAT-32");
    expect(apiErrorPayloadSchema.parse({ error: { code: "RATE_LIMITED", message: "slow", extra: 1 } }).error.code).toBe("RATE_LIMITED");
  });
});
