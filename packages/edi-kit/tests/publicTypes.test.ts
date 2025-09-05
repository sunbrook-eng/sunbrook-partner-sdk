import { describe, expect, it } from "vitest";
import {
  type EdiParsedDate,
  makeDateOnly,
  makeParseResult,
  makeUtcInstant,
} from "../src/publicTypes.js";

describe("edi-kit isolatedDeclarations public types", () => {
  it("builds stable discriminated date unions", () => {
    const d1: EdiParsedDate = makeDateOnly("2025-09-05");
    const d2: EdiParsedDate = makeUtcInstant("2025-09-05T18:00:00.000Z", "UT");
    expect(d1.kind).toBe("date_only");
    expect(d2.kind).toBe("utc_instant");
  });

  it("wraps parsed documents with readonly warning lists", () => {
    const res = makeParseResult("856", { shipmentId: "SHP-10" }, [
      { code: "PO4_EMPTY_WEIGHT", message: "PO407 present without PO406", segmentIndex: 14, segmentTag: "PO4" },
    ]);
    expect(res.transactionSet).toBe("856");
    expect(res.warnings).toHaveLength(1);
  });
});
