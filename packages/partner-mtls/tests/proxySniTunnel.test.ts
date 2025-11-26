import { describe, expect, it } from "vitest";
import { resolveSniServername } from "../src/proxyConnect.js";

describe("partner-mtls CONNECT proxy SNI preservation (release/2.3)", () => {
  it("returns target gateway FQDN rather than proxy host for TLS SNI", () => {
    expect(resolveSniServername("mtls-b2b.sunbrook.example")).toBe("mtls-b2b.sunbrook.example");
    expect(resolveSniServername("  edi-mtls.partner.example  ")).toBe("edi-mtls.partner.example");
  });

  it("omits SNI servername for raw IPv4 and IPv6 literals per RFC 6066", () => {
    expect(resolveSniServername("127.0.0.1")).toBeUndefined();
    expect(resolveSniServername("::1")).toBeUndefined();
    expect(resolveSniServername("[::1]")).toBeUndefined();
  });
});
