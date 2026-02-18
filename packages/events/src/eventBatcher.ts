export interface EventBatcherOptions {
  readonly maxBatchSize?: number;
  readonly flushIntervalMs?: number;
  readonly signal?: AbortSignal;
}

export async function* batchEvents<T>(
  source: AsyncIterable<T>,
  options: EventBatcherOptions = {},
): AsyncGenerator<T[], void, void> {
  const maxBatchSize = options.maxBatchSize ?? 50;
  const flushIntervalMs = options.flushIntervalMs ?? 1_000;
  if (!Number.isInteger(maxBatchSize) || maxBatchSize <= 0) {
    throw new RangeError("maxBatchSize must be a positive integer");
  }
  if (!Number.isFinite(flushIntervalMs) || flushIntervalMs <= 0) {
    throw new RangeError("flushIntervalMs must be positive");
  }

  const iterator = source[Symbol.asyncIterator]();
  const signal = options.signal;
  let buffer: T[] = [];
  let pendingNext: Promise<IteratorResult<T>> | null = null;

  try {
    while (!signal?.aborted) {
      if (!pendingNext) {
        pendingNext = iterator.next();
      }
      if (buffer.length === 0) {
        let onAbort: (() => void) | undefined;
        const abortPromise = signal
          ? new Promise<"abort">((resolve) => {
              onAbort = () => resolve("abort");
              signal.addEventListener("abort", onAbort, { once: true });
            })
          : null;
        try {
          const race = abortPromise
            ? await Promise.race([
                pendingNext.then((res) => ({ kind: "item" as const, res })),
                abortPromise.then(() => ({ kind: "abort" as const })),
              ])
            : { kind: "item" as const, res: await pendingNext };
          if (race.kind === "abort") break;
          pendingNext = null;
          if (race.res.done) break;
          buffer.push(race.res.value);
          if (buffer.length >= maxBatchSize) {
            yield buffer;
            buffer = [];
          }
        } finally {
          if (signal && onAbort) signal.removeEventListener("abort", onAbort);
        }
        continue;
      }

      let timer: ReturnType<typeof setTimeout> | undefined;
      let onAbort: (() => void) | undefined;
      const waitPromise = new Promise<"flush" | "abort">((resolve) => {
        timer = setTimeout(() => resolve("flush"), flushIntervalMs);
        if (signal) {
          onAbort = () => resolve("abort");
          signal.addEventListener("abort", onAbort, { once: true });
        }
      });
      try {
        const race = await Promise.race([
          pendingNext.then((res) => ({ kind: "item" as const, res })),
          waitPromise.then((kind) => ({ kind })),
        ]);
        if (race.kind === "abort") break;
        if (race.kind === "flush") {
          if (buffer.length > 0) {
            yield buffer;
            buffer = [];
          }
          continue;
        }
        pendingNext = null;
        if (race.res.done) break;
        buffer.push(race.res.value);
        if (buffer.length >= maxBatchSize) {
          yield buffer;
          buffer = [];
        }
      } finally {
        if (timer !== undefined) clearTimeout(timer);
        if (signal && onAbort) signal.removeEventListener("abort", onAbort);
      }
    }
  } finally {
    if (buffer.length > 0) {
      yield buffer;
    }
  }
}
