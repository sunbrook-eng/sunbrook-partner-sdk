import { X12EnvelopeError, tokenizeX12Envelope } from "./x12Envelope.js";

export interface Invoice810LineItem {
  readonly lineNumber: string;
  readonly quantityInvoiced: number;
  readonly unitOfMeasure: string;
  readonly unitPrice: string;
  readonly productIds: Readonly<Record<string, string>>;
  readonly descriptions: readonly string[];
}

export interface Invoice810TaxEntry {
  readonly taxTypeCode: string;
  readonly amount?: string;
  readonly percent?: string;
}

export interface Invoice810Document {
  readonly invoiceDate: string;
  readonly invoiceNumber: string;
  readonly purchaseOrderNumber?: string;
  readonly transactionTypeCode?: string;
  readonly netDueDate?: string;
  readonly totalAmountCents: number;
  readonly lineItems: readonly Invoice810LineItem[];
  readonly taxes: readonly Invoice810TaxEntry[];
}

export function parseInvoice810(raw: string): Invoice810Document {
  const env = tokenizeX12Envelope(raw);
  if (env.transactionSetId !== "810") {
    throw new X12EnvelopeError(`Expected transaction set 810, received ${env.transactionSetId}`, 2, "ST");
  }
  let invoiceDate = "";
  let invoiceNumber = "";
  let purchaseOrderNumber: string | undefined;
  let transactionTypeCode: string | undefined;
  let netDueDate: string | undefined;
  let totalAmountCents = 0;
  const lineItems: Invoice810LineItem[] = [];
  const taxes: Invoice810TaxEntry[] = [];
  let currentDesc: string[] | null = null;

  for (const seg of env.segments) {
    if (seg.tag === "BIG") {
      invoiceDate = (seg.elements[0] ?? "").trim();
      invoiceNumber = (seg.elements[1] ?? "").trim();
      purchaseOrderNumber = (seg.elements[3] ?? "").trim() || undefined;
      transactionTypeCode = (seg.elements[6] ?? "").trim() || undefined;
    } else if (seg.tag === "ITD") {
      netDueDate = (seg.elements[5] ?? "").trim() || undefined;
    } else if (seg.tag === "IT1") {
      const ids: Record<string, string> = {};
      for (let i = 5; i + 1 < seg.elements.length; i += 2) {
        const q = (seg.elements[i] ?? "").trim();
        const v = (seg.elements[i + 1] ?? "").trim();
        if (q && v) ids[q] = v;
      }
      currentDesc = [];
      lineItems.push({
        lineNumber: (seg.elements[0] ?? "").trim(),
        quantityInvoiced: Number((seg.elements[1] ?? "0").trim()),
        unitOfMeasure: (seg.elements[2] ?? "").trim(),
        unitPrice: (seg.elements[3] ?? "0").trim(),
        productIds: ids,
        descriptions: currentDesc,
      });
    } else if (seg.tag === "PID" && currentDesc && seg.elements[0] === "F") {
      const text = (seg.elements[4] ?? "").trim();
      if (text) currentDesc.push(text);
    } else if (seg.tag === "TXI") {
      taxes.push({
        taxTypeCode: (seg.elements[0] ?? "").trim(),
        amount: (seg.elements[1] ?? "").trim() || undefined,
        percent: (seg.elements[2] ?? "").trim() || undefined,
      });
    } else if (seg.tag === "TDS") {
      const rawTds = (seg.elements[0] ?? "").trim();
      totalAmountCents = /^\d+$/.test(rawTds) ? Number.parseInt(rawTds, 10) : Math.round(Number(rawTds) * 100);
    }
  }
  if (!invoiceNumber) {
    throw new X12EnvelopeError("X12 810 invoice is missing required BIG header segment", 3, "BIG");
  }
  return {
    invoiceDate,
    invoiceNumber,
    purchaseOrderNumber,
    transactionTypeCode,
    netDueDate,
    totalAmountCents,
    lineItems,
    taxes,
  };
}
