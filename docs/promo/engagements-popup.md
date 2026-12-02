# Engagements popup ("Focused engagements")

> **Update 2026-12-02.** The Staying Relevant page headline is now "Make your **expertise** count in an AI-driven world." and **the slide 1 graphic was re-set to match** (it used to print "Make your Experience count in an AI-Driven World", as the table below records for 2026-12-01). Both `public/promo/engagement-01-staying-relevant.webp` (679 x 568, 62 KB) and `public/promo/engagement-01-staying-relevant@2x.webp` (1358 x 1135, 120 KB) were replaced from Mel's source PNG using the export settings in the "Files" section below; only lines 2 and 3 of the headline changed. The alt text in `lib/promo/engagements.ts` and its test assertion were updated to match. The workshop date is supplied by Mel from his meeting with Grant; the graphic prints no date. See `docs/offerings/grant-meeting-update-2026-12-02.md`.

**Branch:** `feature/engagements-popup` · **Status:** built and tested locally, **not pushed, not merged, not deployed.**

> **The frequency cap is switched OFF for testing.** The popup currently appears on every page load. Before publishing, set `FREQUENCY_CAP_ENABLED = true` in `lib/promo/popup-logic.ts` (then: at most once per visit and once per **30 minutes**) and flip the one marked expectation in `tests/promo/engagements-popup.test.mjs`. **Do not publish with it off.**

Four finished banner graphics in a carousel, beside a plain white intro panel on desktop, as a bottom sheet on phones. The graphics carry their own text, price and "View details" button; nothing is laid over them, and the whole slide is the link.

> bbtx.ai is a Next.js app, so this is built in the repository. Nothing was done in Webflow.

## Graphics: replaced 2026-12-01 (nothing is open)

Mel regenerated all four banners (text and text position only; the pictures, colours and button are the same designs). They ship as supplied, **not patched**, and the earlier pixel patch on the Personal Assessment graphic is gone. What each prints, which `lib/promo/engagements.ts` and its test must match:

| Slide | Headline | Name line | Price |
|---|---|---|---|
| 1 | "Make your Experience count in an AI-Driven World" (2026-12-01); **"Make your expertise count in an AI-driven world." since 2026-12-02** | STAYING RELEVANT | **From $99** (the $99 workshop; the page also offers a $599 private analysis) |
| 2 | "See your organization more clearly" | DIGITAL TWIN ASSESSMENT | $599 |
| 3 | "A clearer sense of your strengths, focus, and next steps" | PERSONAL ASSESSMENT & COACHING | $599 |
| 4 | "Put AI to work without losing your judgment" | AI WORKFLOW DESIGN & COACHING | $799 |

No date is printed on slide 1, on purpose: the workshop date (February 18, 2027, 11:00 AM ET) is still unconfirmed with Grant.

**Two small differences from the page copy, left as supplied.** Slide 1's headline is set in title case ("Experience", "AI-Driven World"), while the page tagline is "Make your experience count in an AI-driven world." All four headlines omit the full stop that the page taglines carry. Neither is wrong on a banner, but they are not letter-for-letter the page text. *(Update 2026-12-02: slide 1 now prints the page headline exactly, in sentence case and with the full stop; slides 2 to 4 still omit the full stop.)*

**Placement is close but not identical.** Measured from the pixels at the popup's 587 px display width, against the Digital Twin graphic: the price-and-button row of slides 1, 3 and 4 sits within 3 px of each other, and the Digital Twin's sits about 15 to 18 px lower; slide 1's button starts about 23 px further right (its price "From $99" is wider); the "BBTx CONSULTING" lockup differs by up to about 50 px because the headlines run 2 or 3 lines. Re-running the banners with the bottom row aligned to one position would remove the movement between slides.

Each slide now links to its offering page (`/offerings/<slug>`, see `docs/offerings/offering-pages.md`). The popup never appears on those pages.

The left-panel words are the copy supplied for it, set in `PANEL` in the same file. There is no "Compare all four" link any more (the copy needs no extra link, and its target page did not exist); the carousel and the counter are the only other things in the popup.

## Review it

On any running copy of this branch, open any page with `?promo=open` (add `&slide=1` to `4`), for example `http://localhost:3000/?promo=open&slide=2`. Review mode ignores the triggers, the page list and the frequency cap, remembers nothing and sends **no analytics**.

## What it does

| | |
|---|---|
| **Layout, desktop (1024 px and up)** | 1000 x 566 frame (scales down in proportion on smaller windows), 12 px corners. The page behind is dimmed and **blurred**. Left 38%: white, with only the supplied copy (small "NEW FROM BBTx CONSULTING" line, serif headline, one paragraph) and the `01 / 04` counter with a red active dash. No logo, rule, portrait or extra links. Right 62%: the carousel, inset 14 px in white with 10 px rounded corners (`object-fit: cover`, left-anchored; about 9% of the graphic's right edge, which holds no text, falls outside the frame). |
| **Carousel** | Auto-advances every 6 s, paused while the mouse is over it, while keyboard focus is inside it, while the tab is hidden, and never with reduced motion. 400 ms crossfade. White round Previous/Next arrows side by side in the graphic's bottom-right corner (where the graphics print nothing), small white X top right on the image, swipe on touch, Left/Right arrow keys. Graphics use `object-fit: cover` anchored left, so the text (which sits at the left) is never cropped; on phones the box has the files' own shape, so nothing is cropped at all. |
| **Phones (under 768 px)** | White bottom sheet, full width: the small line and the headline (the paragraph is left out on phones), then the carousel, then the counter. Tablets (768 to 1023 px) get the same stack with the paragraph, in a centred 640 px modal. |
| **When it appears** | **5 s after the page loads.** Also: on desktop when the cursor leaves through the top of the window (once the visitor has been on the page 3 s), or at 50% scroll (never sooner than 3 s after load, so a restored scroll position cannot trigger it). Waits and retries while another dialog or the mobile menu is open, a field has focus, or the tab is hidden. |
| **Where** | Every page **except** offer and booking pages and pages not meant for browsing: `/offerings` and below (the four offering pages), `/services` and below, `/coaching`, `/courses`, `/digital-twin-snapshot`, `/assessment`, `/resources/ai-readiness-assessment`, `/book`, `/booking`, `/schedule`, `/admin`, `/api`, `/links`, `/privacy`, `/terms`, `/cookies`. The list is `EXCLUDED_PATHS` in `lib/promo/popup-logic.ts`. To restrict it to the homepage instead, change that one function. |
| **Frequency cap** | **Currently off (testing).** When on: once per visit and once per 30 minutes, recorded in `localStorage` **when it appears**, not only when it is closed, plus a per-visit memory so it never returns on the next page, even with storage blocked. While off, nothing is remembered and it shows on every load. |
| **Closing** | X, Escape, or a click on the backdrop. A click inside never closes it. Focus returns to where it was (except after a click on a slide, which goes to that offering's page). |
| **Accessibility** | `role="dialog"` with `aria-modal`, focus moved in and trapped, carousel and slide roles, slide changes by the visitor announced (automatic ones are not), every image has alt text naming the offer and price, 44 px touch targets, visible focus rings, page scroll locked without a layout jump. |
| **Brand** | `#C8102E` for the active dash. Everything else is black, white or gray. This is local to the popup; the rest of the site keeps its own red. A check in the test suite fails if any other colour appears. |

## Images

The four PNGs (the 2026-12-01 set is about 1.8 to 1.9 MB each, 1372 to 1377 px wide; the earlier set was about 500 KB each at 678 to 679 px) ship as two WebP files each in `public/promo/`, and the browser takes the one that fits its screen:

| File | Size | Used on |
|---|---|---|
| `engagement-0N-name.webp` | 51 to 70 KB each (235 KB total), 679 px wide, WebP quality 92 with sharp chroma (`cwebp -q 92 -m 6 -sharp_yuv`) | Normal-density screens. The graphic is shown at about 615 px wide, a little smaller than the file, so it stays sharp. |
| `engagement-0N-name@2x.webp` | 92 to 129 KB each (437 KB total), 1358 px wide, WebP quality 88 with sharp chroma | Retina and other high-density screens, and phones. |

**2026-12-01 set:** the new sources are about native 2x (1372 to 1377 px wide), so the 2x files are a 1% Lanczos reduction of the source with no sharpening, and the 1x files are a Lanczos halving. Measured against the same-size Lanczos reduction of each source, the 1x files score PSNR 38.3 to 41.4 dB and the 2x files 41.3 to 43.4 dB. Slide 1's 1x is the lowest (38.3 dB) because the mountain detail is fine; raising its quality to 97 only reaches 38.8 dB, so quality 92 was kept for consistency. **Earlier set:** the 1x files measured PSNR 39.8 to 41.8 dB and SSIM 0.987 to 0.989 against the originals; at 2x zoom they are indistinguishable from the PNGs. The 2x files are the original resampled to double size with Lanczos and a light unsharp mask, which keeps the text edges clean (a heavier sharpen was tried and rejected: it leaves halos around the letters). **This is a clean enlargement, not new detail.** No AI upscaler is installed here, and a resample cannot invent detail. For truly sharp graphics, export them from the source at 1600 px wide; the same file names and settings apply.

They are served as they are (a small custom loader names the right file). Next's image optimizer was tested and left out for these four: it rejects quality 90, and at its default of 75 it re-encodes them to AVIF at 37.6 dB, visibly softer small text.

## Files

| File | Job |
|---|---|
| `lib/promo/engagements.ts` | **The one place for the intro text, the four slides, alt text and destinations.** |
| `lib/promo/popup-logic.ts` | Timings, page list, the frequency cap and its on/off switch, interruption rules. Pure and unit-tested. |
| `lib/promo/inquiry-labels.ts` | The five inquiry types the offering pages hand to the contact form (shared with the contact form's dropdown). |
| `app/components/engagements-popup/EngagementsPopupTrigger.tsx` | Decides **when**. Renders nothing; loads the popup code only at that moment. |
| `app/components/engagements-popup/EngagementsPopup.tsx` | The dialog and carousel. |
| `app/layout.tsx` | One line mounts the trigger for every page. |
| `app/components/ContactModal.tsx` | Lists the five offering inquiry types in "What can we help you with?" (the original six options are untouched). |
| `app/globals.css` | One block of `.promo-*` rules (entrance motion only). |
| `public/promo/` | The four graphics at 1x and 2x. |
| `tests/promo/engagements-popup.test.mjs` | 25 tests for rules, copy guards, page list, brand colours, image files and the one analytics path. |

## Analytics

Through the site's existing `trackEvent` wrapper (GA4 is installed); no second tool, no personal data. GA4 attaches the page location itself.

| Event | When | Parameters |
|---|---|---|
| `mini_engagement_popup_view` | Popup appears | `offering_id`, `offering_name`, `slide_number`, `trigger` (`timer`, `scroll` or `exit`) |
| `mini_engagement_slide_view` | A slide is shown, once per slide per popup (including automatic changes) | `offering_id`, `offering_name`, `slide_number` |
| `mini_engagement_cta_click` | A slide is clicked | the same, plus `cta_type` (`contact_form` or `offer_page`) and `inquiry_type` |
| `mini_engagement_popup_close` | Closes, once | `close_method` (`close_button`, `escape`, `backdrop`, `cta`), `slides_viewed`, `last_slide_number`, `last_offering_id` |

Custom parameters appear in GA4 reports only after they are registered as custom dimensions (an account setting, not done here).

## QA

Rendered in headless Chrome with a throwaway profile against a local dev server, with Google Analytics requests blocked: desktop 1440 x 900 at 1x and 2x pixel density (frame exactly 1000 x 566), phone 390 x 844. Scripted checks cover the 5 s timer, exit-intent and 50% scroll triggers, nothing before the arm time, no exit intent on touch, no popup on the offer pages, popup on a non-offer page, waiting while the contact form is open or a field has focus, the frequency cap (off: it shows again after a reload; the 30-minute logic is unit-tested), 6 s auto-advance, hover and focus pause, 400 ms crossfade, wrap in both directions, keys, swipe, focus trap, scroll lock, X, Escape and backdrop, focus return, slide click going to its offering page, and the popup staying off that page, one of each analytics event, brand-colour audit of the rendered popup, white left panel, blurred backdrop, no logo or portrait, the right image file per screen density, no cropping on a phone, blocked storage, and reduced motion. `npm test`, `tsc`, ESLint (on every file added or changed) and `next build` pass.

**Not checked:** a real phone, Safari or Firefox, a screen reader. The round "N" bottom-left in dev screenshots is Next's development-only badge and does not ship.
