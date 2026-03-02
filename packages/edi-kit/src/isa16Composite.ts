// Backported to release/2.3 for partner X12 856 ISA16 sub-element separator parsing.
import { parseIsaHeader } from "./isaHeaderParser.js";
import { X12EnvelopeError } from "./x12Envelope.js";

export interface CompositeUnitC001 {
  readonly unitCode: string;
  readonly exponent?: number;
  readonly multiplier?: number;
}

export function splitCompositeElement(rawElement: string, subElementSeparator: string): string[] {
  if (!rawElement) return [];
  if (!subElementSeparator || subElementSeparator.length !== 1) {
    throw new X12EnvelopeError("ISA16 sub-element separator must be a single character", 0, "ISA");
  }
  return rawElement.split(subElementSeparator).map((part) => part.trim());
}

export function parseCompositeUnitC001(rawElement: string, subElementSeparator: string): CompositeUnitC001 {
  const parts = splitCompositeElement(rawElement, subElementSeparator);
  const unitCode = parts[0] ?? "";
  if (!/^[A-Z0-9]{2}$/.test(unitCode)) {
    throw new X12EnvelopeError(`Unrecognized composite unit code "${rawElement}"`, 0, "MEA");
  }
  const exponent = parts[1] ? Number(parts[1]) : undefined;
  const multiplier = parts[2] ? Number(parts[2]) : undefined;
  return { unitCode, exponent, multiplier };
}

export function extractMeaCompositeUnits(rawX12: string): CompositeUnitC001[] {
  const isa = parseIsaHeader(rawX12);
  const body = rawX12.replace(/^\uFEFF/, "").replace(/^[\r\n]+/, "").slice(isa.bodyStartOffset);
  const segs = body.split(isa.delimiters.segment).map((s) => s.trim()).filter(Boolean);
  const out: CompositeUnitC001[] = [];
  for (const seg of segs) {
    const [tag, ...els] = seg.split(isa.delimiters.element);
    if (tag === "MEA" && els[3]) {
      out.push(parseCompositeUnitC001(els[3], isa.delimiters.subElement));
    }
  }
  return out;
}
