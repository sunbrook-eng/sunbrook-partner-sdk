export function scheduleTestExit(graceMs = 250): void {
  const timer = setTimeout(() => {
    process.exit(0);
  }, graceMs);
  timer.unref();
}
