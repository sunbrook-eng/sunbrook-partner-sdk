import type { ConnectionOptions } from "node:tls";

export interface LegacyTlsOverride {
  readonly allowLegacyTls12?: boolean;
  readonly ciphers?: string;
}

const DEFAULT_TLS12_CIPHERS = [
  "ECDHE-ECDSA-AES256-GCM-SHA384",
  "ECDHE-RSA-AES256-GCM-SHA384",
  "ECDHE-ECDSA-AES128-GCM-SHA256",
  "ECDHE-RSA-AES128-GCM-SHA256",
].join(":");

export function applyTlsVersionFloor(
  base: ConnectionOptions,
  override?: LegacyTlsOverride,
): ConnectionOptions {
  if (!override?.allowLegacyTls12) {
    return { ...base, minVersion: "TLSv1.3" };
  }
  return {
    ...base,
    minVersion: "TLSv1.2",
    ciphers: override.ciphers ?? DEFAULT_TLS12_CIPHERS,
  };
}
