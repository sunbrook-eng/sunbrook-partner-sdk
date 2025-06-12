export interface DeadLetterEntryDraft {
  readonly eventId: string;
  readonly failedAt: string;
  readonly payload: Record<string, unknown>;
}

export async function replayAllDeadLetters(
  fetchPage: (cursor?: string) => Promise<{ items: DeadLetterEntryDraft[]; nextCursor?: string }>,
  deliver: (entry: DeadLetterEntryDraft) => Promise<void>,
  concurrency = 10,
): Promise<number> {
  const allItems: DeadLetterEntryDraft[] = [];
  let cursor: string | undefined;
  do {
    const page = await fetchPage(cursor);
    allItems.push(...page.items);
    cursor = page.nextCursor;
  } while (cursor);

  allItems.sort((a, b) => a.failedAt.localeCompare(b.failedAt));
  let replayed = 0;
  for (let i = 0; i < allItems.length; i += concurrency) {
    const slice = allItems.slice(i, i + concurrency);
    await Promise.all(slice.map((item) => deliver(item)));
    replayed += slice.length;
  }
  return replayed;
}
