import { createPrivateKey } from "node:crypto";

export function verifyEncryptedPkcs8(pem: Buffer, passphrase?: string | Buffer): void {
  const text = pem.toString("utf8");
  if (text.includes("BEGIN ENCRYPTED PRIVATE KEY") && !passphrase) {
    throw new Error(`Missing passphrase for encrypted key starting with: ${text.slice(0, 80)}`);
  }
  try {
    createPrivateKey({ key: pem, format: "pem", passphrase });
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    throw new Error(`Failed to decrypt PKCS#8 key (passphraseLen=${passphrase?.length ?? 0}): ${msg}`);
  }
}
