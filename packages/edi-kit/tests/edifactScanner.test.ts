import { describe, expect, it } from "vitest";
import { scanEdifactSegments, unescapeEdifactValue } from "../src/edifactScanner.js";

describe("scanEdifactSegments escape state machine", () => {
  it("terminates segment after escaped literal question mark ??'", () => {
    const raw = "FTX+AAI+++KEEP CHILLED 2C??'NAD+DP+5412345000013::9'";
    const segs = scanEdifactSegments(raw);
    expect(segs).toHaveLength(2);
    expect(segs[0][4][0]).toBe("KEEP CHILLED 2C?");
    expect(segs[1][0][0]).toBe("NAD");
  });

  it("keeps literal apostrophe and plus sign inside FTX when escaped with ?", () => {
    const raw = "FTX+AAI+++DON?'T STACK ?+ KEEP DRY???'OK'";
    const segs = scanEdifactSegments(raw);
    expect(segs).toHaveLength(1);
    expect(segs[0][4][0]).toBe("DON'T STACK + KEEP DRY?'OK");
    expect(unescapeEdifactValue("A??B?+C")).toBe("A?B+C");
  });
});
