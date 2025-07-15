import { describe, expect, it } from "vitest";
import { formatEventCursor, parseEventCursor } from "../src/streamCursor.js";
import { FrozenClock } from "./clockTestHelper.js";

interface CheckpointRetentionRow {
  readonly cursor: string;
  readonly eventId: string;
  readonly savedAtMs: number;
  readonly failedCount: number;
}

function compactCheckpoints(
  rows: readonly CheckpointRetentionRow[],
  nowMs: number,
  retentionDays: number
): CheckpointRetentionRow[] {
  const maxAgeMs = retentionDays * 24 * 60 * 60 * 1000;
  return rows.filter((r) => nowMs - r.savedAtMs < maxAgeMs);
}

describe("eventReplayRetention.md cursor compaction examples", () => {
  it("parses persisted cursors and compacts checkpoints beyond 14-day retention", () => {
    const clock = new FrozenClock("2025-07-15T12:00:00.000Z");
    const c1 = formatEventCursor({ streamId: "orders", sequence: "4100" });
    const c2 = formatEventCursor({ streamId: "orders", sequence: "4101" });
    const rows: CheckpointRetentionRow[] = [
      { cursor: c1, eventId: "evt_4100", savedAtMs: clock.nowMs() - 15 * 86_400_000, failedCount: 1 },
      { cursor: c2, eventId: "evt_4101", savedAtMs: clock.nowMs() - 2 * 86_400_000, failedCount: 0 },
    ];
    const kept = compactCheckpoints(rows, clock.nowMs(), 14);
    expect(kept).toHaveLength(1);
    expect(parseEventCursor(kept[0]!.cursor)).toEqual({ streamId: "orders", sequence: "4101" });
  });
});
