import { z, type ZodArray, type ZodBoolean, type ZodNullable, type ZodObject, type ZodString, type ZodType, type ZodTypeAny } from "zod";
import { SunbrookError } from "./errors.js";
import { opaqueCursorSchema } from "./schemas.js";

export interface CursorPage<T> {
  readonly items: readonly T[];
  readonly nextCursor: string | null;
  readonly hasMore: boolean;
}

export interface PaginateOptions {
  readonly initialCursor?: string;
  readonly maxPages?: number;
  readonly signal?: AbortSignal;
}

export type CursorPageSchema<T extends ZodTypeAny> = ZodObject<{
  items: ZodArray<T>;
  nextCursor: ZodNullable<ZodString>;
  hasMore: ZodBoolean;
}>;

export function createCursorPageSchema<T extends ZodTypeAny>(itemSchema: T): CursorPageSchema<T> {
  return z.object({
    items: z.array(itemSchema),
    nextCursor: opaqueCursorSchema.nullable(),
    hasMore: z.boolean(),
  });
}

export async function* iterateCursorPages<T>(
  fetchPage: (cursor: string | undefined) => Promise<CursorPage<T>>,
  options: PaginateOptions = {},
): AsyncGenerator<CursorPage<T>, void, undefined> {
  const maxPages = options.maxPages ?? 1000;
  let cursor = options.initialCursor;
  let pages = 0;

  while (pages < maxPages) {
    options.signal?.throwIfAborted();
    const page = await fetchPage(cursor);
    pages += 1;
    yield page;

    if (!page.hasMore || page.nextCursor === null) {
      return;
    }
    if (page.nextCursor === cursor) {
      throw new SunbrookError("Pagination cursor did not advance between pages", {
        code: "SDK_PAGINATION_STALLED",
        retryable: false,
      });
    }
    cursor = page.nextCursor;
  }
}

export async function* iterateCursorItems<T>(
  fetchPage: (cursor: string | undefined) => Promise<CursorPage<T>>,
  options: PaginateOptions = {},
): AsyncGenerator<T, void, undefined> {
  for await (const page of iterateCursorPages(fetchPage, options)) {
    for (const item of page.items) {
      yield item;
    }
  }
}

export type ZodSchemaOf<T> = ZodType<T>;
