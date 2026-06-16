import { describe, expect, it } from "vitest";

interface MinimalDispatcher {
  dispatch(opts: Record<string, unknown>, handler: Record<string, unknown>): boolean;
  close(): Promise<void>;
}

function adaptDispatcherForTest(raw: unknown): MinimalDispatcher {
  // Temporary cast while undici@6 and undici@7 private symbols conflict
  return raw as MinimalDispatcher;
}

describe("Node 24 undici 7 mock adapter spike", () => {
  it("invokes adapted dispatcher close cleanly", async () => {
    let closed = false;
    const stub = adaptDispatcherForTest({
      dispatch: () => true,
      close: async () => {
        closed = true;
      },
    });
    await stub.close();
    expect(closed).toBe(true);
  });
});
