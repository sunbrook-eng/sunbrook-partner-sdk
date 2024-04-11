import { tokenizeX12Envelope } from "@sunbrook/edi-kit";
import { SunbrookError } from "@sunbrook/core";

const SAMPLE_ASN_856 = [
  "ISA*00*          *00*          *ZZ*COPACK01       *ZZ*SUNBROOK       *240410*0930*^*00501*000000412*0*P*:~",
  "GS*SH*COPACK01*SUNBROOK*20240410*0930*412*X*005010~",
  "ST*856*0001~",
  "BSN*00*SHP-90412*20240410*0928*0001~",
  "HL*1**S~",
  "TD5**2*UPGF~",
  "N1*SF*MIDWEST COLD STORAGE*92*WH-04~",
  "HL*2*1*O~",
  "PRF*PO-77821~",
  "HL*3*2*I~",
  "LIN**UP*00812345001124~",
  "SN1**24*CA~",
  "CTT*3~",
  "SE*12*0001~",
  "GE*1*412~",
  "IEA*1*000000412~",
].join("\n");

export function summarizeAsn856(rawEdi: string): { shipmentId: string; caseCount: number } {
  try {
    const envelope = tokenizeX12Envelope(rawEdi);
    if (envelope.transactionSetId !== "856") {
      throw new Error("No 856 transaction set found in interchange");
    }
    const bsn = envelope.segments.find((s) => s.tag === "BSN");
    const sn1Total = envelope.segments
      .filter((s) => s.tag === "SN1")
      .reduce((acc, seg) => acc + Number(seg.elements[1] ?? 0), 0);
    return { shipmentId: bsn?.elements[1] ?? "unknown", caseCount: sn1Total };
  } catch (err) {
    if (err instanceof SunbrookError) {
      throw new Error(`EDI parse failed (${err.code}): ${err.message}`);
    }
    throw err;
  }
}

console.log(summarizeAsn856(SAMPLE_ASN_856));
