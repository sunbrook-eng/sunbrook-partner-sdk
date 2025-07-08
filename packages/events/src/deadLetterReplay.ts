export interface DeadLetterRecord {
  readonly cursor: string;
  readonly eventId: string;
  readonly eventType: string;
  readonly lastStatusCode: number;
  readonly failedAt: string;
  readonly payload: string;
}

export interface DeadLetterPage {
  readonly items: readonly DeadLetterRecord[];
  readonly nextCursor?: string;
}

export interface ReplayDeadLettersOptions {
  readonly startCursor?: string;
  readonly checkpointEvery?: number;
  readonly continueOnError?: boolean;
  readonly signal?: AbortSignal;
  readonly fetchPage: (cursor?: string) => Promise<DeadLetterPage>;
  readonly deliver: (record: DeadLetterRecord, attemptMeta: { replayAttempt: number }) => Promise<void>;
  readonly onCheckpoint?: (cursor: string) => Promise<void> | void;
}

export interface ReplaySummary {
  readonly deliveredCount: number;
  readonly failedCount: number;
  readonly lastCursor?: string;
}

export async function replayDeadLetters(options: ReplayDeadLettersOptions): Promise<ReplaySummary> {
  const checkpointEvery = options.checkpointEvery ?? 25;
  if (!Number.isInteger(checkpointEvery) || checkpointEvery <= 0) {
    throw new RangeError("checkpointEvery must be a positive integer");
  }
  let cursor = options.startCursor;
  let deliveredCount = 0;
  let failedCount = 0;
  let sinceCheckpoint = 0;
  let lastCursor = options.startCursor;

  while (true) {
    if (options.signal?.aborted) break;
    const page = await options.fetchPage(cursor);
    for (const record of page.items) {
      if (options.signal?.aborted) break;
      try {
        await options.deliver(record, { replayAttempt: 1 });
        deliveredCount += 1;
        lastCursor = record.cursor;
        sinceCheckpoint += 1;
        if (sinceCheckpoint >= checkpointEvery) {
          await options.onCheckpoint?.(lastCursor);
          sinceCheckpoint = 0;
        }
      } catch (err) {
        failedCount += 1;
        if (!options.continueOnError) throw err;
      }
    }
    if (!page.nextCursor || page.items.length === 0) break;
    cursor = page.nextCursor;
  }

  if (sinceCheckpoint > 0 && lastCursor !== undefined) {
    await options.onCheckpoint?.(lastCursor);
  }

  return { deliveredCount, failedCount, lastCursor };
}
