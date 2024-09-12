import { describe, expect, it } from "vitest";
import { parseIsaHeader, splitRepeatedElement } from "../src/isaHeaderParser.js";

describe("ISA11 repetition separator", () => {
  it("extracts ^ on 00501 interchanges and returns null on 00401", () => {
    const v5010 =
      "ISA*00*          *00*          *12*5125550199     *ZZ*SUNBROOK       *240910*1100*^*00501*000019300*0*P*:~";
    const v4010 =
      "ISA*00*          *00*          *12*5125550199     *ZZ*SUNBROOK       *240910*1100*U*00401*000019301*0*P*:~";
    expect(parseIsaHeader(v5010).repetitionSeparator).toBe("^");
    expect(parseIsaHeader(v4010).repetitionSeparator).toBeNull();
  });

  it("splits repeated element values only when repetitionSeparator is active", () => {
    expect(splitRepeatedElement("A^B^C", "^")).toEqual(["A", "B", "C"]);
    expect(splitRepeatedElement("A^B^C", null)).toEqual(["A^B^C"]);
  });
});
