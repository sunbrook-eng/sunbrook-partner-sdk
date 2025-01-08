import { describe, expect, it } from "vitest";
import { buildTlsConnectOptions, loadPemCredentials } from "./mtlsTransport.js";

const SAMPLE_CERT = "-----BEGIN CERTIFICATE-----\nMIIBtest\n-----END CERTIFICATE-----\n";
const SAMPLE_KEY = "-----BEGIN PRIVATE KEY-----\nMIIEvtest\n-----END PRIVATE KEY-----\n";

describe("loadPemCredentials", () => {
  it("loads inline cert and key buffers with TLSv1.3 defaults", async () => {
    const creds = await loadPemCredentials({ cert: SAMPLE_CERT, key: SAMPLE_KEY });
    const tlsOpts = buildTlsConnectOptions(creds);
    expect(tlsOpts.minVersion).toBe("TLSv1.3");
    expect(tlsOpts.rejectUnauthorized).toBe(true);
    expect(Buffer.isBuffer(tlsOpts.cert)).toBe(true);
  });

  it("rejects malformed cert without echoing raw payload", async () => {
    await expect(
      loadPemCredentials({ cert: "NOT_A_CERT_SECRET_VALUE", key: SAMPLE_KEY }),
    ).rejects.toThrow("Invalid certificate PEM");
  });
});
