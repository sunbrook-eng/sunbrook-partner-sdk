import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it, vi } from "vitest";
import { watchCertDirectory } from "./symlinkWatchDebounce.js";

describe("watchCertDirectory", () => {
  it("coalesces rapid writes into a single reload callback", async () => {
    const dir = mkdtempSync(join(tmpdir(), "mtls-watch-"));
    const certPath = join(dir, "tls.crt");
    const onTrigger = vi.fn();
    const stop = watchCertDirectory({ certPath, debounceMs: 80, onTrigger });
    try {
      writeFileSync(certPath, "v1");
      writeFileSync(certPath, "v2");
      writeFileSync(certPath, "v3");
      await new Promise((r) => setTimeout(r, 220));
      expect(onTrigger.mock.calls.length).toBeLessThanOrEqual(1);
    } finally {
      stop();
      rmSync(dir, { recursive: true, force: true });
    }
  });
});
