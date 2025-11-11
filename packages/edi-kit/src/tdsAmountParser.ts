// Backported to release/2.3 for X12 810 credit-memo TDS01 minor-unit accuracy.
export class InvalidTdsAmountError extends Error {
  constructor(message: string, readonly rawValue: string) {
    super(message);
    this.name = "InvalidTdsAmountError";
  }
}

export function parseTdsImpliedCents(rawTds: string): number {
  const trimmed = rawTds.trim();
  if (!trimmed) {
    throw new InvalidTdsAmountError("TDS monetary amount cannot be empty", rawTds);
  }
  const intMatch = /^([+-])?(\d+)$/.exec(trimmed);
  if (intMatch) {
    const sign = intMatch[1] === "-" ? -1 : 1;
    const magnitude = BigInt(intMatch[2]);
    const signed = sign < 0 ? -magnitude : magnitude;
    if (signed > BigInt(Number.MAX_SAFE_INTEGER) || signed < BigInt(-Number.MAX_SAFE_INTEGER)) {
      throw new InvalidTdsAmountError(`TDS amount exceeds safe integer range: ${rawTds}`, rawTds);
    }
    return Number(signed);
  }
  const decMatch = /^([+-])?(\d*)\.(\d+)$/.exec(trimmed);
  if (!decMatch || (!decMatch[2] && !decMatch[3])) {
    throw new InvalidTdsAmountError(`Malformed TDS monetary amount: "${rawTds}"`, rawTds);
  }
  const sign = decMatch[1] === "-" ? -1n : 1n;
  const whole = BigInt(decMatch[2] || "0");
  const frac = decMatch[3];
  const padded = (frac + "00").slice(0, 2);
  let cents = whole * 100n + BigInt(padded);
  if (frac.length > 2 && frac.charCodeAt(2) >= 53) {
    cents += 1n;
  }
  const signed = sign * cents;
  if (signed > BigInt(Number.MAX_SAFE_INTEGER) || signed < BigInt(-Number.MAX_SAFE_INTEGER)) {
    throw new InvalidTdsAmountError(`TDS amount exceeds safe integer range: ${rawTds}`, rawTds);
  }
  return Number(signed);
}
