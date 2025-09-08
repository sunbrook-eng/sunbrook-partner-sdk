export type MtlsTlsVersion = "TLSv1.3";

export interface MtlsHandshakeSummary {
  readonly protocol: MtlsTlsVersion;
  readonly cipherName: string;
  readonly peerSubjectCn: string | null;
  readonly peerValidToIso: string;
}

export type MtlsHealthResult =
  | { readonly ok: true; readonly handshake: MtlsHandshakeSummary; readonly elapsedMs: number }
  | { readonly ok: false; readonly errorCode: string; readonly message: string; readonly elapsedMs: number };

export function makeMtlsHealthSuccess(
  handshake: MtlsHandshakeSummary,
  elapsedMs: number,
): MtlsHealthResult {
  return { ok: true, handshake, elapsedMs };
}

export function makeMtlsHealthFailure(
  errorCode: string,
  message: string,
  elapsedMs: number,
): MtlsHealthResult {
  return { ok: false, errorCode, message, elapsedMs };
}
