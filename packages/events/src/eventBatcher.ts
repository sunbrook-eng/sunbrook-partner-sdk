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
  let buffer: T[] = [];
  let pendingNext: Promise<IteratorResult<T>> | null = null;

  while (!options.signal?.aborted) {
    if (!pendingNext) {
      pendingNext = iterator.next();
    }
    if (buffer.length === 0) {
      const result = await pendingNext;
      pendingNext = null;
      if (result.done) break;
      buffer.push(result.value);
      if (buffer.length >= maxBatchSize) {
        yield buffer;
        buffer = [];
      }
      continue;
    }

    const timerPromise = new Promise<"flush">((resolve) => {
      setTimeout(() => resolve("flush"), flushIntervalMs);
    });
    const race = await Promise.race([
      pendingNext.then((res) => ({ kind: "item" as const, res })),
      timerPromise.then(() => ({ kind: "flush" as const })),
    ]);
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
  }

  if (buffer.length > 0) {
    yield buffer;
  }
}
