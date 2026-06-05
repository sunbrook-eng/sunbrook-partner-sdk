import { createHmac, timingSafeEqual } from "node:crypto";
import { describe, expect, it } from "vitest";
import { VirtualClock } from "./virtualClock.js";

const DEFAULT_TOLERANCE_SECONDS = 300;
const SECRET = "whsec_ci_clock_skew_test";

function buildSignedHeader(timestampSec: number, rawBody: Buffer): string {
  const digest = createHmac("sha256", SECRET)
    .update(`${timestampSec}.${rawBody.toString("utf8")}`)
    .digest("hex");
  return `t=${timestampSec},v1=${digest}`;
}

function verifyHeaderWithClock(
  header: string,
  rawBody: Buffer,
  clock: VirtualClock,
  toleranceSeconds = DEFAULT_TOLERANCE_SECONDS,
): { ok: boolean; reason?: string } {
  const parts = Object.fromEntries(header.split(",").map((kv) => kv.split("=")));
  const ts = Number(parts.t);
  if (!Number.isInteger(ts)) return { ok: false, reason: "invalid_timestamp" };
  const skew = Math.abs(clock.unixSeconds() - ts);
  if (skew > toleranceSeconds) return { ok: false, reason: "timestamp_out_of_tolerance" };
  const expected = Buffer.from(
    createHmac("sha256", SECRET).update(`${ts}.${rawBody.toString("utf8")}`).digest("hex"),
    "hex",
  );
  const actual = Buffer.from(parts.v1 ?? "", "hex");
  if (actual.length !== expected.length || !timingSafeEqual(actual, expected)) {
    return { ok: false, reason: "signature_mismatch" };
  }
  return { ok: true };
}

describe("webhooks timestamp-tolerance clock skew (frozen VirtualClock)", () => {
  const body = Buffer.from(JSON.stringify({ id: "evt_8821", type: "shipment.updated" }), "utf8");

  it("accepts exact -300s and +300s boundaries and rejects 301s skew", () => {
    const clock = new VirtualClock(1_780_675_200_950);
    const nowSec = clock.unixSeconds();

    expect(verifyHeaderWithClock(buildSignedHeader(nowSec - 300, body), body, clock)).toEqual({ ok: true });
    expect(verifyHeaderWithClock(buildSignedHeader(nowSec + 300, body), body, clock)).toEqual({ ok: true });
    expect(verifyHeaderWithClock(buildSignedHeader(nowSec - 301, body), body, clock)).toEqual({
      ok: false,
      reason: "timestamp_out_of_tolerance",
    });
    expect(verifyHeaderWithClock(buildSignedHeader(nowSec + 301, body), body, clock)).toEqual({
      ok: false,
      reason: "timestamp_out_of_tolerance",
    });
  });

  it("expires deterministically when VirtualClock advances across the second edge", () => {
    const clock = new VirtualClock(1_780_675_200_950);
    const header = buildSignedHeader(clock.unixSeconds() - 300, body);
    expect(verifyHeaderWithClock(header, body, clock).ok).toBe(true);
    clock.advance(100);
    expect(verifyHeaderWithClock(header, body, clock)).toEqual({
      ok: false,
      reason: "timestamp_out_of_tolerance",
    });
  });
});
