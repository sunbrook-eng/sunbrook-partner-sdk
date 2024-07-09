# `@sunbrook-eng/commerce-backend` Review Routing

Public pull requests under `packages/edi-kit/` are reviewed by `@sunbrook-eng/commerce-backend` maintainers according to change area:

| Path Scope | Primary Reviewers | Required CI Checks |
|---|---|---|
| `packages/edi-kit/src/` | `@mchen-eng`, `@tnguyen-dot` | `ci/test-node20`, `ci/test-node22`, `ci/api-surface-check` |
| `packages/edi-kit/tests/` | `@mchen-eng`, `@tnguyen-dot` | `ci/test-node20`, `ci/test-node22` |
| `packages/edi-kit/docs/` | `@aibrahim-sb`, `@mchen-eng` | `ci/lint` |

## Pull Request Etiquette

- Keep one topic per pull request (avoid bundling unrelated EDI-856 segment docs with runtime parser refactors).
- Reference the triaged issue number in the PR description using `Fixes #<number>`.
- External partner PRs are welcome; CI runs automatically after a `@sunbrook-eng/commerce-backend` maintainer approves the workflow run.

## Docs & Sample Payloads

- When adding new EDI-856 or SSCC sample payloads under `packages/edi-kit/docs/samples/`, strip live partner IDs and verify segment counts before requesting review.
- Documentation PRs require one approval from `@sunbrook-eng/commerce-backend` and a green `ci/lint` check.
