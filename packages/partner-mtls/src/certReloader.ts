import { createSecureContext } from "node:tls";
import { Agent } from "undici";
import {
  buildTlsConnectOptions,
  loadPemCredentials,
  type LoadedMtlsCredentials,
  type MtlsCredentialInput,
} from "./mtlsTransport.js";

export interface ReloadableMtlsOptions extends MtlsCredentialInput {
  readonly drainTimeoutMs?: number;
  readonly onReloadError?: (err: unknown) => void;
}

export class ReloadableMtlsAgent {
  private current: Agent;
  private readonly opts: ReloadableMtlsOptions;
  private reloadInFlight: Promise<boolean> | null = null;

  private constructor(initial: Agent, opts: ReloadableMtlsOptions) {
    this.current = initial;
    this.opts = opts;
  }

  static async create(opts: ReloadableMtlsOptions): Promise<ReloadableMtlsAgent> {
    const creds = await loadPemCredentials(opts);
    validateKeyPairMatch(creds);
    const agent = buildAgent(creds, opts);
    return new ReloadableMtlsAgent(agent, opts);
  }

  get dispatcher(): Agent {
    return this.current;
  }

  async reload(): Promise<boolean> {
    if (this.reloadInFlight) return this.reloadInFlight;
    this.reloadInFlight = this.doReload().finally(() => {
      this.reloadInFlight = null;
    });
    return this.reloadInFlight;
  }

  private async doReload(): Promise<boolean> {
    try {
      const creds = await loadPemCredentials(this.opts);
      validateKeyPairMatch(creds);
      const next = buildAgent(creds, this.opts);
      const prev = this.current;
      this.current = next;
      void drainAgent(prev, this.opts.drainTimeoutMs ?? 15_000);
      return true;
    } catch (err) {
      this.opts.onReloadError?.(err);
      return false;
    }
  }

  async close(): Promise<void> {
    await this.current.close();
  }
}

function validateKeyPairMatch(creds: LoadedMtlsCredentials): void {
  createSecureContext(buildTlsConnectOptions(creds));
}

function buildAgent(creds: LoadedMtlsCredentials, opts: ReloadableMtlsOptions): Agent {
  return new Agent({
    keepAliveTimeout: opts.keepAliveTimeoutMs ?? 30_000,
    connect: buildTlsConnectOptions(creds),
  });
}

async function drainAgent(agent: Agent, timeoutMs: number): Promise<void> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    await Promise.race([
      agent.close(),
      new Promise<void>((resolve) => {
        timer = setTimeout(() => resolve(), timeoutMs);
        timer.unref();
      }),
    ]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}
