import { describe, expect, it } from "vitest";
import { loadPemCredentials } from "../src/mtlsTransport.js";

const BAD_KEY_SECRET = "PRIVATE_KEY_BODY_SHOULD_NOT_LEAK_991";
const VALID_CERT = "-----BEGIN CERTIFICATE-----\nMIIBIjvalid\n-----END CERTIFICATE-----\n";

describe("partner-mtls PEM credential error redaction", () => {
  it("omits raw PEM material when rejecting malformed private keys", async () => {
    const badKey = `NOT-A-PEM-HEADER\n${BAD_KEY_SECRET}`;
    let caughtMessage = "";
    try {
      await loadPemCredentials({ cert: VALID_CERT, key: badKey });
    } catch (err) {
      caughtMessage = err instanceof Error ? err.message : String(err);
    }
    expect(caughtMessage.length).toBeGreaterThan(0);
    expect(caughtMessage).not.toContain(BAD_KEY_SECRET);
  });

  it("omits raw certificate body when cert PEM header is malformed", async () => {
    const badCert = "RAW_CERT_BODY_8821_NO_HEADER";
    const validKey = "-----BEGIN PRIVATE KEY-----\nMIIEvQvalid\n-----END PRIVATE KEY-----\n";
    await expect(loadPemCredentials({ cert: badCert, key: validKey })).rejects.not.toThrow(badCert);
  });
});
