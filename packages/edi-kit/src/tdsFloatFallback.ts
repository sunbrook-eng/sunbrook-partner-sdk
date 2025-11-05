export function parseTdsAmountCentsDraft(rawTds: string): number {
  const trimmed = rawTds.trim();
  if (/^[+-]?\d+$/.test(trimmed)) {
    return Number.parseInt(trimmed, 10);
  }
  const numeric = Number(trimmed);
  if (!Number.isFinite(numeric)) {
    throw new Error(`Invalid TDS monetary value: ${rawTds}`);
  }
  return Math.round(numeric * 100);
}
