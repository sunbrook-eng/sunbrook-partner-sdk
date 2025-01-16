import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { gzipSync } from "node:zlib";
import { describe, expect, it } from "vitest";

describe("draft gzip webhook log retention archive", () => {
  it("writes compressed failed delivery batch into temp directory", () => {
    const dir = mkdtempSync(join(tmpdir(), "sunbrook-log-"));
    try {
      const line = JSON.stringify({ deliveryId: "dlv_gz_1", status: 503 }) + "\n";
      const gz = gzipSync(Buffer.from(line, "utf8"));
      const file = join(dir, "2025-01-16.jsonl.gz");
      writeFileSync(file, gz);
      expect(gz.byteLength).toBeGreaterThan(0);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
});
