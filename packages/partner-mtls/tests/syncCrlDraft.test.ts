import { describe, expect, it } from "vitest";

function parseCrlSerialsDraft(lines: string[]): Set<string> {
  return new Set(lines.map((s) => s.trim().toUpperCase()).filter(Boolean));
}

describe("draft synchronous CRL revocation check", () => {
  it("flags revoked client-certificate serial numbers", () => {
    const revoked = parseCrlSerialsDraft(["0A:1B:2C:3D"]);
    expect(revoked.has("0A:1B:2C:3D")).toBe(true);
  });
});
