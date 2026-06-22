import { parseUnaHeader, scanEdifactSegments } from "./edifactScanner.js";

export interface EdifactInvoicLine {
  readonly lineNumber: string;
  readonly itemNumber?: string;
  readonly quantityInvoiced?: number;
  readonly lineAmountRaw?: string;
}

export interface EdifactInvoicDocument {
  readonly invoiceNumber: string;
  readonly invoiceDate?: string;
  readonly totalAmountRaw?: string;
  readonly lines: readonly EdifactInvoicLine[];
}

export function parseEdifactInvoicDraft(raw: string): EdifactInvoicDocument {
  const { syntax } = parseUnaHeader(raw);
  const segs = scanEdifactSegments(raw);
  let invoiceNumber = "";
  let invoiceDate: string | undefined;
  let totalAmountRaw: string | undefined;
  const lines: EdifactInvoicLine[] = [];
  let current: { lineNumber: string; itemNumber?: string; quantityInvoiced?: number; lineAmountRaw?: string } | null = null;

  const normNum = (s: string): string => (syntax.decimal === "," ? s.replace(",", ".") : s);
  const flush = () => {
    if (current) lines.push(current);
    current = null;
  };

  for (const seg of segs) {
    const tag = seg[0]?.[0] ?? "";
    if (tag === "BGM") {
      invoiceNumber = seg[2]?.[0] ?? "";
    } else if (tag === "DTM" && seg[1]?.[0] === "137" && !invoiceDate) {
      invoiceDate = seg[1]?.[1];
    } else if (tag === "LIN") {
      flush();
      current = { lineNumber: seg[1]?.[0] ?? "", itemNumber: seg[3]?.[0] };
    } else if (tag === "QTY" && current && seg[1]?.[0] === "47") {
      current.quantityInvoiced = Number(normNum(seg[1]?.[1] ?? "0"));
    } else if (tag === "MOA" && seg[1]?.[0] === "203" && current) {
      current.lineAmountRaw = normNum(seg[1]?.[1] ?? "0");
    } else if (tag === "MOA" && seg[1]?.[0] === "77") {
      totalAmountRaw = normNum(seg[1]?.[1] ?? "0");
    }
  }
  flush();
  return { invoiceNumber, invoiceDate, totalAmountRaw, lines };
}
