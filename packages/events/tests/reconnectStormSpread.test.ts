import { describe, expect, it } from "vitest";
import { computeReconnectDelayMs } from "../src/reconnectBackoff.js";
import { formatEventCursor } from "../src/streamCursor.js";

describe("@sunbrook/events 503 storm reconnect backoff recovery", () => {
  it("spreads 50 pod reconnects while preserving each pod's last cursor", () => {
    const podCursors = Array.from({ length: 50 }, (_, idx) =>
      formatEventCursor({ streamId: `pod-${idx}`, sequence: String(1_000 + idx) })
    );
    const delays = podCursors.map((_, idx) =>
      computeReconnectDelayMs(
        { attempt: 2, statusCode: 503, retryAfterMs: 0 },
        { rng: () => ((idx * 17) % 50) / 50 }
      )
    );
    const distinctDelays = new Set(delays);
    expect(distinctDelays.size).toBeGreaterThan(20);
    expect(podCursors[0]).toBe("pod-0:1000");
    expect(podCursors[49]).toBe("pod-49:1049");
  });
});
