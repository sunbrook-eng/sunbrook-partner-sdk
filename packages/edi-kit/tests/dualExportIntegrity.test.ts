import { existsSync } from "node:fs";
import { createRequire } from "node:module";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import * as sourceApi from "../src/x12Envelope.js";
import * as isaApi from "../src/isaHeaderParser.js";

const DIST_ESM = resolve(__dirname, "../dist/index.mjs");
const DIST_CJS = resolve(__dirname, "../dist/index.cjs");

describe("edi-kit dual export surface", () => {
  it("exports core envelope and ISA helpers from TypeScript source", () => {
    expect(typeof sourceApi.tokenizeX12Envelope).toBe("function");
    expect(typeof sourceApi.detectX12Delimiters).toBe("function");
    expect(typeof isaApi.parseIsaHeader).toBe("function");
    expect(typeof isaApi.splitRepeatedElement).toBe("function");
  });

  it("matches named exports across built ESM and CJS bundles when post-build flag is set", async () => {
    if (process.env.EDI_KIT_VERIFY_DIST !== "1") {
      return;
    }
    expect(existsSync(DIST_ESM)).toBe(true);
    expect(existsSync(DIST_CJS)).toBe(true);
    const esmMod = await import(DIST_ESM);
    const req = createRequire(import.meta.url);
    const cjsMod = req(DIST_CJS);
    const esmKeys = Object.keys(esmMod).filter((k) => k !== "default").sort();
    const cjsKeys = Object.keys(cjsMod).filter((k) => k !== "__esModule" && k !== "default").sort();
    expect(cjsKeys).toEqual(esmKeys);
  });
});
