import { isValidGtin14, parseInvoice810 } from "@sunbrook/edi-kit";

const SAMPLE_INVOICE_810 = [
  "ISA*00*          *00*          *ZZ*SUNBROOK       *ZZ*GROCER01       *251110*1400*^*00501*000001084*0*P*:~",
  "GS*IN*SUNBROOK*GROCER01*20251110*1400*1084*X*005010~",
  "ST*810*0001~",
  "BIG*20251110*INV-440219*20251107*PO-88310~",
  "IT1*1*12*CA*18.50**UK*10081234500112~",
  "TDS*22200~",
  "CTT*1~",
  "SE*6*0001~",
  "GE*1*1084~",
  "IEA*1*000001084~",
].join("\n");

export function formatInvoiceTotalUsd(rawEdi: string): { invoiceNumber: string; usd: string; validGtins: boolean } {
  const invoice = parseInvoice810(rawEdi);
  const absCents = Math.abs(invoice.tds.totalCents);
  const sign = invoice.tds.totalCents < 0 ? "-" : "";
  const dollars = Math.floor(absCents / 100);
  const cents = String(absCents % 100).padStart(2, "0");
  const validGtins = invoice.lines.every((line) => !line.gtin14 || isValidGtin14(line.gtin14));
  return {
    invoiceNumber: invoice.invoiceNumber,
    usd: `${sign}$${dollars}.${cents}`,
    validGtins,
  };
}
