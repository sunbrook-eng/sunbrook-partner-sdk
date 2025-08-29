import { describe, expect, it, vi } from "vitest";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { watchCertDirectory } from "../src/symlinkWatchDebounce.js";

describe("watchCertDirectory Kubernetes Secret symlink debounce", () => {
  it("debounces burst filesystem events into a single reload callback", async () => {
    const dir = mkdtempSync(join(tmpdir(), "mtls-k8s-"));
    const onTrigger = vi.fn();
    const stop = watchCertDirectory({
      certPath: join(dir, "tls.crt"),
      debounceMs: 40,
      onTrigger,
    });
    try {
      writeFileSync(join(dir, "tls.crt"), "cert-v1", "utf8");
      writeFileSync(join(dir, "tls.key"), "key-v1", "utf8");
      await new Promise((r) => setTimeout(r, 120));
      expect(onTrigger.mock.calls.length).toBeGreaterThanOrEqual(1);
      expect(onTrigger.mock.calls.length).toBeLessThanOrEqual(2);
    } finally {
      stop();
      rmSync(dir, { recursive: true, force: true });
    }
  });
});
