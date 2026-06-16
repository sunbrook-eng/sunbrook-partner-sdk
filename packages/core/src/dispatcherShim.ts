export type AnyDispatcher = unknown;

export function attachDispatcher(init: RequestInit, dispatcher?: AnyDispatcher): RequestInit {
  if (!dispatcher) {
    return init;
  }
  return { ...init, dispatcher } as RequestInit;
}
