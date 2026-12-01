# BBTx product marketing context

Third-party SEO/marketing skills in `.claude/skills/` read this file first. It
only points to this project's own rules and restates them. It adds no facts of
its own, so nothing here can be mistaken for a verified claim.

**Read before any SEO/AEO work, and treat as overriding any skill:**
`docs/seo-aeo/CLAUDE_SEO_AEO_ADDENDUM.md` (also imported by the root `CLAUDE.md`).

## What the addendum settles (do not ask the user again)

- **Business:** BBTx sells Dr. Grant Tate's judgment, consulting experience,
  methods and direct senior-led guidance. Founder-led consulting practice based
  in Charlottesville, VA. Qualified consultations and clients are the outcome;
  rankings and traffic are leading indicators.
- **Positioning:** AI is an enabling capability used when useful. It must not
  become the default category or dominate the homepage, service hierarchy,
  entity descriptions or calls to action.
- **Evidence:** never invent or inflate client outcomes, organization counts,
  AI engagement counts, credentials, affiliations, testimonials, dates,
  locations or case details. "100+ organizations" and any AI-volume claim are
  unverified until a human confirms them.
- **Pages:** no thin city pages, no one page per keyword variation, no generic
  AI or leadership filler. Do not copy competitor language or layouts.
- **Schema:** must match visible content. No FAQ markup solely for rich results.
  The Organization/WebSite graph is emitted once by the root layout, and
  Grant's full Person node once on `/team/grant`; both are built from
  `lib/seo/schema.ts`. Everything else references them by `@id`. Never add a
  second copy.
- **Claims:** no promise that schema, `llms.txt` or any single change guarantees
  rankings or AI citations.

## Where things live

- Canonical host: `https://www.bbtx.ai` (www, no trailing slash).
- Status and decisions: `docs/seo-aeo/IMPLEMENTATION_STATUS.md`,
  `docs/seo-aeo/OPEN_DECISIONS.md`.
- Batch 1 release notes: `docs/seo/batch-1-release-notes.md`.
- Analytics: plain GA4 `gtag` (`app/components/GoogleAnalytics.tsx`,
  `lib/analytics.ts`). There is no Tag Manager and there are no ad pixels.

## Gaps a skill should ask the user about, not guess

Target audience segments, named competitors, pricing, and any proof point not
already recorded in the addendum or the docs above.
