import { describe, expect, it } from "vitest";
import { parseInvoice810 } from "../src/invoice810Parser.js";

const SAMPLE_810 =
  "ISA*00*          *00*          *ZZ*SUNBROOK       *ZZ*HEARTLAND      *251015*0900*U*00401*000024110*0*P*:~" +
  "GS*IN*SUNBROOK*HEARTLAND*20251015*0900*24110*X*004010~" +
  "ST*810*0001~" +
  "BIG*20251015*INV-2025-8812*20251010*PO-77401***DI~" +
  "ITD*01*3***30*20251114~" +
  "IT1*1*20*CA*18.50**VN*SB-OAT-12*UK*00812345000124~" +
  "PID*F****SUNBROOK OAT MILK 12PK~" +
  "TXI*GS*14.80*4.0~" +
  "TDS*38480~" +
  "SE*7*0001~GE*1*24110~IEA*1*000024110~";

describe("parseInvoice810", () => {
  it("parses BIG, IT1 product pairs, TXI, ITD, and TDS totals", () => {
    const inv = parseInvoice810(SAMPLE_810);
    expect(inv.invoiceNumber).toBe("INV-2025-8812");
    expect(inv.purchaseOrderNumber).toBe("PO-77401");
    expect(inv.netDueDate).toBe("20251114");
    expect(inv.totalAmountCents).toBe(38480);
    expect(inv.lineItems[0].productIds).toEqual({ VN: "SB-OAT-12", UK: "00812345000124" });
    expect(inv.taxes[0]).toEqual({ taxTypeCode: "GS", amount: "14.80", percent: "4.0" });
  });
});
