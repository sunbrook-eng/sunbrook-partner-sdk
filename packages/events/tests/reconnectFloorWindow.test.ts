import { describe, expect, it } from "vitest";
import {
  DEFAULT_MAX_RECONNECT_MS,
  DEFAULT_MIN_RECONNECT_MS,
  DEFAULT_STABLE_CONNECTION_MS,
  computeReconnectDelayMs,
  shouldResetReconnectAttempt,
} from "../src/reconnectBackoff.js";

describe("@sunbrook/events HTTP 503 reconnect floor", () => {
  it("never returns zero delay when 503 includes Retry-After: 0", () => {
    const delay = computeReconnectDelayMs(
      { attempt: 1, statusCode: 503, retryAfterMs: 0 },
      { rng: () => 0 }
    );
    expect(delay).toBeGreaterThanOrEqual(DEFAULT_MIN_RECONNECT_MS);
    expect(delay).toBeLessThanOrEqual(DEFAULT_MAX_RECONNECT_MS);
  });

  it("only resets reconnect attempt counter after a stable connection window", () => {
    expect(shouldResetReconnectAttempt(DEFAULT_STABLE_CONNECTION_MS - 1)).toBe(false);
    expect(shouldResetReconnectAttempt(DEFAULT_STABLE_CONNECTION_MS)).toBe(true);
  });
});
