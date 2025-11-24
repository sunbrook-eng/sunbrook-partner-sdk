import { describe, expect, it } from "vitest";
import { InvalidGtin14Error, isValidGtin14, parseGtin14 } from "../src/gtin14Helper.js";

describe("parseGtin14 padShortCodes option", () => {
  it("left-pads valid 12-digit UPC-A and 13-digit EAN-13 codes when enabled", () => {
    const upca = parseGtin14("012345678905", { padShortCodes: true });
    expect(upca.gtin14).toBe("00012345678905");
    expect(upca.checkDigit).toBe("5");

    const ean13 = parseGtin14("4006381333931", { padShortCodes: true });
    expect(ean13.gtin14).toBe("04006381333931");
    expect(isValidGtin14("4006381333931", { padShortCodes: true })).toBe(true);
  });

  it("keeps strict 14-digit requirement by default and rejects truncated 11-digit scans", () => {
    expect(isValidGtin14("012345678905")).toBe(false);
    expect(() => parseGtin14("01234567890", { padShortCodes: true })).toThrow(InvalidGtin14Error);
  });
});
