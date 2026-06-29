import { X509Certificate } from "node:crypto";

export interface ClientCertMetadata {
  readonly subject: string;
  readonly issuer: string;
  readonly serialNumber: string;
  readonly fingerprint256: string;
  readonly validFromIso: string;
  readonly validToIso: string;
  readonly daysRemaining: number;
  readonly isExpiringSoon: boolean;
}

export function extractLeafPemBlock(bundle: Buffer): Buffer {
  const text = bundle.toString("utf8").replace(/^\ufeff/, "");
  const match = text.match(/-----BEGIN CERTIFICATE-----[\s\S]*?-----END CERTIFICATE-----/);
  if (!match) {
    throw new Error("No PEM certificate block found");
  }
  return Buffer.from(match[0], "utf8");
}

export function inspectClientCertMetadata(
  certPem: Buffer,
  warnDays = 14,
  now = new Date(),
): ClientCertMetadata {
  const leaf = new X509Certificate(extractLeafPemBlock(certPem));
  const validFrom = new Date(leaf.validFrom);
  const validTo = new Date(leaf.validTo);
  const daysRemaining = Math.floor((validTo.getTime() - now.getTime()) / 86_400_000);
  return {
    subject: leaf.subject,
    issuer: leaf.issuer,
    serialNumber: leaf.serialNumber,
    fingerprint256: leaf.fingerprint256,
    validFromIso: validFrom.toISOString(),
    validToIso: validTo.toISOString(),
    daysRemaining,
    isExpiringSoon: daysRemaining <= warnDays,
  };
}
