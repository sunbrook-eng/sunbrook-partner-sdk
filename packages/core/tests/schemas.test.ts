import { describe, expect, it } from "vitest";
import { isoTimestampSchema, opaqueCursorSchema, parseWithSchema } from "../src/schemas.js";
import { SunbrookValidationError } from "../src/errors.js";

describe("core Zod primitives", () => {
  it("accepts UTC Z and explicit numeric offsets", () => {
    expect(isoTimestampSchema.parse("2024-07-26T14:00:00Z")).toBe("2024-07-26T14:00:00Z");
    expect(isoTimestampSchema.parse("2024-07-26T14:00:00+00:00")).toBe("2024-07-26T14:00:00+00:00");
    expect(isoTimestampSchema.parse("2024-07-26T09:00:00-05:00")).toBe("2024-07-26T09:00:00-05:00");
  });

  it("rejects malformed cursors and wraps errors in SunbrookValidationError", () => {
    expect(() => parseWithSchema(opaqueCursorSchema, "has space", "req_9")).toThrow(SunbrookValidationError);
    expect(opaqueCursorSchema.parse("eyJpZCI6IjEwNCJ9")).toBe("eyJpZCI6IjEwNCJ9");
  });
});
