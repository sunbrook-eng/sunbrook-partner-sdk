import { describe, expect, it } from "vitest";
import { SunbrookValidationError, formatValidationPath } from "../src/errors.js";

describe("SunbrookValidationError formatting", () => {
  it("formats nested array and object paths cleanly", () => {
    expect(formatValidationPath(["items", 14, "sku"])).toBe("items[14].sku");
    expect(formatValidationPath([0, "id"])).toBe("[0].id");
    expect(formatValidationPath([])).toBe("<root>");
  });

  it("caps summary message at 500 chars and includes structured fieldIssues in toJSON", () => {
    const manyIssues = Array.from({ length: 12 }, (_, idx) => ({
      path: ["items", idx, "lotCode"],
      message: "Expected string, received number in partner order line item payload",
      code: "invalid_type",
    }));
    const err = SunbrookValidationError.fromZodIssues(manyIssues, { requestId: "req_44" });
    expect(err.fieldIssues[3]?.path).toBe("items[3].lotCode");
    expect(err.message.length).toBeLessThanOrEqual(500);
    expect(err.message).toContain("(+7 more)");
    expect(err.toJSON().fieldIssues).toHaveLength(12);
  });

  it("unwraps invalid_union to the deepest failing branch", () => {
    const err = SunbrookValidationError.fromZodIssues([
      {
        path: ["event"],
        code: "invalid_union",
        message: "Invalid input",
        unionErrors: [
          { issues: [{ path: ["event", "kind"], code: "invalid_literal", message: "Expected 'order'" }] },
          { issues: [{ path: ["event", "payload", "lines", 2, "qty"], code: "too_small", message: "Must be >= 1" }] },
        ],
      },
    ]);
    expect(err.fieldIssues).toEqual([
      { path: "event.payload.lines[2].qty", code: "too_small", message: "Must be >= 1" },
    ]);
  });
});
