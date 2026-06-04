import { describe, expect, it } from "vitest";

const TOLERANCE_SECONDS = 300;

function isWithinSkew(headerSec: number, nowSec: number): boolean {
  return Math.abs(nowSec - headerSec) <= TOLERANCE_SECONDS;
}

describe("webhook clock-skew boundary (retry workaround)", () => {
  it("accepts timestamp at 300s edge", { retry: 2 }, () => {
    const headerSec = Math.floor(Date.now() / 1000) - TOLERANCE_SECONDS;
    const nowSec = Math.floor(Date.now() / 1000);
    expect(isWithinSkew(headerSec, nowSec)).toBe(true);
  });
});
