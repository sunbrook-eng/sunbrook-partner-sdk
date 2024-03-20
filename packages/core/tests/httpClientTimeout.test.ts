import { describe, expect, it } from "vitest";
import { SunbrookHttpClient } from "../src/httpClient.js";
import { SunbrookTimeoutError } from "../src/errors.js";

describe("SunbrookHttpClient timeout handling", () => {
  it("aborts fetch and throws SunbrookTimeoutError when timeoutMs elapses", async () => {
    let aborted = false;
    const slowFetch: typeof fetch = (_input, init) =>
      new Promise((_resolve, reject) => {
        init?.signal?.addEventListener("abort", () => {
          aborted = true;
          reject(init.signal?.reason ?? new Error("aborted"));
        });
      });

    const client = new SunbrookHttpClient({
      baseUrl: "https://api.sunbrook.example",
      timeoutMs: 25,
      fetch: slowFetch,
    });

    await expect(client.request("/v1/slow")).rejects.toBeInstanceOf(SunbrookTimeoutError);
    expect(aborted).toBe(true);
  });

  it("does not wrap caller-triggered AbortController cancellations", async () => {
    const ac = new AbortController();
    const hangingFetch: typeof fetch = (_input, init) =>
      new Promise((_resolve, reject) => {
        init?.signal?.addEventListener("abort", () => reject(new DOMException("Cancelled", "AbortError")));
      });
    const client = new SunbrookHttpClient({
      baseUrl: "https://api.sunbrook.example",
      timeoutMs: 5000,
      fetch: hangingFetch,
    });
    const p = client.request("/v1/orders", { signal: ac.signal });
    ac.abort();
    await expect(p).rejects.toThrow("Cancelled");
  });
});
