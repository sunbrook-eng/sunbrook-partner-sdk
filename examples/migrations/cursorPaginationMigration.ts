export interface CursorPage<T> {
  readonly items: readonly T[];
  readonly nextCursor: string | null;
  readonly hasMore: boolean;
}

export interface CursorCheckpointStore {
  loadCursor(): Promise<string | null>;
  saveCursor(cursor: string | null): Promise<void>;
}

export async function drainCursorPages<T>(
  fetchPage: (cursor: string | null, pageSize: number) => Promise<CursorPage<T>>,
  store: CursorCheckpointStore,
  onBatch: (items: readonly T[]) => Promise<void>,
  pageSize = 100,
  maxPages = 500,
): Promise<number> {
  let cursor = await store.loadCursor();
  let processed = 0;
  let pageCount = 0;

  while (pageCount < maxPages) {
    const page = await fetchPage(cursor, pageSize);
    if (page.items.length > 0) {
      await onBatch(page.items);
      processed += page.items.length;
    }
    await store.saveCursor(page.nextCursor);
    pageCount += 1;
    if (!page.hasMore || page.nextCursor === null) {
      break;
    }
    cursor = page.nextCursor;
  }
  return processed;
}
