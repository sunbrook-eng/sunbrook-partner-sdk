export interface ParsedGtin14 {
  readonly gtin14: string;
  readonly packagingIndicator: string;
  readonly itemReference: string;
  readonly checkDigit: string;
}

export class InvalidGtin14Error extends Error {
  constructor(message: string, readonly rawValue: string) {
    super(message);
    this.name = "InvalidGtin14Error";
  }
}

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

export function isValidGtin14(raw: string): boolean {
  const cleaned = raw.trim().replace(/^\(01\)/, "");
  if (!/^\d{14}$/.test(cleaned)) {
    return false;
  }
  return computeGtin14CheckDigit(cleaned.slice(0, 13)) === cleaned.charAt(13);
}

export function parseGtin14(raw: string): ParsedGtin14 {
  const cleaned = raw.trim().replace(/^\(01\)/, "");
  if (!/^\d{14}$/.test(cleaned)) {
    throw new InvalidGtin14Error(`Expected 14-digit GTIN, received "${raw}"`, raw);
  }
  const expected = computeGtin14CheckDigit(cleaned.slice(0, 13));
  const actual = cleaned.charAt(13);
  if (expected !== actual) {
    throw new InvalidGtin14Error(
      `Invalid GTIN-14 check digit for "${cleaned}": expected ${expected}, got ${actual}`,
      raw,
    );
  }
  return {
    gtin14: cleaned,
    packagingIndicator: cleaned.charAt(0),
    itemReference: cleaned.slice(1, 13),
    checkDigit: actual,
  };
}
