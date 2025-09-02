import { describe, expect, it } from "vitest";
import { parseRetryAfterMs } from "../src/retryAfterParser.js";
import { computeRetryDelayMs } from "../src/retryJitter.js";

describe("@sunbrook/webhooks proxy clock-skew retry edge cases", () => {
  it("stays accurate when worker host clock trails server Date by 5 minutes", () => {
    const serverDate = "Tue, 02 Sep 2025 14:10:00 GMT";
    const retryDate = "Tue, 02 Sep 2025 14:10:22 GMT";
    const laggedHostNowMs = Date.parse(serverDate) - 300_000;
    expect(parseRetryAfterMs(retryDate, { responseDateHeader: serverDate, nowMs: laggedHostNowMs })).toBe(22_000);
  });

  it("falls back cleanly to nowMs when responseDateHeader is malformed", () => {
    const nowMs = Date.parse("Tue, 02 Sep 2025 14:10:00 GMT");
    const retryDate = "Tue, 02 Sep 2025 14:10:15 GMT";
    expect(parseRetryAfterMs(retryDate, { responseDateHeader: "invalid", nowMs })).toBe(15_000);
  });

  it("handles extreme rng bounds 0 and 1 without NaN or overflow", () => {
    const low = computeRetryDelayMs({ attempt: 4, baseDelayMs: 500, maxDelayMs: 30_000, rng: () => 0 });
    const high = computeRetryDelayMs({ attempt: 12, baseDelayMs: 500, maxDelayMs: 30_000, rng: () => 1 });
    expect(low).toBeGreaterThanOrEqual(0);
    expect(high).toBeLessThanOrEqual(30_000);
  });
});
