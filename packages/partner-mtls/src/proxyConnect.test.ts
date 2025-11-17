import { describe, expect, it } from "vitest";
import { resolveSniServername, sanitizeProxyUrlForLogs } from "./proxyConnect.js";

describe("proxyConnect helpers", () => {
  it("returns DNS target hostname as SNI and omits IPv4/IPv6 literals", () => {
    expect(resolveSniServername("mtls-gateway.sunbrook.example")).toBe("mtls-gateway.sunbrook.example");
    expect(resolveSniServername("10.42.8.15")).toBeUndefined();
    expect(resolveSniServername("[2001:db8::1]")).toBeUndefined();
  });

  it("redacts userinfo credentials from proxy URLs before logging", () => {
    const safe = sanitizeProxyUrlForLogs("http://svc-egress:topsecret@proxy.corp.internal:3128");
    expect(safe).not.toContain("topsecret");
    expect(safe).toContain("proxy.corp.internal:3128");
  });
});
