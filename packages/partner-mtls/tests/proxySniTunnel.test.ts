import { describe, expect, it } from "vitest";
import { resolveSniServername } from "../src/proxyConnect.js";

describe("partner-mtls CONNECT proxy SNI preservation", () => {
  it("returns target gateway FQDN rather than proxy host for TLS SNI", () => {
    expect(resolveSniServername("mtls-b2b.sunbrook.example")).toBe("mtls-b2b.sunbrook.example");
    expect(resolveSniServername("edi-mtls.partner.example")).toBe("edi-mtls.partner.example");
  });

  it("omits SNI servername for raw IPv4, IPv6, and bracketed IPv6 literals per RFC 6066", () => {
    expect(resolveSniServername("127.0.0.1")).toBeUndefined();
    expect(resolveSniServername("203.0.113.10")).toBeUndefined();
    expect(resolveSniServername("::1")).toBeUndefined();
    expect(resolveSniServername("[::1]")).toBeUndefined();
  });

  it("trims whitespace and omits blank target hostnames", () => {
    expect(resolveSniServername("  edi-mtls.partner.example  ")).toBe("edi-mtls.partner.example");
    expect(resolveSniServername("   ")).toBeUndefined();
  });
});
