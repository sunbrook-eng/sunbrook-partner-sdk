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
    createSecureContext(buildTlsConnectOptions(creds));
    return new ReloadableMtlsAgent(new Agent({ keepAliveTimeout: opts.keepAliveTimeoutMs ?? 30_000, connect: buildTlsConnectOptions(creds) }), opts);
  }

  get dispatcher(): Agent {
    return this.current;
  }

  async reload(): Promise<boolean> {
    if (this.reloadInFlight) return this.reloadInFlight;
    this.reloadInFlight = (async () => {
      try {
        const creds: LoadedMtlsCredentials = await loadPemCredentials(this.opts);
        createSecureContext(buildTlsConnectOptions(creds));
        const next = new Agent({ keepAliveTimeout: this.opts.keepAliveTimeoutMs ?? 30_000, connect: buildTlsConnectOptions(creds) });
        const prev = this.current;
        this.current = next;
        void prev.close();
        return true;
      } catch (err) {
        this.opts.onReloadError?.(err);
        return false;
      }
    })().finally(() => {
      this.reloadInFlight = null;
    });
    return this.reloadInFlight;
  }

  async close(): Promise<void> {
    await this.current.close();
  }
}
