import { describe, expect, it } from "vitest";
import { classifyAsn856Node, isKnownHlLevelCode, isKnownManQualifier } from "../src/segmentTypings.js";

describe("X12 856 HL and MAN narrow typings", () => {
  it("recognizes standard HL level codes and MAN mark qualifiers", () => {
    expect(isKnownHlLevelCode("T")).toBe(true);
    expect(isKnownHlLevelCode("Z")).toBe(false);
    expect(isKnownManQualifier("GM")).toBe(true);
    expect(isKnownManQualifier("XX")).toBe(false);
  });

  it("classifies known and custom HL nodes into a discriminated union", () => {
    const tare = classifyAsn856Node({ hlId: "2", parentHlId: "1", levelCode: "T" });
    const custom = classifyAsn856Node({ hlId: "9", parentHlId: "1", levelCode: "B" });
    expect(tare.kind).toBe("tare");
    expect(custom.kind).toBe("other");
    if (custom.kind === "other") {
      expect(custom.rawLevelCode).toBe("B");
    }
  });
});
