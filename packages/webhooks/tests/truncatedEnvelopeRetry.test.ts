import { describe, expect, it } from "vitest";

interface PointerWebhookEnvelope {
  readonly id: string;
  readonly topic: string;
  readonly payloadTruncated: true;
  readonly fetchUrl: string;
}

async function fetchFullManifestWithRetry(
  envelope: PointerWebhookEnvelope,
  fetcher: (url: string) => Promise<{ status: number; body?: string }>,
  maxAttempts = 3
): Promise<string> {
  let lastStatus = 0;
  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    const res = await fetcher(envelope.fetchUrl);
    lastStatus = res.status;
    if (res.status === 200 && res.body !== undefined) {
      return res.body;
    }
    if (res.status < 500 && res.status !== 429) {
      throw new Error(`Non-retryable fetch status ${res.status} for ${envelope.id}`);
    }
  }
  throw new Error(`Exhausted ${maxAttempts} retries fetching ${envelope.id} (last=${lastStatus})`);
}

describe("@sunbrook/webhooks truncated pointer-envelope async fetch retry", () => {
  it("retries transient 503 responses when fetching full manifest over REST", async () => {
    let calls = 0;
    const env: PointerWebhookEnvelope = {
      id: "evt_ptr_512",
      topic: "shipment.dispatched",
      payloadTruncated: true,
      fetchUrl: "https://api.sunbrook.example/v2/events/evt_ptr_512/payload",
    };
    const body = await fetchFullManifestWithRetry(env, async () => {
      calls += 1;
      return calls < 3 ? { status: 503 } : { status: 200, body: '{"pallets":180}' };
    });
    expect(calls).toBe(3);
    expect(body).toContain("180");
  });
});
