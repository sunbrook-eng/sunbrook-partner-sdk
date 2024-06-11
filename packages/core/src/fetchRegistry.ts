let customFetch: typeof globalThis.fetch | undefined;

export function setGlobalFetch(fetchImpl: typeof globalThis.fetch): void {
  customFetch = fetchImpl;
}

export function resetGlobalFetch(): void {
  customFetch = undefined;
}

export function getEffectiveFetch(override?: typeof globalThis.fetch): typeof globalThis.fetch {
  return override ?? customFetch ?? globalThis.fetch;
}
