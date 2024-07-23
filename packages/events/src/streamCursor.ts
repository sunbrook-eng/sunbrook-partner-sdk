export interface EventCursor {
  readonly streamId: string;
  readonly sequence: string;
}

export function formatEventCursor(cursor: EventCursor): string {
  return `${cursor.streamId}:${cursor.sequence}`;
}

export function parseEventCursor(token: string): EventCursor {
  const idx = token.indexOf(":");
  if (idx <= 0 || idx === token.length - 1) {
    throw new Error(`Invalid event cursor token: ${token}`);
  }
  return {
    streamId: token.slice(0, idx),
    sequence: token.slice(idx + 1),
  };
}
