# 07 Publish

## Inputs
- Human-approved artifact + approval manifest
- Platform credentials through secret storage
- `_factory/references/platform-publishing.md`

## Job
Publish or schedule platform-native variants. Publishing adapters must preserve per-platform consent/audit requirements and return receipts.

## Preferred architecture
Use native platform APIs or an approved multi-platform publisher; keep the campaign manifest provider-neutral. Hermes may schedule/run jobs, but publishing remains gated by bound human approval.

## Outputs
- `publish-receipts/<platform>.json`
- `live-links.md`
- failure/retry record

## Human check
Verify public artifact, metadata, CTA destination, crop/captions, and rollback path.
