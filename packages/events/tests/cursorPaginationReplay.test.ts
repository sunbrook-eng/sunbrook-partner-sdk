import { describe, expect, it } from "vitest";

interface EventPage {
  readonly items: readonly { id: string; topic: string }[];
  readonly nextCursor?: string;
}

async function collectUniquePages(
  fetchPage: (cursor?: string) => Promise<EventPage>
): Promise<string[]> {
  const seen = new Set<string>();
  const ordered: string[] = [];
  let cursor: string | undefined;
  while (true) {
    const page = await fetchPage(cursor);
    for (const item of page.items) {
      if (!seen.has(item.id)) {
        seen.add(item.id);
        ordered.push(item.id);
      }
    }
    if (!page.nextCursor) {
      break;
    }
    cursor = page.nextCursor;
  }
  return ordered;
}

describe("@sunbrook/events v2.2.0 cursor pagination replay", () => {
  it("walks opaque cursor pages and deduplicates boundary overlap items", async () => {
    const pages: Record<string, EventPage> = {
      START: {
        items: [{ id: "evt_1", topic: "order.created" }, { id: "evt_2", topic: "order.updated" }],
        nextCursor: "cur_p2",
      },
      cur_p2: {
        items: [{ id: "evt_2", topic: "order.updated" }, { id: "evt_3", topic: "shipment.dispatched" }],
      },
    };
    const ids = await collectUniquePages(async (c) => pages[c ?? "START"]!);
    expect(ids).toEqual(["evt_1", "evt_2", "evt_3"]);
  });
});
