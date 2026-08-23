# YouTube Operator — Stable Doctrine

## Recommendation model
Optimize for viewer response, not a mythical hack. Use three buckets:
1. **Appeal** — when offered, do people choose to watch?
2. **Engagement** — once started, do they stay?
3. **Satisfaction** — did the experience feel worthwhile?

For Shorts specifically, track chose-to-view vs swiped away, average view duration, average percentage viewed, and satisfaction signals. Do not reduce strategy to one metric.

## Short-form editorial loop
- Keep the audience promise coherent.
- Test the first frame and first 1–3 seconds as a discrete unit.
- Diagnose retention drops by beat/timecode.
- Never bury the payoff in setup.
- Do not use generic mass-produced AI templates.
- Build titles around a truthful unresolved gap; do not reveal the payoff in the title.
- Treat subscribers as context; Shorts reach is heavily recommendation/feed-driven.

## Authenticity / reused content
YouTube monetization expects original/authentic value. Reused clips require significant original commentary, substantive modification, education, entertainment, or a clear new storyline. Monetization eligibility does not resolve copyright; rights review remains separate.

## API operator notes
`videos.insert` can upload a video and set title, description, tags, privacy, scheduled publish time, and synthetic-media disclosure. OAuth is required. Unverified API projects may be restricted to private uploads until audited. Store credentials outside the repo.

## Evidence rule
Never report a video as live until the platform returns a video ID/receipt and a verification step confirms the public/unlisted/private state intended by the manifest.
