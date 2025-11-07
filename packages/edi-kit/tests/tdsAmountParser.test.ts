import { describe, expect, it } from "vitest";
import { InvalidTdsAmountError, parseTdsImpliedCents } from "../src/tdsAmountParser.js";

describe("parseTdsImpliedCents", () => {
  it("parses signed and unsigned X12 N2 implied-cent totals accurately", () => {
    expect(parseTdsImpliedCents("38480")).toBe(38480);
    expect(parseTdsImpliedCents("-3700")).toBe(-3700);
    expect(parseTdsImpliedCents("+14250")).toBe(14250);
    expect(parseTdsImpliedCents("0")).toBe(0);
  });

  it("avoids float drift on explicit decimals including negative half-cent ties", () => {
    expect(parseTdsImpliedCents("-1.005")).toBe(-101);
    expect(parseTdsImpliedCents("19.995")).toBe(2000);
    expect(parseTdsImpliedCents("1245.5")).toBe(124550);
  });

  it("rejects malformed or empty TDS amounts", () => {
    expect(() => parseTdsImpliedCents("")).toThrow(InvalidTdsAmountError);
    expect(() => parseTdsImpliedCents("12.34.56")).toThrow(InvalidTdsAmountError);
  });
});
