# Contributing to Guides and Code Snippets

All partner guides live under `docs/guides/` and standalone TypeScript examples live under `examples/snippets/`. Every PR touching either directory runs `ci/lint` (markdownlint + `lychee` link check) and `tsc --noEmit`.

## Running Link Checks Locally

GitHub-hosted runners share outbound IPs and occasionally trigger HTTP `429` responses from `developer.mozilla.org` or `nodejs.org`. Use bounded concurrency and retries when checking external links:

```bash
lychee --max-concurrency 4 --max-retries 3 --retry-wait-time 5 --accept 200,204,429 "docs/guides/**/*.md"
```

For fast local iteration on relative paths and heading anchors without hitting external hosts:

```bash
lychee --offline "docs/guides/**/*.md"
```

## Verifying TypeScript Snippets

Build workspace packages first so declaration files exist under `packages/*/dist/`, then typecheck snippets:

```bash
pnpm -r build && pnpm exec tsc --noEmit -p examples/snippets/tsconfig.json
```

Keep snippets self-contained, use explicit example keys like `whsec_example_local_only`, and avoid external cloud SDK dependencies unless already declared in the workspace.
