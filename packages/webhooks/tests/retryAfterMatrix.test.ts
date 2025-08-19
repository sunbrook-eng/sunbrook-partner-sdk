import { describe, expect, it } from "vitest";
import { DEFAULT_MAX_RETRY_AFTER_MS, parseRetryAfterMs } from "../src/retryAfterParser.js";
import { parseRetryAfterHeader } from "../src/retryHeaders.js";

describe("@sunbrook/webhooks Retry-After header parser matrix", () => {
  const BASE_HTTP_DATE = "Tue, 19 Aug 2025 16:00:00 GMT";
  const BASE_MS = Date.parse(BASE_HTTP_DATE);

  it("keeps parseRetryAfterHeader in seconds and parseRetryAfterMs in milliseconds", () => {
    expect(parseRetryAfterHeader("25", BASE_MS)).toBe(25);
    expect(parseRetryAfterMs("25", { nowMs: BASE_MS })).toBe(25_000);
  });

  it("computes HTTP-date delta using proxy responseDateHeader to cancel local clock skew", () => {
    const retryDate = "Tue, 19 Aug 2025 16:00:18 GMT";
    const ms = parseRetryAfterMs(retryDate, {
      responseDateHeader: BASE_HTTP_DATE,
      nowMs: BASE_MS + 90_000,
    });
    expect(ms).toBe(18_000);
  });

  it("clamps past dates to 0 and caps extreme values at DEFAULT_MAX_RETRY_AFTER_MS", () => {
    expect(parseRetryAfterMs("Tue, 19 Aug 2025 15:59:00 GMT", { responseDateHeader: BASE_HTTP_DATE })).toBe(0);
    const capped = parseRetryAfterMs("999999", { nowMs: BASE_MS });
    expect(capped).toBe(DEFAULT_MAX_RETRY_AFTER_MS);
  });
});
