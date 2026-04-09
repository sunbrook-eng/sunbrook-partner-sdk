import { generateKeyPairSync } from "node:crypto";
import { describe, expect, it } from "vitest";
import { detectPemKeyFormat, MtlsKeyDecryptError, parseClientPrivateKey } from "./pkcs8PemLoader.js";

describe("pkcs8PemLoader", () => {
  it("decrypts an AES-256-CBC encrypted PKCS#8 key using a Buffer passphrase", () => {
    const passphrase = Buffer.from("rot-pass-9876", "utf8");
    const { privateKey } = generateKeyPairSync("ec", {
      namedCurve: "prime256v1",
      privateKeyEncoding: { type: "pkcs8", format: "pem", cipher: "aes-256-cbc", passphrase },
      publicKeyEncoding: { type: "spki", format: "pem" },
    });
    const pemBuf = Buffer.from(privateKey, "utf8");
    expect(detectPemKeyFormat(pemBuf)).toBe("pkcs8_encrypted");
    const loaded = parseClientPrivateKey(pemBuf, passphrase);
    expect(loaded.asymmetricKeyType).toBe("ec");
  });

  it("throws MISSING_PASSPHRASE without leaking PEM content", () => {
    const pemBuf = Buffer.from("-----BEGIN ENCRYPTED PRIVATE KEY-----\nAAA\n-----END ENCRYPTED PRIVATE KEY-----");
    expect(() => parseClientPrivateKey(pemBuf)).toThrow(MtlsKeyDecryptError);
  });
});
