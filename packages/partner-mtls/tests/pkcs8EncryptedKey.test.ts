import { describe, expect, it } from "vitest";
import { generateKeyPairSync } from "node:crypto";
import { detectPemKeyFormat, parseClientPrivateKey } from "../src/pkcs8PemLoader.js";

describe("partner-mtls encrypted PKCS#8 private keys", () => {
  const passphrase = "ephemeral-test-pass-2026";
  const { privateKey } = generateKeyPairSync("ec", {
    namedCurve: "P-256",
    privateKeyEncoding: {
      type: "pkcs8",
      format: "pem",
      cipher: "aes-256-cbc",
      passphrase,
    },
  });
  const encryptedPem = Buffer.from(privateKey, "utf8");

  it("detects pkcs8_encrypted PEM format accurately", () => {
    expect(detectPemKeyFormat(encryptedPem)).toBe("pkcs8_encrypted");
  });

  it("decrypts PKCS#8 private key using Buffer passphrase", () => {
    const keyObj = parseClientPrivateKey(encryptedPem, Buffer.from(passphrase, "utf8"));
    expect(keyObj.type).toBe("private");
    expect(keyObj.asymmetricKeyType).toBe("ec");
  });
});
