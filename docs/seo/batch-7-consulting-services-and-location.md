# SEO Batch 7: "Consulting Services", Charlottesville, and a few titles, descriptions and links

> **Update 2026-12-02.** Batch 7 shipped with the 2026-12-01 go-live (`main` at `85e7d07`), so the "not committed, pushed, merged or deployed" line below is out of date. Three rows below were superseded on 2026-12-02 (released that day) after Mel's meeting with Grant, because the claims they repeat changed: **row 7**, the AI Workflow description, is now "AI workflow design and coaching for professionals. In two private sessions, look at your whole job and where AI can help you use your strengths. $799."; **row 8**, the Digital Twin description, is now "A focused Digital Twin Assessment: two 60-minute sessions to build an initial Digital Twin of your organization and explore one question. $599."; **row 10**, the AI Integration sentence, now ends "looks at your whole job and where AI could help you use your strengths." The original rows stay as the decision record. See `docs/offerings/grant-meeting-update-2026-12-02.md`.

**Branch:** `next/offering-conversion` (local; **not committed, pushed, merged or deployed**) · **Date:** 2026-12-01
**Source:** OpenSEO report "Keyword Research: BBTx Page Implementation Map, Dec 1, 2026" (read in full, 18 proposals, checked against the branch), plus Search Console data pulled the same day. Approved by Mel as a *selective* batch, not a count to reach.

## What changed (before and after)

| # | Where | Before | After | Why |
|---|---|---|---|---|
| 1 | Nav label, desktop and mobile (`app/components/Nav.tsx`) | "Services" | **"Consulting Services"** (a new `display` field; `label` stays "Services" because it is the key the menus are looked up by) | Distinguishes consulting from the separate Coaching link. URL, structure and taxonomy unchanged |
| 2 | Footer column heading (`Footer.tsx`) | "Services" | **"Consulting Services"** | Matches the nav |
| 3 | Footer location line (`Footer.tsx`) | "Charlottesville, VA, USA" in `#999999` (2.85:1 on white) | **"Based in Charlottesville, Virginia"** in `#666666` (**5.74:1**, WCAG AA) | Geographic identity; readable. Same element, size and layout |
| 4 | About title and description (`app/about/layout.tsx`) | Title "About" (rendered "About \| BBTx"); description "…our AI consulting practice… since 1981." | Title **"About BBTx Consulting"** (absolute, so the brand is not repeated); description **"BBTx Consulting is a Charlottesville, Virginia consulting practice led by Dr. Grant Tate. Learn about our team and how we help leaders navigate change."** (151 chars) | A descriptive title for the second most-seen page; location in the description; **no "since 1981"**, nothing that implies BBTx was founded then |
| 5 | About hero (`app/about/page.tsx`) | One subtitle | Adds one sentence under it: **"Based in Charlottesville, Virginia, BBTx Consulting works with leaders and organizations on strategy, leadership, and change."** | Location in the visible copy, once, without a new section |
| 6 | Implementation & Change Support title (`layout.tsx`, also the OG title) | "Change Management & Implementation Support \| BBTx" | **"Change Management Consulting & Implementation Support \| BBTx"** (60 chars) | Carries the commercial phrase "change management consulting" and keeps "Implementation Support". The description and H1 are unchanged |
| 7 | AI Workflow Design & Coaching description (`lib/offerings/offerings.ts`) | "Two private working sessions to design one AI-supported workflow…" | **"AI workflow design and coaching for professionals. Examine one existing process, decide where AI helps, and leave with a plan to test. Two sessions, $799."** (154) | States the offer in the buyer's words; promises no automation; matches the page |
| 8 | Digital Twin Assessment description (`offerings.ts`) | "Two private sessions and a written summary that show how the important parts of your organization fit together and where to look closer. $599." | **"A focused Digital Twin Assessment: two private sessions and a written summary of how your organization's parts fit together and where to look closer. $599."** (155) | Names the product and "focused" (the entry point); same facts as the page; avoids the phrase "organizational assessment" so it does not compete with the service page |
| 9 | Organizational Assessment page (body copy, in the "Not sure where to begin?" paragraph) | One link (the AI readiness guide) | Adds **"For a focused first look, there is also the Digital Twin Assessment."** with a link to `/offerings/digital-twin-assessment` | Connects the broad service to its focused entry point |
| 10 | AI Integration & Innovation page (body copy, under "Typical Engagements") | No link to the offerings | Adds **"For an individual professional, AI Workflow Design & Coaching focuses on improving one existing workflow."** with a link to `/offerings/ai-workflow-design-coaching` | Same, for the other pair |

## Deliberately unchanged

- **AI Integration title** stays "AI Strategy & Adoption Consulting" (DEC-002 kept). Strategy, Leadership and Services-hub titles are untouched.
- **Held for Grant:** the Digital Twin comparison FAQ ("how is this different from a full organizational assessment?"); the Leadership Development link to Personal Assessment & Coaching (until Grant clarifies how that offer relates to individual coaching).
- **Skipped as marginal:** the Staying Relevant description and the Organizational Assessment description.
- **Separate editorial task:** links from Chaotic Confluence articles to Staying Relevant (the articles live in the database).
- **Organization structured data** is unchanged and already accurate: one node, name, short name, URL, logo, founder, `PostalAddress` Charlottesville / VA / US, **no street address** (the address is a home office; OPEN-011). No second node was added.
- Breadcrumbs ("Services"), the hub H1, the small "Services" label above each service H1, the "All services" link, the `/services` URL and every other title are unchanged. No offering page's layout, copy or prices changed.
- The "100+ organizations served" claim is **not edited here** (see the checklist).

## Test changes worth a look
- `tests/seo/service-pages.test.mjs`: the Implementation title is now pinned to the new wording. The DEC-002 guard that bars the generic term "management consulting" now ignores the specific phrase "change management consulting" (a service BBTx really provides), so the generic term stays barred.
- `tests/seo/guide-and-links.test.mjs`: the link checker now understands the dynamic `/offerings/<slug>` route, and the two new links are in the link plan.
- `tests/seo/consulting-services-batch.test.mjs` (new): pins the label, footer, About, titles, descriptions, links and what was held, and that the schema is untouched.

## Verification (2026-12-01)
- **Tests:** 198 of 198. **Typecheck:** clean. **Production build:** passed (57 of 57 pages).
- **Lint:** no new messages. The touched files carry the same lint messages as at HEAD (About 1, Footer 1, Nav 1, Organizational Assessment 5; all pre-existing and on lines not edited here).
- **Desktop nav** at 1024, 1280 and 1440 px, at the top of the page and scrolled: one row, at least 20 px between the logo, links and button, no overflow. The menu still opens with its 6 services, 5 engagement links and "All services".
- **Phone menu:** the label fits on one line at 390 and 768 px. At **320 px it wraps to two lines** ("Consulting / Services"); the chevron stays aligned, nothing overflows or overlaps, and the expanded list is intact.
- **Footer** at 320, 390, 768, 1280 and 1440 px: heading and location on one line, computed contrast 5.74:1, no overflow.
- **About** at five widths: no overflow; the hero and photo strip still fill the viewport.
- **Links:** both sit in body paragraphs (not FAQs), fit at 390 and 1440 px, and return 200.
- **Inquiry routing** still correct: AI Integration, Organizational Assessment and AI Workflow open the form on their own service.
- **Rendered metadata** checked for all four changed pages: titles, descriptions, canonicals and OG tags as listed above. Description lengths are within 70 to 155.

## Mel / Grant follow-through
See `docs/seo-aeo/GRANT_CONFIRMATION_LIST_2026-09-05.md` ("2026-12-01 additions"). In short: confirm the About sentence and its "four decades" wording; the "100+ organizations" claim is still unverified; the AI Workflow and Digital Twin descriptions inherit the offerings' unconfirmed scope (two sessions, written summary); the popup graphic ($799) remains a separate launch blocker and no image asset was touched.

## Rollback
Revert these files: `app/components/Nav.tsx`, `app/components/Footer.tsx`, `app/about/layout.tsx`, `app/about/page.tsx`, `app/services/implementation-support/layout.tsx`, `app/services/organizational-assessment/page.tsx`, `app/services/ai-integration/page.tsx`, and the two description lines in `lib/offerings/offerings.ts`; restore the three edited tests and delete `tests/seo/consulting-services-batch.test.mjs`. There is no URL, redirect or sitemap change to undo.
