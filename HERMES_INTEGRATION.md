# Hermes / Cosmos Integration Contract

## Role
Hermes is the orchestrator, scheduler, tool router, and evidence collector. Scroll Media holds the domain process and stable truth. Social Drops and Scroll World remain product engines.

## Hermes should gain thin skills
- `social-story-operator`: routes into this ICM and creates a run.
- `youtube-operator`: loads `_factory/references/youtube-operator.md` and platform adapter.
- `social-publisher`: validates exact approval + platform manifest before publish.
- `social-learning-loop`: pulls analytics and writes a learning receipt.

Do not copy the entire Scroll Media library into Hermes global context. Register skills that locate and load only the relevant contract.

## Existing Hermes primitives to use
- Skill registry for required governance skills
- Cron for scheduled draft/research/analytics jobs
- MCP/tool gateways for platform/provider adapters
- Parallel subagents for builder/critic work
- Runs/approval surface for consequential execution
- FAL gateway or direct provider adapter for generated media

## Required governance registrations
- Gauntlet before taste-bearing release
- Humanizer for audience-facing writing
- Exact-artifact human publish approval
- Rights/authenticity gate
- No secrets in workspace

## Cold walk test
Fresh Hermes session with no memory must:
1. open `AGENTS.md` and identify the current route in ≤3 reads;
2. explain the input/output/human gate of any stage;
3. create a run without modifying factory truth;
4. produce a draft without publishing;
5. find and enforce the Gauntlet + approval gates;
6. locate publish receipts and analytics;
7. explain rollback.
