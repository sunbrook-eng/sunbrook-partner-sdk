import { readFile } from "node:fs/promises";
import type { ConnectionOptions } from "node:tls";
import { Agent } from "undici";

export interface MtlsCredentialInput {
  readonly cert?: string | Buffer;
  readonly key?: string | Buffer;
  readonly ca?: string | Buffer;
  readonly certPath?: string;
  readonly keyPath?: string;
  readonly caPath?: string;
  readonly passphrase?: string;
  readonly keepAliveTimeoutMs?: number;
}

export interface LoadedMtlsCredentials {
  readonly cert: Buffer;
  readonly key: Buffer;
  readonly ca?: Buffer;
  readonly passphrase?: string;
}

function toBuffer(value: string | Buffer): Buffer {
  return Buffer.isBuffer(value) ? value : Buffer.from(value, "utf8");
}

function assertPemMarker(buf: Buffer, label: string, expectedHeader: string): void {
  const text = buf.toString("utf8");
  if (!text.includes(expectedHeader)) {
    throw new Error(`Invalid ${label} PEM: missing ${expectedHeader} header`);
  }
}

export async function loadPemCredentials(input: MtlsCredentialInput): Promise<LoadedMtlsCredentials> {
  const certRaw = input.cert ?? (input.certPath ? await readFile(input.certPath) : undefined);
  const keyRaw = input.key ?? (input.keyPath ? await readFile(input.keyPath) : undefined);
  if (!certRaw || !keyRaw) {
    throw new Error("Both client certificate and private key are required for mTLS");
  }
  const cert = toBuffer(certRaw);
  const key = toBuffer(keyRaw);
  assertPemMarker(cert, "certificate", "-----BEGIN CERTIFICATE-----");
  if (!key.toString("utf8").includes("PRIVATE KEY-----")) {
    throw new Error("Invalid private key PEM: missing PRIVATE KEY header");
  }
  const caRaw = input.ca ?? (input.caPath ? await readFile(input.caPath) : undefined);
  const ca = caRaw ? toBuffer(caRaw) : undefined;
  return { cert, key, ca, passphrase: input.passphrase };
}

export function buildTlsConnectOptions(creds: LoadedMtlsCredentials): ConnectionOptions {
  return {
    cert: creds.cert,
    key: creds.key,
    ca: creds.ca,
    passphrase: creds.passphrase,
    minVersion: "TLSv1.3",
    rejectUnauthorized: true,
  };
}

export async function createMtlsAgent(input: MtlsCredentialInput): Promise<Agent> {
  const creds = await loadPemCredentials(input);
  return new Agent({
    keepAliveTimeout: input.keepAliveTimeoutMs ?? 30_000,
    connect: buildTlsConnectOptions(creds),
  });
}
