export interface ReplayCliArgs {
  readonly afterCursor?: string;
  readonly windowStartIso?: string;
  readonly pageSize?: number;
  readonly endpoint: string;
}

export function buildV2ReplayArgv(opts: ReplayCliArgs): string[] {
  if (!opts.afterCursor && !opts.windowStartIso) {
    throw new Error("Provide either afterCursor or windowStartIso for v2 replay");
  }
  const pageSize = Math.min(Math.max(opts.pageSize ?? 100, 1), 200);
  const argv = ["sunbrook-webhook-replay", "--endpoint", opts.endpoint, "--page-size", String(pageSize)];
  if (opts.afterCursor) {
    argv.push("--after-cursor", opts.afterCursor);
  } else if (opts.windowStartIso) {
    argv.push("--window-start", opts.windowStartIso);
  }
  return argv;
}

export function computeBootstrapWindowStart(lastEventIso: string, overlapSec = 60): string {
  const ms = Date.parse(lastEventIso);
  if (Number.isNaN(ms)) {
    throw new Error(`Invalid ISO timestamp: ${lastEventIso}`);
  }
  return new Date(ms - overlapSec * 1000).toISOString();
}
