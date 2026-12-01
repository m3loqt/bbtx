# Offering pages (`/offerings/<slug>`)

**Branch:** `feature/engagements-popup` · **Status:** built and tested locally, **not pushed, not merged, not deployed.**

Four short pages, one per focused engagement, in the white theme with the existing site nav and footer and a full-bleed image across the top.

| Address | Page | Price(s) |
|---|---|---|
| `/offerings/digital-twin-assessment` | Digital Twin Assessment | $599 |
| `/offerings/personal-assessment-coaching` | Personal Assessment & Coaching | $599 |
| `/offerings/ai-workflow-design-coaching` | AI Workflow Design & Coaching | $799 |
| `/offerings/staying-relevant` | Staying Relevant in an AI-Driven World | $99 workshop, $599 private analysis |

Any other address under `/offerings` is a 404. There is no `/offerings` index page and nothing in the nav or footer links to these pages yet; the popup's slides are the way in for now.

## Three facts to confirm with Grant before publishing

These came with the copy and are not decided by the code:

1. Which personal assessments BBTx will include on Personal Assessment & Coaching.
2. Whether the Digital Twin engagement includes a particular model, or only written findings.
3. Whether the private Personal Relevance Analysis is available immediately alongside the workshop.

Also: all four popup graphics were regenerated on 2026-12-01 and now agree with their pages (Staying Relevant prints "From $99"; $599, $599, $799 for the others). See `docs/promo/engagements-popup.md` for what each prints and two small differences left as supplied.

## What a page contains

- **Full-bleed hero** (51% of the window height, 384 to 560 px; 54% and 432 to 576 px on phones, so the headline has room). The site nav sits over it, transparent with white text, and turns solid once you scroll past (the same behaviour as the homepage; the hero carries `id="hero"` for that).
- **The headline sits on the hero**, bottom left, in white: a red rule and small line ("BBTx CONSULTING / FOCUSED ENGAGEMENT"), the name in a large serif, and the one-line promise. It has the same left edge and 720 px width as the text column below, so the two line up. A dark gradient rises from the bottom of the image behind it. I measured the real pixels behind each line on all four images at four screen sizes: the smallest text (the red-rule line) never drops below 5.3:1 contrast (4.5:1 is the standard), the headline never below 8.8:1, the promise never below 12:1.
- **A single left-aligned column**, 720 px wide, below: the opening paragraphs, **What's Included** (hairline rows with a red dot), **How It Works**, then the price large beside its button under a solid rule.
- **Digital Twin Assessment, reorganised (on branch `next/offering-conversion`, not yet live).** The page keeps the 720 px column and is built from the **existing site copy**, reorganised. It has a **price strip under the hero** ("Two private, 60-minute working sessions and a written summary of findings.", the button "Request the Assessment", and the note "Tell us what you'd like to explore. We'll get back to you to discuss the next steps.", which Mel supplied); the **opening** (the first two existing paragraphs; the third, about key customers, is said once as a situation and once in the FAQ, so it is not repeated); **"Is This the Right Starting Point?"** (three situations); **"What's Included"** (five items from the existing included list and process, plus "This is an initial assessment designed to help you understand where to focus."); **"How It Works"** in three steps (step 2, "Review the information", reads "We review the information you share through our Digital Twin framework, looking for important patterns and connections. We focus on the areas most relevant to your question.", supplied by Mel; the five dimension names that BBTx publishes on its courses page are not on this page, and there is no standalone approach section); the **About Dr. Grant Tate** card; the closing price and button; one sentence pointing to the Snapshot; **eight FAQs** (the five existing ones, reordered so the price question comes second, plus three new ones: how it differs from the Snapshot, how business information is handled, what happens after a request); and nothing after the FAQ: the sitewide red CTA band was removed from this page (Mel, 2026-12-01), so it ends like the other two, with its own price row, button and note above the FAQ. No ruled lines in the body. **Source labels:** the opening, the included items, the process wording and the first five FAQs are *existing site copy* (authorship by Grant is not verified); the "Is This the Right Starting Point?" heading, the outcome-led wording of the included items, step 2's description (supplied by Mel), the button label, the Snapshot sentence and three FAQs are *new proposed language*; *nothing on this page is verified by Grant yet*. The Snapshot is deliberately **not** called "free": checked 2026-12-01, production still runs it in event mode (see the Snapshot note in the project memory), and a test keeps the word out until that changes.
- **Personal Assessment & Coaching, internal preview (on branch `next/offering-conversion`, not live, NOT approved by Grant).** Same template as the Digital Twin page: price strip under the hero ("Two private coaching sessions, professional assessments, and a written development summary.", the button "Request Assessment & Coaching", Mel's note), a two-paragraph opening, "Is This Right for You?" (four situations with a sentence each), "What's Included" (four titled items and a closing note), "How It Works" in four steps, the About Dr. Grant Tate card, a closing price row with its own scope line, and eight FAQs. No red CTA band and no 1:1 coaching upsell. **Source labels:** the first opening paragraph, the FAQ "Who is Personal Assessment & Coaching for?" and the closing note (lightly edited) are *existing site copy*; everything else is *proposed language from the implementation brief*, and the proposed package (DISC and 12 Driving Forces, a workbook, the BBTx AI Guide, two sessions, a development summary) is a *working proposal*. *Nothing on this page is verified by Grant.* The AI Guide is only described as intended and "once available"; no session length is stated; no privacy or data guarantee is made. `docs/offerings/personal-assessment-grant-review.md` lists what Grant must confirm and where each claim appears. The popup graphic for this offer was corrected from $799 to $599 (see `docs/promo/engagements-popup.md`).
- **AI Workflow Design & Coaching, reorganised and copy-refined (on branch `next/offering-conversion`, not live, NOT approved by Grant).** Same template as the other two pages, but with no "Is This Right for You?" and no red CTA band. A price strip sits under the hero ($799, "Two private, 60-minute working sessions and a written action plan.", the button "Request Workflow Design" instead of "Get Started", and Mel's note); then a three-paragraph opening, "What's Included" (four titled lines, each with one sentence on what it contributes, plus the scope note), "How It Works" as four numbered steps (Understand the work; Decide where AI belongs; Design a practical approach; Leave with a plan to test), the About Dr. Grant Tate card, a closing price row, and six FAQs. A second, copy-only pass made the page read as improving ONE real workflow rather than as AI training: the distinction (not a course in AI tools, not a collection of prompts, not an organization-wide program, not custom software) is carried by short lines in the FAQs on experience, workflows and what $799 includes. **Source labels:** the opening, the four "What's Included" sentences, the four steps and the FAQ additions are *new proposed language* (from the editorial direction Mel supplied, lightly edited); the sentence about checking AI-generated work, the scope note, the strip scope line's "60-minute" and four of the FAQs' base text are *existing site copy*; the note under the button was *supplied by Mel*. *Nothing is verified by Grant*, and "60-minute" is still unconfirmed. The page does not mention the BBTx AI Guide, the working methodology, a hands-on test between sessions, working software, automation, a pilot or any measurable improvement. No client-information FAQ until Grant says what BBTx does. `docs/offerings/ai-workflow-grant-review.md` lists every new or unconfirmed claim and the internal-only material.
- **Five FAQs** (the supplied copy, per offering) near the bottom, using the **homepage FAQ component** (grey rounded cards, +/- tiles, first question open). The eyebrow is the offering's name and the heading is the homepage's "Frequently Asked *Questions*" at a smaller size, since the page already has a large headline. They are the **last section of the body, above the footer** (no page shows the sitewide red closing call-to-action any more; it was removed from Digital Twin on 2026-12-01), after the price and button, so they never interrupt the text above them. On the Staying Relevant page they follow the private option, so the last question (workshop versus private analysis) has its context.
- **Staying Relevant** has two parts: the workshop (what it is, what we'll cover, **$99 per person**, "Ask About the Next Workshop") and, on a light band below, **Prefer to Work Through It Privately?**, the Personal Relevance Analysis (what's included, **$599**, "Ask About a Personal Relevance Analysis"). Nothing promises a date, seats or registration. **On the branch (not live, not approved by Grant):** a two-row strip under the hero names both options with their prices and buttons (the workshop row gives the date and time, February 18, 2027, at 11:00 AM ET, **unconfirmed** and supplied by Mel, and says an inquiry does not reserve a place; the analysis row says "A deeper look at your own role…"); the About Dr. Grant Tate card sits right after the opening so it supports both offers; the workshop's third paragraph says participants examine their own role, identify what AI may change and begin deciding where to focus; the Personal Relevance Analysis is reframed as a deeper look at the person's own role (a new kicker, a new first paragraph, titled lines, "analysis" not "assessment") and avoids the vocabulary of Personal Assessment & Coaching; and a sixth FAQ was added. The workshop button stays an inquiry because registration is not operational. `docs/offerings/staying-relevant-grant-review.md` lists what changed against the existing copy and the open items (date confirmation, format and capacity, who leads, what participants leave with, availability of the analysis, and the popup graphic, which must be replaced with approved artwork, not patched).
- **Buttons** open the existing contact form with the offering pre-selected (so Grant sees which one was asked about). An inquiry, not a booking or a payment. The workshop button is solid red; the private-analysis button is outlined, as the second choice.
- Existing site **footer** at the bottom.

Red is `#C8102E` (as in the popup), deliberately not the site's brick red; text is black and grays on white.

## Copy

Supplied copy, used as written, with two typos fixed ("at wk or" is "at work or"; "ratherxplore" is "rather explore"). The notes that came with it (why the writing is the way it is, the three facts above, the length recommendation) are not page copy and are not published. All words, prices and image choices live in `lib/offerings/offerings.ts`.

## Images

The four source PNGs (1774 x 887 px, about 2 MB each, 8.1 MB together) are saved as WebP at quality 84 in `public/offerings/`: **79 to 121 KB each, about 410 KB together (about 95% smaller)**, PSNR 40.9 to 42.8 dB against the originals. They go through the site's image optimizer, so each visitor also gets an AVIF or WebP at the size their screen needs. Each page also has a 1200 x 630 JPEG share image in `public/offerings/og/` (80 to 109 KB) for link previews.

The sources are 1774 px wide, so on a screen wider than that the hero is enlarged a little; on Retina screens it is about 1:1 at 887 CSS px. For a crisper hero on very large screens, export the artwork at 2560 px wide.

## FAQs

All 20 questions and answers live in `lib/offerings/offerings.ts` (`faqs`) and are as supplied; the note that came with them (conversational tone, based on proposed scopes) is not published. **Grant still needs to approve the scopes the answers describe.** Prices named in an answer are checked by a test against the prices on the same page.

The shared component `app/sections/FAQ.tsx` gained two optional settings, `accent` (the colour of the + tile, here `#C8102E`) and `compact` (smaller heading and spacing). Their defaults are the old look, so the homepage, courses and coaching pages are unchanged (a test checks this).

**Structured data:** each page also emits `FAQPage` markup built from the very same questions and answers that are shown, so the two cannot disagree. The SEO project rules say not to add FAQ markup solely for rich results; these are useful visible FAQs, and the homepage already does the same. Delete the `<JsonLd data={faqJsonLd(...)} />` line in the page template if you would rather not.

## Search and sharing

Each page has its own title ("<name> | BBTx"), a 126 to 142 character description written from the page's own copy, a canonical address, share-image tags, and an entry in the sitemap (priority 0.85, like the service pages). Apart from the FAQ markup described above, no structured data was added; Service or Offer markup should wait until the three facts above are settled.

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
| `tests/offerings/offerings.test.mjs` | 35 tests (18 before, plus the Digital Twin, Personal Assessment, AI Workflow and Staying Relevant ones): addresses, prices, copy fixes and no leaked notes, buttons, image sizes, meta, nav and footer, brand colours, sitemap, popup wiring. |

## QA

Rendered in headless Chrome against a local dev server with Google Analytics blocked, at 1440 x 900 and 390 x 844. Scripted checks on all four pages: loads with 200, title, description, canonical and share image, one h1 matching the name, full-width hero that is loaded and has alt text, nav and footer present, prices shown, no skipped heading level, no horizontal overflow, no popup on the page, the headline inside the hero, five FAQs with the first open and toggling, FAQ structured data matching the visible text exactly, the FAQ as the last section directly above the footer, each button opening the contact form with its offering selected and sending one analytics event, phone layout (headline inside the margins, buttons at least 56 px tall, 19 px body text), no console errors, an unknown address returning 404, and all four pages in the sitemap. `npm test`, `tsc`, ESLint on every file added or changed, and `next build` pass.

**Not checked:** a real phone, Safari or Firefox, a screen reader, and how the pages look next to the live site's nav once the footer or nav gain links to them.
