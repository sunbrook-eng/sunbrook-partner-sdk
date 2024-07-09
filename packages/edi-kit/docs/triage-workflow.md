# Public Issue Triage Workflow (`@sunbrook/edi-kit`)

## Triage Cadence

Maintainers in `@sunbrook-eng/commerce-backend` triage new public issues twice a week (Tuesday and Thursday mornings, US Central time). Issues are categorized using repository labels so partner engineering teams can track status openly:

- `bug`: reproducible parsing or type defect with a minimal X12/EDI-856 sample.
- `question`: usage, schema mapping, or partner onboarding clarification.
- `enhancement`: new segment helper, serializer, or validation option request.
- `documentation`: missing guide, sample payload, or API reference note.

## Triage Lifecycle

1. **Intake:** Verify package version (`@sunbrook/edi-kit`), Node runtime (`20.x` or `22.x`), and sanitized reproduction input.
2. **Verification:** Confirm the issue reproduces against the latest published `v1.x` release on npm.
3. **Assignment:** Route parser code fixes to `edi-kit` maintainers and documentation updates to the docs queue.
4. **Resolution:** Link the merged fix PR and note which minor or patch release carries the change.

## Reproducible Sample Payloads

Attach minimal 10–30 segment EDI-856 snippets using generic ISA/GS sender codes (such as `SENDER01` / `RECEIVER01`) and redacted API tokens so maintainers can run the repro locally without live gateway secrets.
