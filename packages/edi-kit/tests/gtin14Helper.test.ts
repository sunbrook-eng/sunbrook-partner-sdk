import { describe, expect, it } from "vitest";
import { computeGtin14CheckDigit, InvalidGtin14Error, isValidGtin14, parseGtin14 } from "../src/gtin14Helper.js";

describe("GTIN-14 Mod-10 helpers", () => {
  it("computes check digits and validates standard 14-digit GTINs", () => {
    expect(computeGtin14CheckDigit("0081234500012")).toBe("2");
    expect(isValidGtin14("00812345000122")).toBe(true);
    expect(isValidGtin14("(01)00812345000122")).toBe(true);
    expect(isValidGtin14("00812345000129")).toBe(false);
  });

  it("returns packaging indicator and item reference on parseGtin14", () => {
    const parsed = parseGtin14("(01)10812345000129");
    expect(parsed).toEqual({
      gtin14: "10812345000129",
      packagingIndicator: "1",
      itemReference: "081234500012",
      checkDigit: "9",
    });
  });

  it("throws InvalidGtin14Error when check digit mismatches", () => {
    expect(() => parseGtin14("10812345000120")).toThrow(InvalidGtin14Error);
  });
});
