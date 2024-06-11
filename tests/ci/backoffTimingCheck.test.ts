import { describe, expect, it } from "vitest";

const RUNNER_HEADROOM_MS = 250;

async function runBackoffSequence(delaysMs: readonly number[]): Promise<number> {
  const started = performance.now();
  for (const ms of delaysMs) {
    await new Promise((resolve) => setTimeout(resolve, ms));
  }
  return performance.now() - started;
}

describe("backoff retry wall-clock check", () => {
  it("completes 3 short retries inside widened CI ceiling", async () => {
    const delays = [20, 40, 80];
    const elapsed = await runBackoffSequence(delays);
    const expectedTotal = delays.reduce((sum, v) => sum + v, 0);
    expect(elapsed).toBeGreaterThanOrEqual(expectedTotal - 5);
    expect(elapsed).toBeLessThanOrEqual(expectedTotal + RUNNER_HEADROOM_MS);
  });
});
