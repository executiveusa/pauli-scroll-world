# 06 Approval

## Inputs
- Final candidate artifact
- Gauntlet report
- Source/evidence/rights files
- Publish manifest

## Job
Bind approval to the exact artifact hash/version and destination. Review truth, rights, privacy, taste, accessibility, platform policy, CTA, and rollback.

## Approval roles
- Truth/privacy reviewer
- Taste/brand reviewer
- Rights/policy reviewer where third-party material is used
- Human owner for public publish

## Output
`approval.yaml` with artifact ID/hash, destinations, approved caption/metadata, owner, timestamp, decision, and rollback.

## Human check
Required. No public publish without it.
