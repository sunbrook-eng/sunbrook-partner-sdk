import { describe, expect, it } from "vitest";
import { rootCertificates } from "node:tls";
import { buildTlsConnectOptions, loadPemCredentials } from "../src/mtlsTransport.js";

const CLIENT_CERT = "-----BEGIN CERTIFICATE-----\nMIIBIjclient002\n-----END CERTIFICATE-----\n";
const CLIENT_KEY = "-----BEGIN PRIVATE KEY-----\nMIIEvQkey002\n-----END PRIVATE KEY-----\n";
const PARTNER_ROOT_CA = "-----BEGIN CERTIFICATE-----\nMIIBIjpartnerroot002\n-----END CERTIFICATE-----\n";

export function combineWithSystemRoots(customCaPem: string): string[] {
  return [...rootCertificates, customCaPem];
}

describe("partner-mtls custom CA bundle handling", () => {
  it("loads custom partner root CA alongside client-certificate credentials", async () => {
    const creds = await loadPemCredentials({
      cert: CLIENT_CERT,
      key: CLIENT_KEY,
      ca: PARTNER_ROOT_CA,
    });
    const opts = buildTlsConnectOptions(creds);
    expect(opts.ca).toBeDefined();
    expect(opts.minVersion).toBe("TLSv1.3");
  });

  it("keeps Node default root CAs when appending custom partner CA", () => {
    const merged = combineWithSystemRoots(PARTNER_ROOT_CA);
    expect(merged.length).toBe(rootCertificates.length + 1);
    expect(merged[merged.length - 1]).toContain("partnerroot002");
  });
});
