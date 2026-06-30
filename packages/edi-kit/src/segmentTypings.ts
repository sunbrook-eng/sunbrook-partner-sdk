import { Asn856PalletEntry } from "./asn856PalletLot.js";

export type X12HlLevelCode = "S" | "O" | "T" | "P" | "I";
export type X12ManQualifier = "GM" | "UC" | "SM" | "CP";

const KNOWN_HL_LEVELS: ReadonlySet<string> = new Set<X12HlLevelCode>(["S", "O", "T", "P", "I"]);
const KNOWN_MAN_QUALIFIERS: ReadonlySet<string> = new Set<X12ManQualifier>(["GM", "UC", "SM", "CP"]);

export function isKnownHlLevelCode(code: string): code is X12HlLevelCode {
  return KNOWN_HL_LEVELS.has(code);
}

export function isKnownManQualifier(code: string): code is X12ManQualifier {
  return KNOWN_MAN_QUALIFIERS.has(code);
}

export type TypedAsn856Node =
  | { readonly kind: "shipment"; readonly hlId: string; readonly entry: Asn856PalletEntry }
  | { readonly kind: "order"; readonly hlId: string; readonly parentHlId: string | null; readonly entry: Asn856PalletEntry }
  | { readonly kind: "tare"; readonly hlId: string; readonly parentHlId: string | null; readonly entry: Asn856PalletEntry }
  | { readonly kind: "pack"; readonly hlId: string; readonly parentHlId: string | null; readonly entry: Asn856PalletEntry }
  | { readonly kind: "item"; readonly hlId: string; readonly parentHlId: string | null; readonly entry: Asn856PalletEntry }
  | { readonly kind: "other"; readonly hlId: string; readonly rawLevelCode: string; readonly entry: Asn856PalletEntry };

export function classifyAsn856Node(entry: Asn856PalletEntry): TypedAsn856Node {
  switch (entry.levelCode) {
    case "S":
      return { kind: "shipment", hlId: entry.hlId, entry };
    case "O":
      return { kind: "order", hlId: entry.hlId, parentHlId: entry.parentHlId, entry };
    case "T":
      return { kind: "tare", hlId: entry.hlId, parentHlId: entry.parentHlId, entry };
    case "P":
      return { kind: "pack", hlId: entry.hlId, parentHlId: entry.parentHlId, entry };
    case "I":
      return { kind: "item", hlId: entry.hlId, parentHlId: entry.parentHlId, entry };
    default:
      return { kind: "other", hlId: entry.hlId, rawLevelCode: entry.levelCode, entry };
  }
}
