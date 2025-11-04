import { describe, expect, it } from "vitest";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { buildTlsConnectOptions, loadPemCredentials } from "../src/mtlsTransport.js";
import { makeMtlsHealthSuccess, makeMtlsHealthFailure } from "../src/publicTypes.js";

const CERT_PEM = "-----BEGIN CERTIFICATE-----\nMIIBIjmatrixcert01\n-----END CERTIFICATE-----\n";
const KEY_PEM = "-----BEGIN PRIVATE KEY-----\nMIIEvQmatrixkey01\n-----END PRIVATE KEY-----\n";

describe("partner-mtls client-certificate verification matrix", () => {
  it("loads client-certificate credentials from disk paths", async () => {
    const dir = mkdtempSync(join(tmpdir(), "mtls-matrix-"));
    const certPath = join(dir, "client.pem");
    const keyPath = join(dir, "client.key");
    try {
      writeFileSync(certPath, CERT_PEM, "utf8");
      writeFileSync(keyPath, KEY_PEM, "utf8");
      const creds = await loadPemCredentials({ certPath, keyPath });
      const tlsOpts = buildTlsConnectOptions(creds);
      expect(tlsOpts.minVersion).toBe("TLSv1.3");
      expect(Buffer.from(String(tlsOpts.cert)).toString("utf8")).toContain("matrixcert01");
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  it("constructs typed MtlsHealthResult payloads for client-certificate probes", () => {
    const ok = makeMtlsHealthSuccess(
      {
        protocol: "TLSv1.3",
        cipherName: "TLS_AES_256_GCM_SHA384",
        peerSubjectCn: "partner-edi",
        peerValidToIso: "2026-11-04T00:00:00Z",
      },
      14
    );
    const err = makeMtlsHealthFailure("ERR_TLS_CERT_ALTNAME_INVALID", "SAN mismatch", 9);
    expect(ok.ok).toBe(true);
    expect(err.ok).toBe(false);
  });
});
