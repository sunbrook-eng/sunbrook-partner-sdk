export interface StreamSlotGuardOptions {
  readonly maxConcurrentStreams?: number;
  readonly maxConnectsPerMinute?: number;
}

export class StreamCapacityError extends Error {
  readonly code: "CONCURRENT_STREAMS_EXCEEDED" | "CONNECT_BURST_EXCEEDED";
  readonly activeStreams: number;
  readonly maxStreams: number;

  constructor(
    code: "CONCURRENT_STREAMS_EXCEEDED" | "CONNECT_BURST_EXCEEDED",
    activeStreams: number,
    maxStreams: number,
    message: string,
  ) {
    super(message);
    this.name = "StreamCapacityError";
    this.code = code;
    this.activeStreams = activeStreams;
    this.maxStreams = maxStreams;
  }
}

export class StreamSlotGuard {
  private readonly maxStreams: number;
  private readonly maxConnectsPerMinute: number;
  private active = 0;
  private connectTimestamps: number[] = [];

  constructor(options: StreamSlotGuardOptions = {}) {
    this.maxStreams = options.maxConcurrentStreams ?? 8;
    this.maxConnectsPerMinute = options.maxConnectsPerMinute ?? 60;
    if (!Number.isInteger(this.maxStreams) || this.maxStreams <= 0) {
      throw new RangeError("maxConcurrentStreams must be a positive integer");
    }
    if (!Number.isInteger(this.maxConnectsPerMinute) || this.maxConnectsPerMinute <= 0) {
      throw new RangeError("maxConnectsPerMinute must be a positive integer");
    }
  }

  get activeStreams(): number {
    return this.active;
  }

  acquire(label = "default", nowMs: number = Date.now()): () => void {
    const cutoff = nowMs - 60_000;
    this.connectTimestamps = this.connectTimestamps.filter((ts) => ts > cutoff);
    if (this.connectTimestamps.length >= this.maxConnectsPerMinute) {
      throw new StreamCapacityError(
        "CONNECT_BURST_EXCEEDED",
        this.active,
        this.maxStreams,
        `Stream connect burst cap (${this.maxConnectsPerMinute}/min) reached for ${label}`,
      );
    }
    if (this.active >= this.maxStreams) {
      throw new StreamCapacityError(
        "CONCURRENT_STREAMS_EXCEEDED",
        this.active,
        this.maxStreams,
        `Active SSE streams (${this.active}) reached cap (${this.maxStreams}) for ${label}`,
      );
    }
    this.active += 1;
    this.connectTimestamps.push(nowMs);
    let released = false;
    return () => {
      if (released) return;
      released = true;
      this.active = Math.max(0, this.active - 1);
    };
  }
}
