import { describe, expect, it } from "vitest";

export function matchesDnsSan(hostname: string, sanPattern: string): boolean {
  const host = hostname.trim().toLowerCase();
  const pat = sanPattern.trim().toLowerCase();
  if (!pat.startsWith("*.")) {
    return host === pat;
  }
  const suffix = pat.slice(1);
  if (!host.endsWith(suffix)) {
    return false;
  }
  const prefix = host.slice(0, host.length - suffix.length);
  return prefix.length > 0 && !prefix.includes(".");
}

describe("partner-mtls DNS SAN hostname matching", () => {
  it("accepts exact DNS SAN and single-label wildcard matches", () => {
    expect(matchesDnsSan("edi-gw.partner.example", "edi-gw.partner.example")).toBe(true);
    expect(matchesDnsSan("west.partner.example", "*.partner.example")).toBe(true);
  });

  it("rejects multi-label subdomain mismatches against single wildcard SAN", () => {
    expect(matchesDnsSan("a.b.partner.example", "*.partner.example")).toBe(false);
    expect(matchesDnsSan("partner.example", "*.partner.example")).toBe(false);
  });
});
