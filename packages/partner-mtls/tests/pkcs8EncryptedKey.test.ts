import { describe, expect, it } from "vitest";
import { generateKeyPairSync } from "node:crypto";
import { detectPemKeyFormat, parseClientPrivateKey } from "../src/pkcs8PemLoader.js";

describe("partner-mtls encrypted PKCS#8 private keys (release/2.3)", () => {
  const passphrase = "ephemeral-test-pass-23";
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

  it("detects pkcs8_encrypted PEM format and decrypts key", () => {
    expect(detectPemKeyFormat(encryptedPem)).toBe("pkcs8_encrypted");
    const keyObj = parseClientPrivateKey(encryptedPem, Buffer.from(passphrase, "utf8"));
    expect(keyObj.type).toBe("private");
  });
});
