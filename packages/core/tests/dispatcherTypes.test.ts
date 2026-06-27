import { describe, expect, it } from "vitest";
import { isDispatcherLike, parseRetryAfterMs, type DispatcherLike } from "../src/dispatcherTypes.js";
import { SunbrookHttpClient } from "../src/httpClient.js";

describe("DispatcherLike compatibility and Retry-After parsing", () => {
  it("accepts structural undici 6/7 dispatchers and rejects Node http.Agent shape", () => {
    const fakeAgent: DispatcherLike = {
      dispatch: () => true,
      close: async () => {},
      destroy: async () => {},
    };
    expect(isDispatcherLike(fakeAgent)).toBe(true);
    expect(isDispatcherLike({ keepAlive: true, createConnection: () => null })).toBe(false);
  });

  it("forwards dispatcher to fetch init and parses HTTP-date Retry-After", async () => {
    let seenDispatcher: unknown;
    const fakeAgent: DispatcherLike = {
      dispatch: () => true,
      close: async () => {},
      destroy: async () => {},
    };
    const client = new SunbrookHttpClient({
      baseUrl: "https://api.sunbrook.example",
      dispatcher: fakeAgent,
      fetch: async (_url, init) => {
        seenDispatcher = (init as { dispatcher?: unknown }).dispatcher;
        return new Response(JSON.stringify({ ok: true }), { status: 200 });
      },
    });
    await client.request("/v2/health");
    expect(seenDispatcher).toBe(fakeAgent);
    const now = Date.parse("2026-06-26T16:00:00Z");
    expect(parseRetryAfterMs("Fri, 26 Jun 2026 16:00:45 GMT", now)).toBe(45_000);
    expect(parseRetryAfterMs("12", now)).toBe(12_000);
  });
});
