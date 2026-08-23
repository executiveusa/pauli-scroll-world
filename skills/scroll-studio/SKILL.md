---
name: scroll-studio
description: Route and govern premium scroll-driven web builds across Scroll World and ScrollCraft, plus Scroll Media story-to-action workflows. Use for immersive landing pages, scroll storytelling, continuous world flights, scroll-scrubbed video, premium editorial motion, short-form story systems, uniqueness checks, and verification.
---

# Scroll Studio

Scroll Studio is the orchestration layer for this repository. It does not replace either upstream engine.

- `skills/scroll-world/` owns generated continuous-world flights, seam-locked scene chains, Higgsfield/Codex asset generation, portrait chains, and the portable scrub engine.
- `upstream/scroll-craft/plugins/nateherk-design/skills/scrollcraft/` owns page grammar selection, feeling curves, signature interactions, fingerprint uniqueness, design taste rules, preflight tooling, and browser verification.
- Root `AGENTS.md` + `CONTEXT.md` own the Scroll Media ICM operating system for strategy → source → story → production → gauntlet → approval → publish → learn.

## Cold-agent entry rule

For any social, campaign, fundraising, recruiting, product, sales, publishing, or learning request, read root `AGENTS.md`, then root `CONTEXT.md`, then only the `CONTEXT.md` for the current stage. Do not load the entire repository unless performing an architecture audit.

## Locked Scroll Media audience engine

For social, campaign, fundraising, product, recruiting, sales, and other audience-facing media, use `references/audience-engine.md` as the canonical adaptation contract.

**Core story contract:** `HOOK → TENSION → PAYOFF → ACTION`.

Do not create separate disconnected content systems for Gen Z, adult consumer, professional/B2B, nonprofit, or small-business audiences. Keep the same underlying story engine and change tempo, evidence density, visual treatment, cultural vocabulary, platform packaging, and CTA as defined in the locked reference. Do not fork the core engine without an explicit versioned decision.

## Non-negotiable order

1. Inspect the existing site/repo before changing anything.
2. Define outcome, audience, conversion action, brand constraints, asset budget, performance budget, and proof required.
3. For media/campaign work, enter the ICM stage pipeline before production.
4. For premium scroll work, run ScrollCraft planning first: feeling curve, page grammar, signature move, engineered peak, fingerprint gate.
5. Choose one execution route below.
6. Build one verifiable vertical slice before generating the full asset set.
7. Run automated verification and independent Gauntlet review before release.
8. Require exact-artifact human approval before public publishing.
9. Preserve rollback and upstream attribution.

## Route selection

### Route A — Craft
Use ScrollCraft only when the site can reach the desired experience with existing photography/video, typography, CSS/JS motion, rails, pinned sections, or generated assets that do not require a continuous world-flight chain.

Best for: client sites, editorial storytelling, product launches, fundraising pages, recruiting, portfolios, campaign microsites.

### Route B — World
Use Scroll World when the concept specifically requires one connected camera flight through generated scenes with frame-locked transitions and optional native portrait rendering.

Best for: experiential brand worlds, place-based storytelling, museums, tourism, fictional IP, immersive nonprofit stories, interactive campaign worlds.

### Route C — Hybrid
Default premium route when both are justified.

1. ScrollCraft defines narrative grammar, feeling curve, uniqueness fingerprint, typography, spacing, color, peak, and verification gates.
2. Scroll World generates only the acts that benefit from continuous world-flight media.
3. ScrollCraft's broader interaction system handles the rest of the page and verifies the completed experience.
4. Do not force every act into generated video. Spend asset budget on the engineered peak.

### Route D — Story-to-Action
Use the root Scroll Media ICM when the desired result is a Short/Reel/social story, Interactive Drop, CTA, publishing workflow, or analytics learning loop.

1. Enter through `AGENTS.md`.
2. Run `01_strategy` through `08_learn` as applicable.
3. Use `executiveusa/social-media-template` as the canonical Interactive Social Drops renderer/product.
4. Treat Fal, native platform APIs, and multi-platform publishers as swappable providers behind contracts.
5. Stop at `06_approval` until a human binds approval to the exact artifact.

## Proof gates

A build is not complete because it renders or deploys. Require evidence for:

- no dead scroll;
- critical copy reaches full readable opacity;
- acceptable contrast over moving media;
- videos decode and scrub rather than sticking on poster frames;
- mobile has an intentional experience, not an accidental crop;
- the page differs from prior builds at the ScrollCraft fingerprint gate;
- the primary CTA works;
- reduced-motion behavior exists;
- no secrets are committed;
- rollback path is recorded;
- for social media, Gauntlet evidence exists and the publish approval is bound to the exact artifact;
- for live posts, platform receipts and verification exist before claiming success.

## Upstream handling

`scroll-craft` is pinned as a git submodule under `upstream/scroll-craft`. Do not edit upstream files for project-specific changes. Extend behavior in this repository. When updating upstream, review its changelog and verification rules before advancing the pinned commit.

See `references/workflows.md` for reusable commercial workflows, `references/audience-engine.md` for the locked audience adaptation engine, and root `AGENTS.md` for the Scroll Media ICM walk test.
