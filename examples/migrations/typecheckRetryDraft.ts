import { existsSync } from "node:fs";
import { resolve } from "node:path";

export async function waitForCoreTypes(maxWaitMs = 15_000): Promise<void> {
  const target = resolve(process.cwd(), "../../packages/core/dist/index.d.ts");
  const deadline = Date.now() + maxWaitMs;
  while (Date.now() < deadline) {
    if (existsSync(target)) return;
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error(`Timed out waiting for ${target}`);
}
