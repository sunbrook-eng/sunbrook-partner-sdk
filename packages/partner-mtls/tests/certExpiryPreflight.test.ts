import { describe, expect, it } from "vitest";

export function evaluateCertExpiryWindow(input: {
  readonly validFromIso: string;
  readonly validToIso: string;
  readonly nowIso: string;
  readonly warnDays?: number;
}): { readonly status: "not_yet_valid" | "expired" | "warn" | "ok"; readonly remainingDays: number } {
  const nowMs = Date.parse(input.nowIso);
  const fromMs = Date.parse(input.validFromIso);
  const toMs = Date.parse(input.validToIso);
  const remainingDays = (toMs - nowMs) / 86_400_000;
  if (nowMs < fromMs) {
    return { status: "not_yet_valid", remainingDays };
  }
  if (nowMs >= toMs) {
    return { status: "expired", remainingDays };
  }
  const warnDays = input.warnDays ?? 14;
  return { status: remainingDays < warnDays ? "warn" : "ok", remainingDays };
}

describe("partner-mtls leaf certificate expiry pre-flight check", () => {
  it("flags certificates inside the 14-day pre-renewal warning window", () => {
    const res = evaluateCertExpiryWindow({
      validFromIso: "2026-01-01T00:00:00Z",
      validToIso: "2026-07-08T00:00:00Z",
      nowIso: "2026-06-29T00:00:00Z",
    });
    expect(res.status).toBe("warn");
    expect(res.remainingDays).toBe(9);
  });

  it("returns not_yet_valid when staged leaf cert validFrom is in the future", () => {
    const res = evaluateCertExpiryWindow({
      validFromIso: "2026-07-01T00:00:00Z",
      validToIso: "2027-07-01T00:00:00Z",
      nowIso: "2026-06-29T00:00:00Z",
    });
    expect(res.status).toBe("not_yet_valid");
  });
});
