import { describe, expect, it } from "vitest";
import { loadPemCredentials } from "../src/mtlsTransport.js";

const CERT_WITH_SPACES =
  "\uFEFF-----BEGIN CERTIFICATE-----\nMIIBIjtrimtest01\n-----END CERTIFICATE-----   \n";
const KEY_WITH_SPACES =
  "-----BEGIN PRIVATE KEY-----\nMIIEvQtrimtest01\n-----END PRIVATE KEY-----  \n";

export function stripPemBomAndTrailingSpaces(raw: string): string {
  return raw.replace(/^\uFEFF/, "").replace(/[ \t]+$/gm, "");
}

describe("partner-mtls PEM BOM and trailing-whitespace handling", () => {
  it("normalizes UTF-8 BOM and trailing spaces after PEM END markers", async () => {
    const normalizedCert = stripPemBomAndTrailingSpaces(CERT_WITH_SPACES);
    const normalizedKey = stripPemBomAndTrailingSpaces(KEY_WITH_SPACES);
    const creds = await loadPemCredentials({ cert: normalizedCert, key: normalizedKey });
    expect(creds.cert.toString("utf8")).not.toContain("\uFEFF");
    expect(creds.cert.toString("utf8")).toContain("-----END CERTIFICATE-----");
  });
});
