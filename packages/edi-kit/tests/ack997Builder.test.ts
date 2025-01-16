import { describe, expect, it } from "vitest";
import { buildFunctionalAck997 } from "../src/ack997Builder.js";
import { tokenizeX12Envelope } from "../src/x12Envelope.js";

const RAW_856 =
  "ISA*00*          *00*          *ZZ*SUNBROOK       *ZZ*PARTNER        *250115*0800*U*00401*000001001*0*P*:~" +
  "GS*SH*SUNBROOK*PARTNER*20250115*0800*1001*X*004010~" +
  "ST*856*0001~BSN*00*ASN-771*20250115*0800~SE*2*0001~GE*1*1001~IEA*1*000001001~";

describe("buildFunctionalAck997", () => {
  it("builds an accepted 997 payload with matching SE count", () => {
    const env = tokenizeX12Envelope(RAW_856);
    const ack = buildFunctionalAck997(env, { controlNumber: "0001", statusCode: "A" });
    expect(ack).toContain("AK1*SH*1001~");
    expect(ack).toContain("AK5*A~");
    expect(ack).toContain("SE*6*0001~");
  });
});
