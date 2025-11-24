import { describe, expect, it } from "vitest";
import { sanitizeProxyUrlForLogs } from "../src/proxyConnect.js";

describe("partner-mtls corporate proxy URL log redaction", () => {
  it("strips proxy credentials while preserving scheme, host, and port", () => {
    const raw = "http://svc-egress:super-secret-pass-42@proxy.corp.example:8080";
    const safe = sanitizeProxyUrlForLogs(raw);
    expect(safe).not.toContain("super-secret-pass-42");
    expect(safe).toContain("proxy.corp.example");
    expect(safe).toContain("8080");
  });

  it("leaves credential-free proxy URLs readable for diagnostic logs", () => {
    const safe = sanitizeProxyUrlForLogs("http://egress-gw.internal:3128");
    expect(safe).toContain("egress-gw.internal:3128");
  });

  it("strips username-only credentials from HTTPS proxy URLs", () => {
    const safe = sanitizeProxyUrlForLogs("https://tokenuser@proxy-eu.corp.example:8443");
    expect(safe).not.toContain("tokenuser");
    expect(safe).toContain("proxy-eu.corp.example");
  });
});
