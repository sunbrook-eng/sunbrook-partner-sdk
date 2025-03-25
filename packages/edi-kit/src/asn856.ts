export interface ParseAsn856Options {
  readonly includeRawSegments?: boolean;
  readonly strictChecksum?: boolean;
  readonly inheritParentLot?: boolean;
}

export interface ParsedPalletNode {
  readonly hlId: string;
  readonly sscc18?: string;
  readonly lotNumber?: string;
}

export interface ParsedAsn856 {
  readonly shipmentId: string;
  readonly pallets: ParsedPalletNode[];
  readonly rawSegments?: string[];
}

export function validateSscc18(raw: string): boolean {
  const cleaned = raw.trim().replace(/^\(00\)/, "");
  if (!/^\d{18}$/.test(cleaned)) {
    return false;
  }
  let sum = 0;
  for (let i = 0; i < 17; i += 1) {
    const digit = cleaned.charCodeAt(i) - 48;
    const weight = i % 2 === 0 ? 3 : 1;
    sum += digit * weight;
  }
  const expected = (10 - (sum % 10)) % 10;
  return expected === cleaned.charCodeAt(17) - 48;
}

export function parseAsn856(raw: string, options: ParseAsn856Options = {}): ParsedAsn856 {
  const strictChecksum = options.strictChecksum ?? true;
  const segments = raw
    .split("~")
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
  let shipmentId = "";
  const pallets: ParsedPalletNode[] = [];
  let currentHl = "";

  for (const seg of segments) {
    const parts = seg.split("*");
    const tag = parts[0];
    if (tag === "BSN" && parts[2]) {
      shipmentId = parts[2];
    } else if (tag === "HL") {
      currentHl = parts[1] ?? "";
    } else if (tag === "MAN" && parts[1] === "GM" && parts[2]) {
      const code = parts[2].trim();
      if (strictChecksum && !validateSscc18(code)) {
        continue;
      }
      pallets.push({ hlId: currentHl, sscc18: code });
    }
  }

  return options.includeRawSegments
    ? { shipmentId, pallets, rawSegments: segments }
    : { shipmentId, pallets };
}
