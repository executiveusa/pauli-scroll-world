# 05 Gauntlet

## Inputs
- Actual rendered artifact
- Named, fetchable, comparable benchmark
- Acceptance metrics from strategy

## Job
Run independent builder/critic loops. The critic has fresh context, compares actual outputs blind where possible, and chooses which is better. Never grade by self-authored vibes. Never stop at a fixed round count.

## Required comparisons for short-form
- first-frame / first-2-second stopping power
- story clarity without relying on caption text alone
- tension / information-gap continuity
- payoff strength
- pacing and dead time
- audio/caption legibility
- originality / brand distinctiveness
- CTA interference with the story
- mobile rendering

## Output
`gauntlet-report.md` with bar, rounds, biggest gaps, evidence, and winner.

## Human check
Human may stop the loop, but builder never self-approves.
