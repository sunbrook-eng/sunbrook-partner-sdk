import { describe, expect, it } from "vitest";
import { detectX12Delimiters, tokenizeX12Envelope, X12EnvelopeError } from "../src/x12Envelope.js";

const SAMPLE_850 =
  "ISA*00*          *00*          *ZZ*HEARTLAND      *ZZ*SUNBROOK       *240310*1420*U*00401*000004812*0*P*:~" +
  "GS*PO*HEARTLAND*SUNBROOK*20240310*1420*4812*X*004010~" +
  "ST*850*0001~" +
  "BEG*00*NE*PO-99210**20240310~" +
  "PO1*1*24*CA*18.50**VN*SB-OAT-12~" +
  "CTT*1~" +
  "SE*4*0001~" +
  "GE*1*4812~" +
  "IEA*1*000004812~";

describe("tokenizeX12Envelope", () => {
  it("detects delimiters and keeps zero-padded control numbers", () => {
    const env = tokenizeX12Envelope(SAMPLE_850);
    expect(env.delimiters).toEqual({ element: "*", subElement: ":", segment: "~" });
    expect(env.interchangeControlNumber).toBe("000004812");
    expect(env.transactionSetId).toBe("850");
    expect(env.transactionControlNumber).toBe("0001");
  });

  it("rejects mismatched ISA13 and IEA02 control numbers", () => {
    const broken = SAMPLE_850.replace("IEA*1*000004812~", "IEA*1*000004899~");
    expect(() => tokenizeX12Envelope(broken)).toThrow(X12EnvelopeError);
  });

  it("rejects truncated ISA headers shorter than 106 chars", () => {
    expect(() => detectX12Delimiters("ISA*00*short~")).toThrow(X12EnvelopeError);
  });
});
