export interface X12Delimiters {
  element: string;
  subElement: string;
  segment: string;
}

export interface X12Segment {
  tag: string;
  elements: string[];
  index: number;
}

export interface X12EnvelopeSummary {
  interchangeControlNumber: string;
  functionalGroupControlNumber: string;
  transactionSetId: string;
  transactionControlNumber: string;
  delimiters: X12Delimiters;
  segments: X12Segment[];
}

export class X12EnvelopeError extends Error {
  constructor(message: string, readonly segmentIndex: number, readonly segmentTag?: string) {
    super(message);
    this.name = "X12EnvelopeError";
  }
}

export function detectX12Delimiters(raw: string): X12Delimiters {
  if (!raw.startsWith("ISA") || raw.length < 106) {
    throw new X12EnvelopeError("Input does not start with a 106-character ISA header", 0, "ISA");
  }
  const element = raw.charAt(3);
  const subElement = raw.charAt(104);
  const segment = raw.charAt(105);
  if (element === segment || element === subElement) {
    throw new X12EnvelopeError("ISA header contains colliding delimiter characters", 0, "ISA");
  }
  return { element, subElement, segment };
}

export function tokenizeX12Envelope(raw: string): X12EnvelopeSummary {
  const delimiters = detectX12Delimiters(raw);
  const parts = raw.split(delimiters.segment).map((s) => s.replace(/^[\r\n]+|[\r\n]+$/g, "")).filter(Boolean);
  const segments: X12Segment[] = parts.map((line, index) => {
    const [tag, ...elements] = line.split(delimiters.element);
    return { tag, elements, index };
  });
  const isa = segments[0];
  const iea = segments[segments.length - 1];
  if (!iea || iea.tag !== "IEA") {
    throw new X12EnvelopeError("Missing IEA interchange trailer segment", segments.length - 1);
  }
  const isaControl = (isa.elements[12] ?? "").trim();
  const ieaControl = (iea.elements[1] ?? "").trim();
  if (isaControl !== ieaControl) {
    throw new X12EnvelopeError(`ISA13 (${isaControl}) does not match IEA02 (${ieaControl})`, iea.index, "IEA");
  }
  const gs = segments.find((s) => s.tag === "GS");
  const st = segments.find((s) => s.tag === "ST");
  if (!gs || !st) {
    throw new X12EnvelopeError("Interchange is missing required GS or ST header segment", 1);
  }
  return {
    interchangeControlNumber: isaControl,
    functionalGroupControlNumber: (gs.elements[5] ?? "").trim(),
    transactionSetId: (st.elements[0] ?? "").trim(),
    transactionControlNumber: (st.elements[1] ?? "").trim(),
    delimiters,
    segments,
  };
}
