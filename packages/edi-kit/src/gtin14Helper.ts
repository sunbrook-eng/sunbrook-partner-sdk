export interface ParsedGtin14 {
  readonly gtin14: string;
  readonly packagingIndicator: string;
  readonly itemReference: string;
  readonly checkDigit: string;
}

export interface ParseGtin14Options {
  readonly padShortCodes?: boolean;
}

export class InvalidGtin14Error extends Error {
  constructor(message: string, readonly rawValue: string) {
    super(message);
    this.name = "InvalidGtin14Error";
  }
}

const ALLOWED_SHORT_LENGTHS = new Set([8, 12, 13, 14]);

export function computeGtin14CheckDigit(prefix13: string): string {
  if (!/^\d{13}$/.test(prefix13)) {
    throw new InvalidGtin14Error("GTIN-14 check-digit calculation requires exactly 13 digits", prefix13);
  }
  let sum = 0;
  for (let i = 0; i < 13; i += 1) {
    const digit = prefix13.charCodeAt(i) - 48;
    const weight = i % 2 === 0 ? 3 : 1;
    sum += digit * weight;
  }
  return String((10 - (sum % 10)) % 10);
}

function prepareDigits(raw: string, opts?: ParseGtin14Options): string | null {
  const cleaned = raw.trim().replace(/^\(01\)/, "");
  if (!/^\d+$/.test(cleaned)) return null;
  if (cleaned.length === 14) return cleaned;
  if (opts?.padShortCodes && ALLOWED_SHORT_LENGTHS.has(cleaned.length)) {
    return cleaned.padStart(14, "0");
  }
  return null;
}

export function isValidGtin14(raw: string, opts?: ParseGtin14Options): boolean {
  const normalized = prepareDigits(raw, opts);
  if (!normalized) return false;
  return computeGtin14CheckDigit(normalized.slice(0, 13)) === normalized.charAt(13);
}

export function parseGtin14(raw: string, opts?: ParseGtin14Options): ParsedGtin14 {
  const normalized = prepareDigits(raw, opts);
  if (!normalized) {
    throw new InvalidGtin14Error(`Expected valid GTIN digits, received "${raw}"`, raw);
  }
  const expected = computeGtin14CheckDigit(normalized.slice(0, 13));
  const actual = normalized.charAt(13);
  if (expected !== actual) {
    throw new InvalidGtin14Error(
      `Invalid GTIN-14 check digit for "${normalized}": expected ${expected}, got ${actual}`,
      raw,
    );
  }
  return {
    gtin14: normalized,
    packagingIndicator: normalized.charAt(0),
    itemReference: normalized.slice(1, 13),
    checkDigit: actual,
  };
}
