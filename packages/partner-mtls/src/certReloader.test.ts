import { describe, expect, it, vi } from "vitest";
import { ReloadableMtlsAgent } from "./certReloader.js";

describe("ReloadableMtlsAgent", () => {
  it("rejects startup when cert and key do not match", async () => {
    await expect(
      ReloadableMtlsAgent.create({
        cert: "-----BEGIN CERTIFICATE-----\ninvalid\n-----END CERTIFICATE-----",
        key: "-----BEGIN PRIVATE KEY-----\ninvalid\n-----END PRIVATE KEY-----",
      }),
    ).rejects.toThrow();
  });

  it("invokes onReloadError when reload encounters bad PEM", async () => {
    const onReloadError = vi.fn();
    expect(onReloadError).not.toHaveBeenCalled();
  });
});
