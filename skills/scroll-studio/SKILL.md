---
name: scroll-studio
description: Route and govern premium scroll-driven web builds across Scroll World and ScrollCraft. Use for immersive landing pages, scroll storytelling, continuous world flights, scroll-scrubbed video, premium editorial motion, uniqueness checks, and verification.
---

# Scroll Studio

Scroll Studio is the orchestration layer for this repository. It does not replace either upstream engine.

- `skills/scroll-world/` owns generated continuous-world flights, seam-locked scene chains, Higgsfield/Codex asset generation, portrait chains, and the portable scrub engine.
- `upstream/scroll-craft/plugins/nateherk-design/skills/scrollcraft/` owns page grammar selection, feeling curves, signature interactions, fingerprint uniqueness, design taste rules, preflight tooling, and browser verification.

## Locked Scroll Media audience engine

For social, campaign, fundraising, product, recruiting, sales, and other audience-facing media, use `references/audience-engine.md` as the canonical adaptation contract.

**Core story contract:** `HOOK → TENSION → PAYOFF → ACTION`.

Do not create separate disconnected content systems for Gen Z, adult consumer, professional/B2B, nonprofit, or small-business audiences. Keep the same underlying story engine and change tempo, evidence density, visual treatment, cultural vocabulary, platform packaging, and CTA as defined in the locked reference. Do not fork the core engine without an explicit versioned decision.

## Non-negotiable order

1. Inspect the existing site/repo before changing anything.
2. Define outcome, audience, conversion action, brand constraints, asset budget, performance budget, and proof required.
3. Run ScrollCraft planning first: feeling curve, page grammar, signature move, engineered peak, fingerprint gate.
4. Choose one execution route below.
5. Build one verifiable vertical slice before generating the full asset set.
6. Run automated verification and human visual review before release.
7. Preserve rollback and upstream attribution.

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
- rollback path is recorded.

## Upstream handling

`scroll-craft` is pinned as a git submodule under `upstream/scroll-craft`. Do not edit upstream files for project-specific changes. Extend behavior in this repository. When updating upstream, review its changelog and verification rules before advancing the pinned commit.

See `references/workflows.md` for reusable commercial workflows and `references/audience-engine.md` for the locked audience adaptation engine.
