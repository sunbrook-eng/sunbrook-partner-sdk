import { describe, expect, it } from "vitest";
import { parseUnaHeader, scanEdifactSegments } from "../src/edifactScanner.js";

describe("EDIFACT custom UNA release character", () => {
  it("honors backslash release character across segments, elements, and components", () => {
    const raw = "UNA:+.\\ 'UNB+UNOA:2+BROKER+SUNBROOK+260303:0910+4412'FTX+AAI+++PALLET\\+WRAP\\:OK'UNZ+1+4412'";
    const segs = scanEdifactSegments(raw);
    expect(segs).toHaveLength(3);
    expect(segs[1][4][0]).toBe("PALLET+WRAP:OK");
  });

  it("disables release escaping when UNA[6] is a space character", () => {
    const { syntax } = parseUnaHeader("UNA:+.  'UNB+UNOA:2'");
    expect(syntax.release).toBe("");
    const segs = scanEdifactSegments("UNA:+.  'FTX+AAI+++WHO?'");
    expect(segs[0][4][0]).toBe("WHO?");
  });
});
