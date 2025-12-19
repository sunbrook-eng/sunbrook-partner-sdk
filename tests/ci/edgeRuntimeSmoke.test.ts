import { webcrypto } from "node:crypto";
import { createContext, runInContext } from "node:vm";
import { describe, expect, it } from "vitest";

async function runInEdgeSandbox<T>(source: string): Promise<T> {
  const sandbox = createContext({
    crypto: webcrypto,
    TextEncoder,
    Uint8Array,
    ArrayBuffer,
  });
  return (await runInContext(source, sandbox)) as T;
}

describe("Edge WebCrypto runtime smoke (isolated vm)", () => {
  it("verifies HMAC-SHA256 without Buffer or node:crypto globals", async () => {
    const ok = await runInEdgeSandbox<boolean>(`
      (async () => {
        if (typeof Buffer !== "undefined") throw new Error("Buffer must not exist in edge sandbox");
        const enc = new TextEncoder();
        const key = await crypto.subtle.importKey(
          "raw",
          enc.encode("whsec_edge_test_key"),
          { name: "HMAC", hash: "SHA-256" },
          false,
          ["sign", "verify"]
        );
        const msg = enc.encode("{\"event\":\"order.shipped\"}");
        const sig = await crypto.subtle.sign("HMAC", key, msg);
        return crypto.subtle.verify("HMAC", key, sig, msg);
      })()
    `);
    expect(ok).toBe(true);
  });
});
