import { describe, expect, it } from "vitest";
import { parseIsaHeader } from "../src/isaHeaderParser.js";

describe("parseIsaHeader", () => {
  it("trims leading blank lines before reading fixed ISA offsets", () => {
    const header =
      "\r\n\nISA*00*          *00*          *12*5125550199     *ZZ*SUNBROOK       *240821*0915*^*00501*000019204*0*P*:~GS*PO~";
    const parsed = parseIsaHeader(header);
    expect(parsed.controlNumber).toBe("000019204");
    expect(parsed.versionNumber).toBe("00501");
    expect(parsed.delimiters).toEqual({ element: "*", subElement: ":", segment: "~" });
  });

  it("tolerates a trailing element delimiter immediately before segment terminator", () => {
    const header =
      "ISA*00*          *00*          *ZZ*HEARTLAND      *ZZ*SUNBROOK       *240821*0915*U*00401*000019205*0*P*:*~GS*PO~";
    const parsed = parseIsaHeader(header);
    expect(parsed.controlNumber).toBe("000019205");
    expect(parsed.delimiters.segment).toBe("~");
    expect(parsed.delimiters.subElement).toBe(":");
    expect(parsed.bodyStartOffset).toBe(107);
  });
});
