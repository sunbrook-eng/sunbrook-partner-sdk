import { watch, type FSWatcher } from "node:fs";
import { dirname } from "node:path";

export interface WatchCertDirectoryOptions {
  readonly certPath: string;
  readonly debounceMs?: number;
  readonly onTrigger: () => Promise<void> | void;
  readonly onError?: (err: unknown) => void;
}

export function watchCertDirectory(opts: WatchCertDirectoryOptions): () => void {
  const dir = dirname(opts.certPath);
  const debounceMs = opts.debounceMs ?? 250;
  let timer: ReturnType<typeof setTimeout> | undefined;
  let closed = false;

  const schedule = (): void => {
    if (closed) return;
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => {
      timer = undefined;
      if (closed) return;
      Promise.resolve(opts.onTrigger()).catch((err) => {
        opts.onError?.(err);
      });
    }, debounceMs);
    timer.unref();
  };

  const watcher: FSWatcher = watch(dir, (_eventType, filename) => {
    if (!filename || filename === "..data" || opts.certPath.endsWith(filename)) {
      schedule();
    }
  });
  watcher.on("error", (err) => opts.onError?.(err));

  return () => {
    closed = true;
    if (timer) clearTimeout(timer);
    watcher.close();
  };
}
