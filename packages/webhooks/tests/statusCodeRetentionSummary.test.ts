import { describe, expect, it } from "vitest";

type FailureBucket = "throttled_429" | "transient_5xx" | "client_4xx" | "ok";

function classifyDeliveryStatus(status: number): FailureBucket {
  if (status >= 200 && status < 300) return "ok";
  if (status === 429) return "throttled_429";
  if (status >= 500) return "transient_5xx";
  return "client_4xx";
}

describe("@sunbrook/webhooks status-code retention diagnostics (release/2.3)", () => {
  it("classifies failed webhook HTTP responses into operational buckets", () => {
    expect(classifyDeliveryStatus(429)).toBe("throttled_429");
    expect(classifyDeliveryStatus(503)).toBe("transient_5xx");
    expect(classifyDeliveryStatus(413)).toBe("client_4xx");
    expect(classifyDeliveryStatus(200)).toBe("ok");
  });
});
