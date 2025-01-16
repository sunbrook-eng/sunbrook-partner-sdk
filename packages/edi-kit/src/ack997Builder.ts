import { X12EnvelopeSummary } from "./x12Envelope.js";

export type AckStatusCode = "A" | "E" | "R";

export interface BuildAck997Options {
  controlNumber: string;
  statusCode: AckStatusCode;
  errorCodes?: string[];
}

export function buildFunctionalAck997(envelope: X12EnvelopeSummary, opts: BuildAck997Options): string {
  const e = envelope.delimiters.element;
  const s = envelope.delimiters.segment;
  const lines: string[] = [
    `ST${e}997${e}${opts.controlNumber}`,
    `AK1${e}SH${e}${envelope.functionalGroupControlNumber}`,
    `AK2${e}${envelope.transactionSetId}${e}${envelope.transactionControlNumber}`,
  ];
  const ak5Parts = ["AK5", opts.statusCode, ...(opts.errorCodes ?? []).slice(0, 5)];
  lines.push(ak5Parts.join(e));
  const accepted = opts.statusCode === "R" ? "0" : "1";
  lines.push(`AK9${e}${opts.statusCode}${e}1${e}1${e}${accepted}`);
  lines.push(`SE${e}${lines.length + 1}${e}${opts.controlNumber}`);
  return lines.map((ln) => `${ln}${s}`).join("");
}
