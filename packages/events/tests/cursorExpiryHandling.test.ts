import { describe, expect, it } from "vitest";

class ExpiredCursorError extends Error {
  constructor(readonly cursor: string) {
    super(`Event cursor expired: ${cursor}`);
    this.name = "ExpiredCursorError";
  }
}

async function resumeFromCursorOrFallback(
  savedCursor: string,
  fallbackSinceIso: string,
  fetchPage: (opts: { cursor?: string; since?: string }) => Promise<string[]>
): Promise<{ mode: "cursor" | "since_fallback"; ids: string[] }> {
  try {
    const ids = await fetchPage({ cursor: savedCursor });
    return { mode: "cursor", ids };
  } catch (err) {
    if (err instanceof ExpiredCursorError) {
      const ids = await fetchPage({ since: fallbackSinceIso });
      return { mode: "since_fallback", ids };
    }
    throw err;
  }
}

describe("@sunbrook/events stale cursor recovery via timestamp fallback", () => {
  it("falls back to timestamp replay window when saved cursor expires", async () => {
    const res = await resumeFromCursorOrFallback("cur_stale_99", "2025-05-14T00:00:00Z", async (opts) => {
      if (opts.cursor) {
        throw new ExpiredCursorError(opts.cursor);
      }
      return ["evt_recover_1", "evt_recover_2"];
    });
    expect(res.mode).toBe("since_fallback");
    expect(res.ids).toEqual(["evt_recover_1", "evt_recover_2"]);
  });
});
