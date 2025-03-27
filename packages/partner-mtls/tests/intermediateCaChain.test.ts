import { describe, expect, it } from "vitest";
import { buildTlsConnectOptions, loadPemCredentials } from "../src/mtlsTransport.js";

const LEAF_CERT = "-----BEGIN CERTIFICATE-----\nMIIBIjleafclientcert001\n-----END CERTIFICATE-----\n";
const INTERMEDIATE_CERT = "-----BEGIN CERTIFICATE-----\nMIIBIjintermediateca001\n-----END CERTIFICATE-----\n";
const CLIENT_KEY = "-----BEGIN PRIVATE KEY-----\nMIIEvQclientkey001\n-----END PRIVATE KEY-----\n";

function countPemBlocks(pem: Buffer, label: string): number {
  const text = pem.toString("utf8");
  const matches = text.match(new RegExp(`-----BEGIN ${label}-----`, "g"));
  return matches ? matches.length : 0;
}

describe("partner-mtls intermediate CA fullchain ordering", () => {
  it("preserves leaf and intermediate certificates in order", async () => {
    const fullchain = `${LEAF_CERT}${INTERMEDIATE_CERT}`;
    const creds = await loadPemCredentials({ cert: fullchain, key: CLIENT_KEY });
    const opts = buildTlsConnectOptions(creds);
    const certBuf = Buffer.isBuffer(opts.cert) ? opts.cert : Buffer.from(String(opts.cert));
    expect(countPemBlocks(certBuf, "CERTIFICATE")).toBe(2);
    expect(certBuf.toString("utf8").indexOf("leafclientcert001")).toBeLessThan(
      certBuf.toString("utf8").indexOf("intermediateca001")
    );
  });

  it("rejects empty cert chains before TLS connect", async () => {
    await expect(loadPemCredentials({ cert: "   ", key: CLIENT_KEY })).rejects.toThrow();
  });
});
