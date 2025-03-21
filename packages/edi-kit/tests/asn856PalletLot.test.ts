import { describe, expect, it } from "vitest";
import { extractPalletLotInfo, parseGs1LotString } from "../src/asn856PalletLot.js";

const ASN_WITH_GS1 =
  "ISA*00*          *00*          *ZZ*SUNBROOK       *ZZ*HEARTLAND      *250320*1015*U*00401*000008410*0*P*:~" +
  "GS*SH*SUNBROOK*HEARTLAND*20250320*1015*8410*X*004010~" +
  "ST*856*0001~" +
  "BSN*00*SHP-88412*20250320*1015~" +
  "HL*1**S~" +
  "HL*2*1*T~" +
  "MAN*GM*(01)00812345000124(17)260815(10)LOT-25C-09~" +
  "HL*3*2*I~" +
  "REF*LT*LOT-25C-09~" +
  "DTM*036*20260815~" +
  "SE*8*0001~" +
  "GE*1*8410~" +
  "IEA*1*000008410~";

describe("extractPalletLotInfo pallet-lot extraction", () => {
  it("extracts GTIN-14, expiration date, and lot number from parenthesized GS1-128 MAN", () => {
    const asn = extractPalletLotInfo(ASN_WITH_GS1);
    expect(asn.shipmentId).toBe("SHP-88412");
    const tare = asn.pallets.find((p) => p.levelCode === "T");
    expect(tare?.gtin14).toBe("00812345000124");
    expect(tare?.lotNumber).toBe("LOT-25C-09");
    expect(tare?.expirationDate).toBe("2026-08-15");
  });

  it("parses raw concatenated GS1-128 AI strings with FNC1 terminator", () => {
    const parsed = parseGs1LotString("010081234500012410LOT99A\u001d17260901");
    expect(parsed).toEqual({
      gtin14: "00812345000124",
      lotNumber: "LOT99A",
      expirationDate: "2026-09-01",
    });
  });
});
