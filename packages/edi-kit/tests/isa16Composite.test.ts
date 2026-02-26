import { describe, expect, it } from "vitest";
import { extractMeaCompositeUnits, parseCompositeUnitC001 } from "../src/isa16Composite.js";

describe("ISA16 sub-element separator parsing in X12 856", () => {
  it("parses MEA04 C001 composites when ISA16 is > instead of colon", () => {
    const raw =
      "ISA*00*          *00*          *ZZ*SUNBROOK       *ZZ*HEARTLAND      *260219*0900*^*00501*000031002*0*P*>~" +
      "GS*SH*SUNBROOK*HEARTLAND*20260219*0900*31002*X*005010~" +
      "ST*856*0001~" +
      "MSG*HOLD >32F UNTIL 14:30~" +
      "MEA*PD*G*1120*LB>1~" +
      "SE*4*0001~GE*1*31002~IEA*1*000031002~";
    const units = extractMeaCompositeUnits(raw);
    expect(units).toEqual([{ unitCode: "LB", exponent: 1, multiplier: undefined }]);
  });

  it("supports backslash and colon ISA16 separators cleanly", () => {
    expect(parseCompositeUnitC001("KG\\2", "\\")).toEqual({ unitCode: "KG", exponent: 2, multiplier: undefined });
    expect(parseCompositeUnitC001("CA:1:12", ":")).toEqual({ unitCode: "CA", exponent: 1, multiplier: 12 });
  });
});
