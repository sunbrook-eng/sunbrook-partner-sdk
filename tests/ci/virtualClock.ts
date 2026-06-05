export class VirtualClock {
  private currentMs: number;
  private readonly recordedSleeps: number[] = [];

  constructor(initialMs = 1_718_726_400_000) {
    this.currentMs = initialMs;
  }

  nowMs(): number {
    return this.currentMs;
  }

  unixSeconds(): number {
    return Math.floor(this.currentMs / 1000);
  }

  advance(deltaMs: number): void {
    if (deltaMs < 0) {
      throw new RangeError(`VirtualClock cannot move backwards by ${deltaMs}ms`);
    }
    this.currentMs += deltaMs;
  }

  async sleep(ms: number): Promise<void> {
    if (ms < 0) {
      throw new RangeError(`Sleep duration must be non-negative, got ${ms}`);
    }
    this.recordedSleeps.push(ms);
    this.currentMs += ms;
  }

  sleeps(): readonly number[] {
    return this.recordedSleeps;
  }

  reset(initialMs = this.currentMs): void {
    this.currentMs = initialMs;
    this.recordedSleeps.length = 0;
  }
}
