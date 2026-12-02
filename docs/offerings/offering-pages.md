# Offering pages (`/offerings/<slug>`)

**Status (updated 2026-12-02).** The four pages are **live** at `www.bbtx.ai`. The 2026-11-27 pages went out with the popup; the 2026-12-01 conversion pass went live when `main` was fast-forwarded to `85e7d07`. A **further revision from Mel's meeting with Grant was released on 2026-12-02** (release commits in `git log`). Each page below says what the 2026-12-01 pass had and what the 2026-12-02 release changed. The revision's full change list, the promises still waiting on Grant and the questions for him are in `docs/offerings/grant-meeting-update-2026-12-02.md`.

Four short pages, one per focused engagement, in the white theme with the existing site nav and footer and a full-bleed image across the top.

| Address | Page | Price(s) |
|---|---|---|
| `/offerings/digital-twin-assessment` | Digital Twin Assessment | $599 |
| `/offerings/personal-assessment-coaching` | Personal Assessment & Coaching | $599 |
| `/offerings/ai-workflow-design-coaching` | AI Workflow Design & Coaching | $799 |
| `/offerings/staying-relevant` | Staying Relevant in an AI-Driven World | $99 workshop, $599 private analysis |

Any other address under `/offerings` is a 404. There is no `/offerings` index page and nothing in the nav or footer links to these pages yet; the popup's slides are the way in for now.

## Facts that still need Grant

These came with the original copy and are not decided by the code. The 2026-12-02 meeting settled part of them (see the handoff):

1. **Which personal assessments** BBTx will include on Personal Assessment & Coaching. *Partly settled:* Grant named three (DISC, 12 Driving Forces, Acumen Capacity Index) and described four areas; the fourth instrument's name is unconfirmed and not on the page.
2. **Whether the Digital Twin engagement includes a particular model, or only written findings.** *Partly settled:* by the end of the second session the client can have an initial Digital Twin, and Dr. Grant Tate personally reviews and finalizes the findings. Whether the findings arrive separately or as part of the Twin is open.
3. **Whether the private Personal Relevance Analysis is available immediately alongside the workshop**, and whether it can be booked without attending the workshop. Still open.

Also: all four popup graphics were regenerated on 2026-12-01 and agree with their pages, and on 2026-12-02 the Staying Relevant graphic was re-set to the page's new headline, "Make your expertise count in an AI-driven world." (both `public/promo/engagement-01-staying-relevant.webp` files). See `docs/promo/engagements-popup.md`.

## What a page contains

- **Full-bleed hero** (51% of the window height, 384 to 560 px; 54% and 432 to 576 px on phones, so the headline has room). The site nav sits over it, transparent with white text, and turns solid once you scroll past (the same behaviour as the homepage; the hero carries `id="hero"` for that).
- **The headline sits on the hero**, bottom left, in white: a red rule and small line ("BBTx CONSULTING / FOCUSED ENGAGEMENT"), the name in a large serif, and the one-line promise. It has the same left edge and 720 px width as the text column below, so the two line up. A dark gradient rises from the bottom of the image behind it. I measured the real pixels behind each line on all four images at four screen sizes: the smallest text (the red-rule line) never drops below 5.3:1 contrast (4.5:1 is the standard), the headline never below 8.8:1, the promise never below 12:1.
- **A single left-aligned column**, 720 px wide, below: the opening paragraphs, **What's Included** (hairline rows with a red dot), **How It Works**, then the price large beside its button under a solid rule.
- **Digital Twin Assessment.** *Live now (2026-12-01):* the existing site copy, reorganised. A price strip under the hero ("Two private, 60-minute working sessions and a written summary of findings.", the button "Request the Assessment", and Mel's note "Tell us what you'd like to explore. We'll get back to you to discuss the next steps."); a three-paragraph opening; "Is This the Right Starting Point?" (three situations); "What's Included" (five items); "How It Works" (three steps, step 2 supplied by Mel); the About Dr. Grant Tate card; the closing price and button; one sentence pointing to the Snapshot; eight FAQs; no red CTA band (removed 2026-12-01) and no ruled lines. *Released 2026-12-02:* the strip now puts the outcome beside the price ("By the end of the second, you can have an initial Digital Twin of your own organization."); the opening is two paragraphs; What's Included has seven lines, adding the initial Digital Twin and Dr. Grant Tate's personal review of the findings; steps 2 and 3 and two FAQs follow. The existing written-summary promise is **preserved** (it was on the 2026-11-27 page too) and flagged. The Snapshot is compared by its full name, **Digital Twin Snapshot**, with no price, and is deliberately **not** called "free": production still runs it in event mode (checked 2026-12-02) and a test keeps the word out. **Source labels:** nothing on this page is verified by Grant; the meeting facts reached the page through Mel.
- **Personal Assessment & Coaching.** *Live now (2026-12-01):* same template; a price strip ("Two private coaching sessions, professional assessments, and a written development summary."), a two-paragraph opening, "Is This Right for You?" (four situations), "What's Included" (four titled items, the first naming DISC and 12 Driving Forces), "How It Works" in four steps, the About card, a closing price row and eight FAQs. No session length was stated. No red band, no 1:1 coaching upsell. *Released 2026-12-02:* two private, **60-minute** coaching sessions with a **certified assessment specialist**; the four assessment areas in plain language (how you tend to work with others, what motivates you, how you make judgments, the professional skills you've developed); a two-paragraph opening; five included lines, with the written development summary and the personal development plan combined into **one** line ("A summary of your assessment results and practical next steps you can follow on your own") and the follow-up coaching outline kept separate, with additional sessions booked separately; the assessments FAQ names DISC, 12 Driving Forces and the Acumen Capacity Index and leaves the fourth unnamed. The page does not say Grant leads a session or signs off on a summary, promises no four separate reports, does not say fees are covered, and describes the AI Guide only as intended. `docs/offerings/personal-assessment-grant-review.md` has the original decision history.
- **AI Workflow Design & Coaching.** *Live now (2026-12-01):* a price strip ($799, "Two private, 60-minute working sessions and a written action plan.", "Request Workflow Design"), a three-paragraph opening about improving **one existing workflow**, four titled "What's Included" lines, four steps (Understand the work; Decide where AI belongs; Design a practical approach; Leave with a plan to test), the About card, a closing price row and six FAQs. *Released 2026-12-02:* rewritten around the client's **whole job**, responsibilities and the strengths people rely on them for. The strip button reads **"Talk to us"** (the closing button keeps "Request Workflow Design"; both open the form with this offer selected); five included lines (the four from Mel's brief plus the previously published **written action plan**, restored as one short line pending Grant); three steps (Walk us through a typical workday; Talk through one real situation; Find a practical place to use AI); all six FAQs carry the whole-job framing. It never says we test anything with the client during the engagement, because Grant has not confirmed that. The "plan to test" step is gone. The BBTx AI Guide, the methodology and working software are still not mentioned. `docs/offerings/ai-workflow-grant-review.md` has the original decision history.
- **FAQs** (five to eight per page: the supplied copy plus additions) near the bottom, using the **homepage FAQ component** (grey rounded cards, +/- tiles, first question open). The eyebrow is the offering's name and the heading is the homepage's "Frequently Asked *Questions*" at a smaller size, since the page already has a large headline. They are the **last section of the body, above the footer** (no page shows the sitewide red closing call-to-action any more; it was removed from Digital Twin on 2026-12-01), after the price and button, so they never interrupt the text above them. On the Staying Relevant page they follow the private option, so the last question (workshop versus private analysis) has its context.
- **Staying Relevant** has two parts: the workshop (what it is, what we'll cover, **$99 per participant**, "Ask About the Next Workshop") and, on a light band below, **Want a Deeper Look at Your Own Role?**, the Personal Relevance Analysis (what's included, **$599**, "Ask About a Personal Relevance Analysis"). Nothing promises seats or registration. *Live now (2026-12-01):* a two-row strip under the hero naming both options and their prices; the date and time in the strip; the About card right after the opening; the analysis reframed as a deeper look at the person's own role; six FAQs; headline "Make your experience count in an AI-driven world." *Released 2026-12-02:* headline **"Make your expertise count in an AI-driven world."**; a two-paragraph opening built on the idea that someone can still have valuable judgment and knowledge while colleagues become less likely to ask for it (no quotation, no named or linked article); the workshop is **90 minutes, online, February 18, 2027, 11:00 AM ET** (from Mel's meeting with Grant), with the prompt "What does a typical workday look like for you?", a guided exercise and a personal action plan; a seventh FAQ ("Do I need to be active on social media to take part?"). The $599 analysis keeps its published terms (two 90-minute sessions and a written professional positioning plan); the line saying what the plan contains was **removed** because it came from the 2026-12-01 draft, not the 2026-11-27 page. Both buttons stay inquiries because registration is not operational; the page says an inquiry does not reserve a place. `docs/offerings/staying-relevant-grant-review.md` has the original decision history and the open items.
- **Buttons** open the existing contact form with the offering pre-selected (so Grant sees which one was asked about). An inquiry, not a booking or a payment. The workshop button is solid red; the private-analysis button is outlined, as the second choice. On the AI Workflow page the strip button is labelled "Talk to us" (a `topLabel` field in the data; no other page uses it).
- Existing site **footer** at the bottom.

Red is `#C8102E` (as in the popup), deliberately not the site's brick red; text is black and grays on white.

## Copy

Supplied copy, used as written, with two typos fixed ("at wk or" is "at work or"; "ratherxplore" is "rather explore"). The notes that came with it (why the writing is the way it is, the three facts above, the length recommendation) are not page copy and are not published. All words, prices and image choices live in `lib/offerings/offerings.ts`.

## Images

The four source PNGs (1774 x 887 px, about 2 MB each, 8.1 MB together) are saved as WebP at quality 84 in `public/offerings/`: **79 to 121 KB each, about 410 KB together (about 95% smaller)**, PSNR 40.9 to 42.8 dB against the originals. They go through the site's image optimizer, so each visitor also gets an AVIF or WebP at the size their screen needs. Each page also has a 1200 x 630 JPEG share image in `public/offerings/og/` (80 to 109 KB) for link previews.

The sources are 1774 px wide, so on a screen wider than that the hero is enlarged a little; on Retina screens it is about 1:1 at 887 CSS px. For a crisper hero on very large screens, export the artwork at 2560 px wide.

## FAQs

All 29 questions and answers (Digital Twin 8, Personal 8, AI Workflow 6, Staying Relevant 7) live in `lib/offerings/offerings.ts` (`faqs`). The original five per page were as supplied; the note that came with them (conversational tone, based on proposed scopes) is not published. **Grant still needs to approve the scopes the answers describe.** Prices named in an answer are checked by a test against the prices on the same page.

The shared component `app/sections/FAQ.tsx` gained two optional settings, `accent` (the colour of the + tile, here `#C8102E`) and `compact` (smaller heading and spacing). Their defaults are the old look, so the homepage, courses and coaching pages are unchanged (a test checks this).

**Structured data:** each page also emits `FAQPage` markup built from the very same questions and answers that are shown, so the two cannot disagree. The SEO project rules say not to add FAQ markup solely for rich results; these are useful visible FAQs, and the homepage already does the same. Delete the `<JsonLd data={faqJsonLd(...)} />` line in the page template if you would rather not.

## Search and sharing

Each page has its own title ("<name> | BBTx"), a 137 to 150 character description written from the page's own copy (the Digital Twin, Personal and AI Workflow descriptions were rewritten on 2026-12-02 because the claims they repeat changed), a canonical address, share-image tags, and an entry in the sitemap (priority 0.85, like the service pages). Apart from the FAQ markup described above, no structured data was added; Service or Offer markup should wait until the three facts above are settled.

## Analytics

One event through the site's existing wrapper, with fixed values only (never anything typed): `offering_cta_click` with `offering_id`, `offering_option` (`workshop` or `private_analysis`, on Staying Relevant only), `inquiry_type` and `placement` (`top` for the strip under the hero, `bottom` for the closing button), so you can see which button people press. The popup's `mini_engagement_cta_click` still fires when a slide is clicked.

## Files

| File | Job |
|---|---|
| `lib/offerings/offerings.ts` | All page copy (including the FAQs), prices, image and meta choices. |
| `app/sections/FAQ.tsx` | The homepage FAQ, reused; two optional settings added. |
| `app/offerings/[slug]/page.tsx` | The page template (server component): hero with the headline on it, body, FAQ, closing price and button, metadata, static params. |
| `app/offerings/[slug]/OfferingCta.tsx` | The button: opens the contact form with the offering selected and reports the click. |
| `app/offerings/fonts.ts` | The serif used for headings (loads on these pages only). |
| `lib/promo/inquiry-labels.ts` | The five inquiry types (also listed in the contact form's dropdown). |
| `lib/seo/image-alt.ts` | Alt text for the four hero images. |
| `app/sitemap.ts` | The four new entries. |
| `public/offerings/` | The four compressed heroes and the share images. |
| `tests/offerings/offerings.test.mjs` | 37 tests (the shared page tests, plus the Digital Twin, Personal Assessment, AI Workflow and Staying Relevant ones): addresses, prices, copy fixes and no leaked notes, buttons, image sizes, meta, nav and footer, brand colours, sitemap, popup wiring. |

## QA

Rendered in headless Chrome against a local dev server with Google Analytics blocked, at 1440 x 900 and 390 x 844. Scripted checks on all four pages: loads with 200, title, description, canonical and share image, one h1 matching the name, full-width hero that is loaded and has alt text, nav and footer present, prices shown, no skipped heading level, no horizontal overflow, no popup on the page, the headline inside the hero, five FAQs with the first open and toggling, FAQ structured data matching the visible text exactly, the FAQ as the last section directly above the footer, each button opening the contact form with its offering selected and sending one analytics event, phone layout (headline inside the margins, buttons at least 56 px tall, 19 px body text), no console errors, an unknown address returning 404, and all four pages in the sitemap. `npm test`, `tsc`, ESLint on every file added or changed, and `next build` pass.

**Re-checked 2026-12-02 before release** (headless Chrome, analytics blocked, the contact form never submitted, 390 and 1440 px): no horizontal overflow, one h1 per page, FAQ structured data equal to the visible FAQs (8, 8, 6, 7), and every inquiry button, including "Talk to us", opening the form with the right offer selected. `npm test` (198 tests), `tsc`, ESLint on the touched source files and `next build` pass.

**Not checked:** a real phone, Safari or Firefox, a screen reader.
