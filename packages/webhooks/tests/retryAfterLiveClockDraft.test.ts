import { describe, expect, it } from "vitest";
import { parseRetryAfterMs } from "../src/retryAfterParser.js";

describe("draft Retry-After live clock", () => {
  it("parses future IMF-fixdate relative to current time", () => {
    const header = new Date(Date.now() + 10_000).toUTCString();
    const ms = parseRetryAfterMs(header);
    expect(ms).toBeGreaterThan(8_000);
    expect(ms).toBeLessThanOrEqual(11_000);
  });
});
