import { afterEach, describe, expect, it } from "vitest";
import { startSseLoopbackHarness, writeFlushed, type SseHarnessHandle } from "./sseLoopbackHarness.js";

let activeHarness: SseHarnessHandle | undefined;

afterEach(async () => {
  if (activeHarness) {
    await activeHarness.close();
    activeHarness = undefined;
  }
});

async function readFirstEventId(url: string, lastEventId?: string): Promise<string> {
  const headers: Record<string, string> = {};
  if (lastEventId) headers["Last-Event-ID"] = lastEventId;
  const res = await fetch(url, { headers });
  const text = await res.text();
  const blocks = text.split("\n\n").filter((b) => b.trim().length > 0);
  let committed = lastEventId ?? "";
  for (const block of blocks) {
    if (!text.includes(`${block}\n\n`)) continue;
    const idLine = block.split("\n").find((line) => line.startsWith("id:"));
    if (idLine) committed = idLine.slice(3).trim();
  }
  return committed;
}

describe("SSE loopback reconnect contract", () => {
  it("commits Last-Event-ID after flushed frame and sends it on reconnect", async () => {
    activeHarness = await startSseLoopbackHarness(async (_req, res, attempt) => {
      if (attempt === 1) {
        await writeFlushed(res, "id: cur_00042\ndata: {\"ok\":true}\n\n");
        res.end();
        return;
      }
      await writeFlushed(res, "id: cur_00043\ndata: {\"ok\":true}\n\n");
      res.end();
    });
    const cursor1 = await readFirstEventId(activeHarness.baseUrl);
    expect(cursor1).toBe("cur_00042");
    const cursor2 = await readFirstEventId(activeHarness.baseUrl, cursor1);
    expect(cursor2).toBe("cur_00043");
    expect(activeHarness.seenLastEventIds).toEqual(["", "cur_00042"]);
  });

  it("preserves prior cursor when stream terminates mid-frame without blank line", async () => {
    activeHarness = await startSseLoopbackHarness(async (_req, res) => {
      await writeFlushed(res, "id: cur_00099\ndata: partial");
      res.end();
    });
    const committed = await readFirstEventId(activeHarness.baseUrl, "cur_00042");
    expect(committed).toBe("cur_00042");
  });
});
