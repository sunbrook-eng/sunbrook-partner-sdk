import { createPrivateKey, type KeyObject } from "node:crypto";

export type PemKeyFormat = "pkcs8_plain" | "pkcs8_encrypted" | "pkcs1_plain" | "pkcs1_encrypted";

export class MtlsKeyDecryptError extends Error {
  readonly code: "MISSING_PASSPHRASE" | "INVALID_PASSPHRASE" | "UNSUPPORTED_KEY_FORMAT";

  constructor(
    code: "MISSING_PASSPHRASE" | "INVALID_PASSPHRASE" | "UNSUPPORTED_KEY_FORMAT",
    message: string,
  ) {
    super(message);
    this.name = "MtlsKeyDecryptError";
    this.code = code;
  }
}

export function detectPemKeyFormat(pem: Buffer): PemKeyFormat {
  const text = pem.toString("utf8").replace(/^\ufeff/, "");
  if (text.includes("-----BEGIN ENCRYPTED PRIVATE KEY-----")) return "pkcs8_encrypted";
  if (text.includes("-----BEGIN PRIVATE KEY-----")) return "pkcs8_plain";
  if (text.includes("-----BEGIN RSA PRIVATE KEY-----")) {
    return text.includes("Proc-Type: 4,ENCRYPTED") ? "pkcs1_encrypted" : "pkcs1_plain";
  }
  throw new MtlsKeyDecryptError(
    "UNSUPPORTED_KEY_FORMAT",
    "Unsupported client private key PEM format; expected PKCS#8 PRIVATE KEY or ENCRYPTED PRIVATE KEY",
  );
}

export function parseClientPrivateKey(pem: Buffer, passphrase?: string | Buffer): KeyObject {
  const format = detectPemKeyFormat(pem);
  if ((format === "pkcs8_encrypted" || format === "pkcs1_encrypted") && !passphrase) {
    throw new MtlsKeyDecryptError(
      "MISSING_PASSPHRASE",
      `Encrypted ${format} key requires a passphrase`,
    );
  }
  try {
    return createPrivateKey({ key: pem, format: "pem", ...(passphrase ? { passphrase } : {}) });
  } catch {
    throw new MtlsKeyDecryptError(
      "INVALID_PASSPHRASE",
      "Unable to decrypt client private key PEM; verify passphrase and PKCS#8 encoding",
    );
  }
}
