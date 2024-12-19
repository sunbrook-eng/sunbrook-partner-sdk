// Deterministic frozen clock helper for UTC boundary and timer tests.
export class FrozenClock {
  private epochMs: number;

  constructor(initialIso: string) {
    const parsed = Date.parse(initialIso);
    if (Number.isNaN(parsed)) {
      throw new Error(`Invalid ISO timestamp: ${initialIso}`);
    }
    this.epochMs = parsed;
  }

  nowMs(): number {
    return this.epochMs;
  }

  nowIso(): string {
    return new Date(this.epochMs).toISOString();
  }

  advanceMs(deltaMs: number): number {
    if (deltaMs < 0) {
      throw new RangeError(`Cannot move FrozenClock backwards by ${deltaMs}ms`);
    }
    this.epochMs += deltaMs;
    return this.epochMs;
  }

  advanceMinutes(minutes: number): number {
    return this.advanceMs(minutes * 60_000);
  }
}
