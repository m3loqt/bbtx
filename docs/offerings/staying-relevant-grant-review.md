# Staying Relevant in an AI-Driven World: review checklist for Grant and Mel

> **Update 2026-12-02. Read this first; the text below is kept unchanged as decision history.**
> - **Live vs dev.** The page below has been live since the 2026-12-01 go-live, so the "Status" paragraph ("exist only on the local branch… Nothing is published") is out of date. Mel's revisions from his meeting with Grant were released on 2026-12-02. Full list: `docs/offerings/grant-meeting-update-2026-12-02.md`.
> - **Date and format.** The date and time (February 18, 2027, 11:00 AM ET), the $99-per-participant price, the 90-minute **online** format, the guided exercise and the personal action plan now come from Mel's meeting with Grant. "UNCONFIRMED" below should be read as "supplied by Mel; Grant has not seen the page". Open items 1, 2 and 4 are partly answered (format and what participants leave with).
> - **Headline.** Now "Make your expertise count in an AI-driven world." Open item 7 (the popup graphic) is **closed again**: the graphic was re-set to the new headline on 2026-12-02 (both `public/promo/engagement-01-staying-relevant.webp` files).
> - **Opening and analysis.** The opening is now two paragraphs. In the analysis table above, the sentence saying what the written plan contains ("where to focus, what to develop, and how to communicate the value you bring") was **removed**: it came from the 2026-12-01 draft, not the page published on 2026-11-27.
> - **New open items.** Can someone book the Personal Relevance Analysis without attending the workshop? What does the written professional positioning plan contain?

**INTERNAL. Not part of the website.** Prepared 2026-12-01 and updated the same day after Mel's focused refinement.

**Status.** The page changes exist only on the local branch `next/offering-conversion`. Nothing is published: the live page at `/offerings/staying-relevant` is still the old one. Do not merge or deploy this branch until the items below are answered. (The branch also carries the Digital Twin, Personal Assessment and AI Workflow pages, which wait for Grant too.)

**What the page now says.** Two offers, clearly distinct. The **workshop** is a 90-minute group session for $99 per person in which participants examine their own role, identify what AI may change in it, and begin deciding where to focus their development. The **Personal Relevance Analysis** is a deeper look at one person's own role, for $599: how changing technology may affect it, where their experience remains valuable, and how to strengthen their professional positioning. Nothing on the page is verified by Grant.

## Confirm first: the workshop date and time (UNCONFIRMED)

The strip shows **February 18, 2027, at 11:00 AM ET**. That date and time come from Mel's recollection of an earlier discussion (2026-12-01); they are in no document in the repository and **have not been confirmed against Grant's latest decision.**
- It appears in **one place** on the page (the strip) and in **one line** of code: `WORKSHOP_WHEN` in `lib/offerings/offerings.ts`, marked UNCONFIRMED. If it differs, change that one line.
- The Services menu card says "Upcoming workshop" (`lib/offerings/menu-links.ts`). That is accurate only once the date is confirmed. Rename it to "Workshop" if the date is not final.
- **Registration is not operational.** The button stays "Ask About the Next Workshop" and opens an inquiry. The strip says "Sending an inquiry does not reserve a place", and the last FAQ says asking "does not register you for it or hold a place". When registration exists, change the button and remove those two lines.

## What changed in this refinement (please proofread)

| Where | Now | Was (existing copy) |
|---|---|---|
| Strip, workshop row | "A 90-minute group session on February 18, 2027, at 11:00 AM ET. Sending an inquiry does not reserve a place." | "…The next date is not set yet." |
| Strip, analysis row | "A deeper look at your own role: two private, 90-minute sessions and a written professional positioning plan." | "Two private, 90-minute sessions and a written…" |
| Workshop, third paragraph | "You'll examine your own role, identify what AI may change in it, and begin deciding where to focus your time and development." | "You'll have an opportunity to examine your own role and begin identifying where to focus your time and development." |
| Analysis kicker | "Want a Deeper Look at Your Own Role?" | "Prefer to Work Through It Privately?" (it made the analysis sound like a privacy option) |
| Analysis introduction | New first paragraph: "The workshop looks at how AI is changing professional work. The analysis looks at yours: the role you hold, the experience you've built, and how changing technology may affect both." Second paragraph kept, with "where your experience gives you an advantage" changed to "where your experience remains valuable" | Three paragraphs; the third ("We'll help you identify opportunities to strengthen your position, develop useful capabilities, and communicate the value you bring.") is folded into the plan line below |
| Analysis, four lines | Same four, each with one sentence: sessions built around your own role, career and circumstances; a look at the role as a whole; which parts of the role AI may change and which rely more on experience, relationships and judgment; a written plan for strengthening your professional position (where to focus, what to develop, how to communicate your value). The third title now says **"analysis"**, not "assessment" | Four plain lines; the third said "An assessment of how AI may affect your work" |
| FAQ on the difference | "…goes deeper into your own role, with two private, 90-minute sessions…" | "…goes further, with two private…" |
| Last FAQ | "Asking about the workshop does not register you for it or hold a place." | "…does not register you for it." |
| About Dr. Grant Tate card | Moved to just after the opening, before either offer, so it supports both. Same approved card, photo and sentence; not duplicated | It sat above the workshop price |

**Unchanged on purpose:** the title, tagline, hero, metadata ($99 and $599), the opening, the workshop's first two paragraphs and "What We'll Cover", the analysis's closing line, both prices, both button labels, the other four FAQs. No red band, no cards, no testimonials, no workbook, completed assessment or exercise.

## Differentiation from Personal Assessment & Coaching

The Personal Assessment & Coaching page is about behavioural tendencies, motivation and individual development. The Personal Relevance Analysis page is about how changing technology may affect a person's professional role, where their experience remains valuable, and how to strengthen their future professional positioning. The analysis copy now avoids the other offer's words ("assessment", "behaviour", "motivation", "strengths", "coaching"), and a test guards that. Please confirm this is the line Grant wants drawn.

## Open items (nothing on the page answers these)

| # | Question | Who | Where it matters |
|---|---|---|---|
| 1 | **Is February 18, 2027, 11:00 AM ET Grant's latest decision?** | Grant / Mel | The strip; the menu card label |
| 2 | **Format**: online or in person, where, group size or capacity, and how a place will be held once registration exists. | Grant | Not stated anywhere. The page cannot say whether someone is in a room with strangers or peers |
| 3 | **Who leads** the workshop and the analysis? | Grant | The card now sits after the opening and says only who is behind BBTx. Confirm whether Grant leads both |
| 4 | **What participants actually leave with.** Existing copy says "a starting plan for what to do next" (workshop) and "begin developing a practical plan" (FAQ). No workbook, completed assessment or exercise is promised. If Grant has one, it can be said once confirmed | Grant | Workshop closing line; the FAQ on what is covered |
| 5 | **Grant's Staying Relevant materials** were not available to the writer (none are in the repository). Please send them so the takeaway and analysis wording can be aligned | Mel / Grant | Workshop and analysis copy |
| 6 | **Analysis**: are two 90-minute sessions and $599 right (working assumptions), and is it **available now**, alongside the workshop? If yes, its button can become "Request a Personal Relevance Analysis" | Grant | Strip; the analysis section; its button |
| 7 | ~~The lead popup graphic~~ **Resolved 2026-12-01.** Mel's regenerated banner prints "From $99", the page tagline (set in title case: "Make your Experience count in an AI-Driven World") and **no date**. Not patched. | Mel | Nothing to do. If the price or headline on the graphic changes, update `price` and `alt` for that slide in `lib/promo/engagements.ts` and the `printed` map in `tests/promo/engagements-popup.test.mjs` |
| 8 | Should the $99 be **credited toward the $599** if someone moves from the workshop to the analysis? | Grant | An offer idea only. Not on the page and not invented |

## Things to know

- **Nothing in the page copy is Grant-verified.** Most of it is existing site copy, not necessarily Grant's own writing; the changes above are new proposed language.
- **No proof of results** (testimonials, outcomes, numbers) was added.
- **Scarcity.** None is shown beyond the one date. Do not add capacity or "limited places" language unless it is real.
