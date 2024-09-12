import { X12Delimiters, X12EnvelopeError } from "./x12Envelope.js";

export interface ParsedIsaHeader {
  senderQualifier: string;
  senderId: string;
  receiverQualifier: string;
  receiverId: string;
  interchangeDate: string;
  interchangeTime: string;
  repetitionSeparator: string | null;
  versionNumber: string;
  controlNumber: string;
  usageIndicator: string;
  delimiters: X12Delimiters;
  bodyStartOffset: number;
}

export function parseIsaHeader(rawInput: string): ParsedIsaHeader {
  const trimmed = rawInput.replace(/^[\r\n]+/, "");
  if (!trimmed.startsWith("ISA") || trimmed.length < 106) {
    throw new X12EnvelopeError("X12 input must begin with a 106-character ISA header", 0, "ISA");
  }
  const element = trimmed.charAt(3);
  let subElement = trimmed.charAt(104);
  let segment = trimmed.charAt(105);
  let bodyStartOffset = 106;

  if (segment === element && trimmed.length >= 107) {
    segment = trimmed.charAt(106);
    bodyStartOffset = 107;
  }
  if (!segment || segment === element || subElement === element) {
    throw new X12EnvelopeError("Could not determine distinct ISA delimiters", 0, "ISA");
  }

  const fields = trimmed.slice(0, bodyStartOffset - 1).split(element);
  if (fields.length < 17) {
    throw new X12EnvelopeError(`Expected 16 ISA fields, found ${fields.length - 1}`, 0, "ISA");
  }
  subElement = fields[16].charAt(0) || subElement;
  const versionNumber = fields[12].trim();
  const rawIsa11 = fields[11];
  const repetitionSeparator = versionNumber >= "00402" && rawIsa11.length === 1 ? rawIsa11 : null;

  return {
    senderQualifier: fields[5].trim(),
    senderId: fields[6].trim(),
    receiverQualifier: fields[7].trim(),
    receiverId: fields[8].trim(),
    interchangeDate: fields[9].trim(),
    interchangeTime: fields[10].trim(),
    repetitionSeparator,
    versionNumber,
    controlNumber: fields[13].trim(),
    usageIndicator: fields[15].trim(),
    delimiters: { element, subElement, segment },
    bodyStartOffset,
  };
}

export function splitRepeatedElement(value: string, repetitionSeparator: string | null): string[] {
  if (!value) return [];
  if (!repetitionSeparator) return [value];
  return value.split(repetitionSeparator);
}
