import { describe, expect, it } from "vitest";
import { isRetryableStreamStatus } from "../src/sseStreamClient.js";

interface EventReplayFailure {
  readonly eventId: string;
  readonly status: number;
}

function partitionReplayFailures(failures: readonly EventReplayFailure[]): { retryable: string[]; terminal: string[] } {
  const retryable: string[] = [];
  const terminal: string[] = [];
  for (const f of failures) {
    if (isRetryableStreamStatus(f.status)) {
      retryable.push(f.eventId);
    } else {
      terminal.push(f.eventId);
    }
  }
  return { retryable, terminal };
}

describe("@sunbrook/events stream replay status classification", () => {
  it("separates retryable stream statuses from terminal 4xx rejections", () => {
    const res = partitionReplayFailures([
      { eventId: "evt_f1", status: 429 },
      { eventId: "evt_f2", status: 503 },
      { eventId: "evt_f3", status: 400 },
      { eventId: "evt_f4", status: 401 },
    ]);
    expect(res.retryable).toEqual(["evt_f1", "evt_f2"]);
    expect(res.terminal).toEqual(["evt_f3", "evt_f4"]);
  });
});
