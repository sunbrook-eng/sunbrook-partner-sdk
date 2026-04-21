export interface ScopedAbortHandle {
  readonly controller: AbortController;
  readonly signal: AbortSignal;
}

export async function withScopedAbort<T>(
  fn: (handle: ScopedAbortHandle) => Promise<T>
): Promise<T> {
  const controller = new AbortController();
  try {
    return await fn({ controller, signal: controller.signal });
  } finally {
    if (!controller.signal.aborted) {
      controller.abort();
    }
  }
}
