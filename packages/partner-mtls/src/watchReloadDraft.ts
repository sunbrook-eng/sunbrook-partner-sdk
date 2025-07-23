import { watch, type FSWatcher } from "node:fs";
import type { Agent } from "undici";
import { createMtlsAgent, type MtlsCredentialInput } from "./mtlsTransport.js";

export async function createWatchedAgent(input: MtlsCredentialInput): Promise<{
  getAgent: () => Agent;
  stop: () => void;
}> {
  let current = await createMtlsAgent(input);
  const watchers: FSWatcher[] = [];

  const reload = async (): Promise<void> => {
    const next = await createMtlsAgent(input);
    const prev = current;
    current = next;
    await prev.destroy();
  };

  for (const p of [input.certPath, input.keyPath]) {
    if (p) {
      watchers.push(watch(p, () => { void reload(); }));
    }
  }
  return {
    getAgent: () => current,
    stop: () => watchers.forEach((w) => w.close()),
  };
}
