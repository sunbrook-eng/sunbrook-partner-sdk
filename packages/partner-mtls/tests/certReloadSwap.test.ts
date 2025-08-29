import { describe, expect, it } from "vitest";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { ReloadableMtlsAgent } from "../src/certReloader.js";

const CERT_GEN1 = "-----BEGIN CERTIFICATE-----\nMIIBIjclientcertgen1\n-----END CERTIFICATE-----\n";
const KEY_GEN1 = "-----BEGIN PRIVATE KEY-----\nMIIEvQclientkeygen1\n-----END PRIVATE KEY-----\n";
const CERT_GEN2 = "-----BEGIN CERTIFICATE-----\nMIIBIjclientcertgen2\n-----END CERTIFICATE-----\n";
const KEY_GEN2 = "-----BEGIN PRIVATE KEY-----\nMIIEvQclientkeygen2\n-----END PRIVATE KEY-----\n";

describe("ReloadableMtlsAgent atomic leaf-certificate reload", () => {
  it("swaps active dispatcher when updated client-certificate files are written", async () => {
    const dir = mkdtempSync(join(tmpdir(), "mtls-reload-"));
    const certPath = join(dir, "tls.crt");
    const keyPath = join(dir, "tls.key");
    try {
      writeFileSync(certPath, CERT_GEN1, "utf8");
      writeFileSync(keyPath, KEY_GEN1, "utf8");
      const reloader = await ReloadableMtlsAgent.create({ certPath, keyPath });
      const firstDispatcher = reloader.dispatcher;

      writeFileSync(certPath, CERT_GEN2, "utf8");
      writeFileSync(keyPath, KEY_GEN2, "utf8");
      await reloader.reload();
      const secondDispatcher = reloader.dispatcher;

      expect(secondDispatcher).not.toBe(firstDispatcher);
      await reloader.close();
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
});
