# Scroll Media — Agent Entry

## Identity
This repository is the ICM control library for Scroll Media: story strategy, short-form video, Interactive Social Drops, scroll experiences, publishing, and learning.

## Read order
1. Read `CONTEXT.md`.
2. Read only the `CONTEXT.md` for the stage you are executing.
3. Load only the references and manifests named by that stage.
4. Never load the whole repository into context unless auditing structure.

## Routes
- New campaign / offer / audience decision → `01_strategy/`
- Find or verify source material → `02_source/`
- Turn source material into a story → `03_story/`
- Render video / Drop / scroll experience → `04_production/`
- Independent quality comparison → `05_gauntlet/`
- Truth, rights, taste, privacy, publish approval → `06_approval/`
- Platform-specific scheduling / publishing → `07_publish/`
- Analytics, retention, conversion, lessons → `08_learn/`
- Stable methods, platform rules, provider contracts → `_factory/`
- Sellable output recipes → `products/`

## Hard laws
- Outcome before content. Every run names one audience, one desired outcome, and one primary CTA.
- Story before polish. A weak story is never rescued with effects.
- Copy the engine, not another creator's skin.
- Default to owned, licensed, permissioned, public-domain, or generated media.
- Builder cannot approve itself. Gauntlet criticism uses fresh context and a real comparison bar.
- Human approval is required before any public publish or consequential external action.
- Writing must pass the configured Humanizer skill before final taste review; if Humanizer is unavailable, flag the dependency rather than pretending it ran.
- Never mass-produce interchangeable content. Every artifact must add original narrative, perspective, evidence, or utility.
- No secrets in manifests, logs, prompts, screenshots, commits, or public artifacts.
- No claim of "published", "live", "viral", or "verified" without evidence.

## Canonical systems
- `executiveusa/social-media-template` = Interactive Social Drops renderer/product.
- `executiveusa/pauli-scroll-world` = Scroll Media ICM + immersive experience factory.
- `executiveusa/pauli-hermes-agent` = Hermes/Cosmos orchestrator and scheduled operator.

## Release condition
A run advances to publish only when the approval manifest is bound to the exact artifact, the Gauntlet evidence exists, rights/truth checks pass, rollback is recorded, and a human owner approves.
