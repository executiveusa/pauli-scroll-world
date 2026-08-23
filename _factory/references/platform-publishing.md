# Platform Publishing Contracts

## YouTube
Use the YouTube Data API upload flow when direct API publishing is required. Bind title/description/tags/privacy/publish time to the exact approved artifact. Respect project verification/audit requirements.

## TikTok
Use the Content Posting API when direct posting is required. Query creator info, preserve the user's metadata/control requirements, initialize the post, upload/export media, and poll status. Unaudited clients may be restricted to private posts. Explicit user consent is part of the flow.

## Facebook / Instagram
Use approved Meta publishing APIs or a connected publisher. Do not hard-code tokens into campaign data. Verify Page/account permissions and media requirements at execution time because platform contracts change.

## Multi-platform publisher
A connected service such as Metricool/other approved publisher may replace individual adapters for scheduling and analytics. The Scroll Media manifest remains provider-neutral so the publisher can be swapped without rewriting creative logic.

## ChatGPT vs Hermes scheduling
- ChatGPT Automations: trigger briefs, reminders, scheduled research/checks, and draft-generation prompts inside ChatGPT.
- Hermes cron: run unattended deterministic/social workflows and deliver results to configured channels.
- Public posting: only after a human-bound approval artifact exists, regardless of scheduler.
