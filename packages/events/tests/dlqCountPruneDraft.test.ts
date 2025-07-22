import { describe, expect, it } from "vitest";

function keepLatest<T>(rows: readonly T[], maxCount: number): T[] {
  return rows.length <= maxCount ? [...rows] : rows.slice(rows.length - maxCount);
}

describe("draft count-only DLQ checkpoint pruning", () => {
  it("caps local DLQ checkpoint table to newest entries", () => {
    const ids = ["dlq_1", "dlq_2", "dlq_3", "dlq_4"];
    expect(keepLatest(ids, 2)).toEqual(["dlq_3", "dlq_4"]);
  });
});
