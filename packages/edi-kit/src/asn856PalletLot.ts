import { X12Segment, tokenizeX12Envelope } from "./x12Envelope.js";

export interface Gs1ParsedFields {
  gtin14?: string;
  lotNumber?: string;
  expirationDate?: string;
}

export interface Asn856PalletEntry {
  hlId: string;
  parentHlId: string | null;
  levelCode: string;
  markQualifier?: string;
  markValue?: string;
  lotNumber?: string;
  expirationDate?: string;
  gtin14?: string;
}

export interface Asn856PalletLotResult {
  shipmentId: string;
  shipDate: string;
  pallets: Asn856PalletEntry[];
}

function formatGs1Date(yymmdd: string): string | undefined {
  if (!/^\d{6}$/.test(yymmdd)) return undefined;
  const yy = Number(yymmdd.slice(0, 2));
  const mm = yymmdd.slice(2, 4);
  const dd = yymmdd.slice(4, 6);
  const yyyy = yy >= 80 ? 1900 + yy : 2000 + yy;
  return `${yyyy}-${mm}-${dd}`;
}

export function parseGs1LotString(raw: string): Gs1ParsedFields {
  const out: Gs1ParsedFields = {};
  const input = raw.trim();
  if (input.includes("(")) {
    const rx = /\((\d{2,4})\)([^(]+)/g;
    let match: RegExpExecArray | null;
    while ((match = rx.exec(input)) !== null) {
      const [, ai, val] = match;
      if (ai === "01" && /^\d{14}$/.test(val)) out.gtin14 = val;
      else if (ai === "10") out.lotNumber = val.trim();
      else if (ai === "17") out.expirationDate = formatGs1Date(val.trim());
    }
    return out;
  }
  let cursor = 0;
  while (cursor < input.length) {
    const ai2 = input.slice(cursor, cursor + 2);
    if (ai2 === "01" && cursor + 16 <= input.length) {
      out.gtin14 = input.slice(cursor + 2, cursor + 16);
      cursor += 16;
    } else if (ai2 === "17" && cursor + 8 <= input.length) {
      out.expirationDate = formatGs1Date(input.slice(cursor + 2, cursor + 8));
      cursor += 8;
    } else if (ai2 === "10") {
      const sepIdx = input.indexOf("\u001d", cursor + 2);
      const end = sepIdx === -1 ? input.length : sepIdx;
      out.lotNumber = input.slice(cursor + 2, end).trim();
      cursor = sepIdx === -1 ? input.length : sepIdx + 1;
    } else {
      break;
    }
  }
  return out;
}

export function extractPalletLotInfo(raw: string): Asn856PalletLotResult {
  const env = tokenizeX12Envelope(raw);
  let shipmentId = "";
  let shipDate = "";
  const pallets: Asn856PalletEntry[] = [];
  let current: Asn856PalletEntry | null = null;

  const flush = (seg?: X12Segment) => {
    if (current) pallets.push(current);
    current = seg
      ? {
          hlId: (seg.elements[0] ?? "").trim(),
          parentHlId: (seg.elements[1] ?? "").trim() || null,
          levelCode: (seg.elements[2] ?? "").trim(),
        }
      : null;
  };

  for (const seg of env.segments) {
    if (seg.tag === "BSN") {
      shipmentId = (seg.elements[1] ?? "").trim();
      shipDate = (seg.elements[2] ?? "").trim();
    } else if (seg.tag === "HL") {
      flush(seg);
    } else if (seg.tag === "MAN" && current) {
      current.markQualifier = (seg.elements[0] ?? "").trim();
      current.markValue = (seg.elements[1] ?? "").trim();
      const gs1 = parseGs1LotString(current.markValue);
      if (gs1.gtin14) current.gtin14 = gs1.gtin14;
      if (gs1.lotNumber) current.lotNumber = gs1.lotNumber;
      if (gs1.expirationDate) current.expirationDate = gs1.expirationDate;
    } else if (seg.tag === "REF" && current && (seg.elements[0] === "LT" || seg.elements[0] === "BX")) {
      if (!current.lotNumber) current.lotNumber = (seg.elements[1] ?? "").trim();
    } else if (seg.tag === "DTM" && current && seg.elements[0] === "036") {
      const rawDate = (seg.elements[1] ?? "").trim();
      if (!current.expirationDate && /^\d{8}$/.test(rawDate)) {
        current.expirationDate = `${rawDate.slice(0, 4)}-${rawDate.slice(4, 6)}-${rawDate.slice(6, 8)}`;
      }
    }
  }
  flush();
  return { shipmentId, shipDate, pallets };
}
