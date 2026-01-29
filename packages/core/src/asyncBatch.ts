import { SunbrookError } from "./errors.js";

export type BatchFlushReason = "size" | "eof";

export interface BatchStreamOptions {
  readonly maxBatchSize: number;
  readonly signal?: AbortSignal;
}

export interface AsyncBatchResult<T> {
  readonly items: readonly T[];
  readonly flushedBy: BatchFlushReason;
  readonly batchIndex: number;
}

export async function* batchAsyncIterable<T>(
  source: AsyncIterable<T>,
  options: BatchStreamOptions,
): AsyncGenerator<AsyncBatchResult<T>, void, undefined> {
  if (!Number.isInteger(options.maxBatchSize) || options.maxBatchSize < 1) {
    throw new SunbrookError("maxBatchSize must be a positive integer", {
      code: "SDK_VALIDATION_ERROR",
      retryable: false,
    });
  }

  let buffer: T[] = [];
  let batchIndex = 0;

  for await (const item of source) {
    options.signal?.throwIfAborted();
    buffer.push(item);
    if (buffer.length >= options.maxBatchSize) {
      yield { items: buffer, flushedBy: "size", batchIndex };
      buffer = [];
      batchIndex += 1;
    }
  }

  if (buffer.length > 0) {
    options.signal?.throwIfAborted();
    yield { items: buffer, flushedBy: "eof", batchIndex };
  }
}
