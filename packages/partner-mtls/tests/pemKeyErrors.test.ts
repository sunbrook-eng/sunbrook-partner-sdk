import { describe, expect, it } from "vitest";
import { generateKeyPairSync } from "node:crypto";
import { MtlsKeyDecryptError, parseClientPrivateKey } from "../src/pkcs8PemLoader.js";

describe("partner-mtls PKCS#8 key decryption error redaction", () => {
  const realPass = "correct-pass-771";
  const wrongPass = "WRONG_SECRET_PASS_9981";
  const { privateKey } = generateKeyPairSync("ec", {
    namedCurve: "P-256",
    privateKeyEncoding: {
      type: "pkcs8",
      format: "pem",
      cipher: "aes-256-cbc",
      passphrase: realPass,
    },
  });

  it("throws MtlsKeyDecryptError without leaking wrong passphrase", () => {
    let caught: unknown;
    try {
      parseClientPrivateKey(Buffer.from(privateKey, "utf8"), wrongPass);
    } catch (err) {
      caught = err;
    }
    expect(caught).toBeInstanceOf(MtlsKeyDecryptError);
    const msg = (caught as Error).message;
    expect(msg).not.toContain(wrongPass);
    expect(msg).not.toContain("BEGIN ENCRYPTED PRIVATE KEY");
  });
});
