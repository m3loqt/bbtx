# ASM-001: Assessments collection and 12 Driving Forces page

**Status: PUBLISHED on 2026-12-15 by Mel's decision ("yes, publish both pages and push"), with checks still open.** Both
`ASSESSMENT_STATUS` values are `"published"` and the code is on `main` (the checks below were not all met; see "Published with
open checks"). The notes after it are the build history and are still accurate for how the page is made.

## Published with open checks (2026-12-15)

Mel asked for both pages to be published although these were unmet, after being told what that meant. Nothing was approved on
Grant's behalf: the flags that record his approval (`termsApproved`, `draftCopyApproved`, `hero.imageApproved`,
`hero.photoConfirmed`, `included.image.approved`) are all still `false`, and `DRIVING_FORCES.publishOverride` in
`lib/assessments/assessments.ts` names the eight open checks. A test compares that list with the real state, so it cannot go
stale: meet a check, delete its name; a new open check fails the test.

What is live and unconfirmed: the proposed fee **$299**, the single **60-minute debrief with Grant** and the "within one
business day" reply are shown as plain facts (the dotted underline exists only on the local draft); the hero booklet and the
"What you get" report picture are mockups (the second carries TTI's logo and invented scores; both alt texts say "Design
mockup", and the page links to TTI's official sample report); the social card is the photo of the man in glasses, unconfirmed.
Open for the TTI relationship and wording: OPEN-012. Published pages are indexable, are in `sitemap.xml`, and appear in the nav
panel, the footer, the coaching page and the contact form's inquiry list.

To take both pages down: set both statuses in `lib/assessments/status.ts` back to `"draft"` (the routes return 404 and every
link, sitemap entry and form option disappears), and restore `publishOverride` only if the test asks for it. Google may keep
the URLs for a while; a removal request in Search Console speeds that up.

| Field | Value |
|---|---|
| Basis | Mel's assessments brief; plan approved with adjustments 2026-12-11 |
| Purpose | Turn interest in motivation and changing work into assessment-and-coaching inquiries |
| Owner | Claude (build), Mel (review), Grant (facts and approvals) |
| Automation class | Code and copy drafted by Claude; every business fact needs a person |
| Dependencies | The facts listed under "Before publishing" |
| Rollback | Set both statuses in `lib/assessments/status.ts` back to `draft` (published 2026-12-15) |

## Viewing it

| View | Command | Shows |
|---|---|---|
| Draft with placeholders | `npm run dev` | Dashed notes where facts are missing |
| As visitors would see it | `NEXT_PUBLIC_SHOW_DRAFTS=1 npm run build && NEXT_PUBLIC_SHOW_DRAFTS=1 npm start` | No placeholders; the price table is left out |
| Normal production build | `npm run build` | Both pages are 404; no nav, footer, sitemap, cross-link or form entry |

Pages: `/assessments` and `/assessments/driving-forces`.

## Files

New: `app/assessments/` (two pages and their components), `lib/assessments/` (publication status, the four-name
catalogue shared with the menu, all words and commercial fields), `lib/design/grid.ts` (the grid and type roles),
`DESIGN.md` (Mel's design rules, loaded by `CLAUDE.md`), `app/components/KeepAiEnabled.tsx`,
`public/assessments/og/` (two share images), `tests/assessments/`, this file.

Changed: `Nav.tsx`, `Footer.tsx`, `ContactModal.tsx`, `globals.css` (type scale, accordion), `sitemap.ts`,
`app/coaching/page.tsx` (one linking line), `inquiry-labels.ts`, `image-alt.ts`, `popup-logic.ts` (no engagements
popup on these pages), the tests that pinned the nav menu and the form,
`IMPLEMENTATION_STATUS.md`.

## Driving Forces page (rework plan, steps 1 to 4 of 6)

The plan is `driving-forces-page.md` in the repo root; one step per session, then Mel reviews. `DESIGN.md`
points to it, and where the plan is more specific it wins for this page. Mel supplied both files on 2026-12-12.

1. Structure and copy: done. Six sections; grey boxes for assets A3 and A4.
2. Grid, type and colour: in place for the page itself (H1, sections, price table and FAQ share the 1096px column,
   x=172 to 1268 at 1440px). The nav and footer are **no longer on that grid** (see the nav note below), so the
   logo is at x=101 and the footer's left edge is not x=172.
3. The arc: built, then **replaced by the track** (see "The track" below). The arc, its pair-row fallback and
   `lib/design/arc.ts` are deleted. Names, one-liners and order are still `forces.pairs` in `assessments.ts`.
4. Assets A3 and A4: **done**, for review. `ReportPreview.tsx`, `WeekMap.tsx`, `assets.css`; wording in `report.preview` and `week.map` in `assessments.ts`.
5. Offer, questions and close: waiting on the Gumroad link.
6. Review: not started.

Mel's rulings (2026-12-12): the shorter hero sentence; the pull quote in serif; arc names in serif at step-0
(19px). The updated `DESIGN.md` records the last two.

Phone hero (2026-12-12): below 640px the portrait comes after the button (and after the text in the markup),
cropped 4:3 with the face in the upper half; the button is on the first screen at 390x844, 375x812, 360x800
and also 390x664 (Safari with toolbars). On a tablet it stays above the text; from 1024px it is beside it.

Full-height blocks (2026-12-12, Mel's request "make each section full height"): the hero (window less the bar), the
problem, the track (3a), 3b, 3c, the quote, the offer and the questions are each at least one window tall
(`SCREEN` = `min-h-svh` in `lib/design/grid.ts`), content centred, 144px padding kept. On every screen size, phones
included. This departs from the plan's hero height of "80vh, at most 760px", which has not been edited. To undo
the phone case, change `SCREEN` to `md:min-h-svh`. Page height at 1440x900: 8166px (was 6753).

The track (2026-12-12, Mel's brief "rebuild section 3a as a pinned horizontal track, replacing the arc"):
`ForceTrack.tsx` (client) and `track.css`. One list of six panels, three layouts.
- Pinned, from 1100px wide and 720px tall, no reduced-motion preference: the band is `position: sticky` inside a
  800svh run (about 8 windows; 400svh until 2026-12-15) and the list slides by a `translate3d` driven by one CSS variable, `--p`. The
  script reads the scroll position (passive listeners, one `requestAnimationFrame`) and writes `--p` and the dot
  count. No wheel handler, no scroll snapping, no `scrollTo`. A rest of 6% at each end. The next panel peeks
  148px (13.5%) at 1440 and about 10% at 1100.
- The descent, everywhere else (below 1100px, in windows under 720px tall, and with reduced motion; mobile plan step 1,
  2026-12-15): no pinning, no sideways row, the six pairs stack and the page scrolls straight down. From 640px a pair is
  horizontal (240px circles, `clamp(120px, 38svh, 240px)`); under 640px it is vertical (128px circle with its text
  beside it, a 56px line, 128px circle) at body size. `ForceTrack.tsx` writes `--t` per pair (`FROM` 0.8, `TO` 0.45,
  glided like the pinned track) and the shared fill block in `track.css` draws the red (rotated a quarter under
  640px). Reduced motion: the same stack, no scroll fill. **To go back to the swipe row:** restore
  `docs/offerings/track.swipe-row.css.bak` and `docs/offerings/ForceTrack.swipe-row.tsx.bak` over
  `app/assessments/_components/track.css` and `ForceTrack.tsx` (and the old track tests, saved in the scratchpad as
  `orig/swipe-row/assessments.test.mjs`). The `.bak` files are untracked and can be deleted once Mel has seen it on a phone.
- Each panel: two 240px circles joined by a 1px line, both solid ink (#111111) on the page's ground;
  the area's name (step-1, secondary) centred just above the line between the circles, or above the pair on a
  panel under 620px wide (a container query); force name in the circle (serif step-1); description under it (sans
  step-1), and the line under the 3a introduction ("Neither side is better…") at step-1 too (all four were smaller
  until Mel's 2026-12-14 request to match the 3b description). Circles shrink to 160px in short windows (200px at 720px tall). Descriptions are capped at 20ch:
  the longest rendered line is 26 characters at 1440 (the plan allows 28; 21ch and 22ch reached 29).
- White theme (Mel, 2026-12-12, "make it white themed (that section)"): the band's dark background is gone. 3a sits
  on the page's own ground, in ink (headings, intro, names, descriptions #111111; the "Neither side is better" line
  and the area names #555555). The page now has no dark section. **`DESIGN.md` section 4 and its checklist
  still say "one dark section: the 12 Driving Forces"**; the plan says where it is more specific it wins for this page, so
  I changed the plan and left `DESIGN.md` for Mel to reconcile.
- No progress indicator. The globe curve with six dots was built, then removed on Mel's request (2026-12-12);
  `lib/design/globe.ts` is deleted and the script no longer keeps a panel count.
- "Skip to what you get": visually hidden until keyboard focus, then under the nav with the red ring; it goes to
  `#included`, which has a scroll margin so the heading clears the bar.
- The hover caption is gone. Nothing in the track is clickable.
- `DESIGN.md` motion rule changed as Mel asked, to "One scroll-driven moment is allowed, the Driving Forces
  track. Nothing else animates on scroll." I kept "Nothing animates on load" as its own line, and changed
  "arc" to "track" in the alignment rule. The plan's 3a and its word budget (now 500) are replaced.
- The track's panels are a centred figure, the arc's exception to flush-left; descriptions and all headings stay flush left.

Judgement calls to check:

- Force names in the circles, the area names, the descriptions and the caveat line are step-1 (24px at 1440) since
  2026-12-14, at Mel's request. `DESIGN.md` still lists force names at step-0 and keeps step-1 for leads and H3s;
  `DESIGN.md` is unchanged, so say if you want its table updated. Still six sizes. Measured with the pinned track at
  1440x900, 1536x864, 1280x800, 1280x720, 1100x720 and 1920x1080: nothing clips; descriptions run to three lines
  (four when the window is short and the circle shrinks to 220px); the longest force name fits inside its circle.
- The first and last panel rest for 6% of the pinned scroll each, so the track does not start moving the instant it sticks.
- A3 and A4 were supplied as `a3-report-preview.html`, `a4-week-map.svg` and `a4-week-map-mobile.html` (in
  `~/Downloads`). Their five CSS variables map to the site's tokens in `assets.css`. Text uses the page's steps
  (A3: step-1 title, step-0 statements, step--1 note; A4: step-0 tasks and forces, step--1 headings and key)
  rather than the files' fixed sizes, which would have added several type sizes.
- A4 from 600px is real text on a grid with SVG only for the lines (the supplied SVG's text scaled with the
  picture). It is 629x389 at 1440px, about 16:10; its height does not scale with width.
- A4's embedded C2PA provenance metadata was not carried into the component: it cannot survive the conversion.
- The highlight in A3 is a flat band, not the supplied CSS gradient (`DESIGN.md`: no gradients). The graphite
  mark-up uses the secondary grey (#555555) instead of #5b5b5b; the SVG's #8a8a8a and #6e6e6e became the same grey.
- A3 and A4 (the week map and its phone layout) sit on a light grey, #f3f3f3, one shared value `--df-grey` in `assets.css` (Mel: "put it in
  a white gray background", then "apply also ... on the asset"), so each has a visible edge against the white page. A4 gained 32px
  of padding (24px on a phone) and is about 453px tall at 1440 (was 389); (the phone layout's rules between groups were dropped on 2026-12-15, see below). A3's box
  grows with its text rather than clipping, with a 9% margin below the last line, so no width crops a line any more (it did at 1024px). A3's highlight band is #dcdad2; the highlight band is #dcdad2, a touch darker than the supplied #e8e5de so it still shows on the grey. At 1440px the page ends 82px
  below the last statement, so it is not cropped at the bottom edge there (it is at 1024px).

## Nav, contact panel and footer: back to the original (Mel, 2026-12-12)

In the "design rules" round I had rebuilt the nav, menus, contact panel and footer onto the 1096px grid (flat, full
width, no shadows). Mel asked why and had them put back. They are now the committed originals (floating bar with its
shadow and the framer-motion morph, the original mega menus, the original footer), with only these differences:
- **Phone week map = branch and merge (mobile plan step 2, Mel 2026-12-15 "go").** Below 600px the map is the same map turned
  to flow downward: each group is its tasks in a column, a line from each task turning down a narrow gutter and merging
  into the force's dot, the force's name beside the dot. `WeekMap.tsx` (markup), `WeekLines.tsx` (a small client component
  that measures the task rows and writes one SVG path per task, redone on resize and when the font loads, no state),
  `assets.css` (`.df-week*`: the geometry as px variables on `.df-week`: `--xd` 13, `--spread` 8, `--dot` 9, `--corner` 10,
  `--stub-plain` 48, `--stub-ai` 36, `--text-x` 56; the key reuses the wide map's `.df-map__key` rules), `alive.css`
  (the same drawing turned downward: a group's lines wiped open from the top in 1.1s, the dot at 1.3s, the name at 1.45s,
  500ms between groups; the dashes drift down towards the dot, in the one existing drift rule, so there is still no other
  loop; nothing with reduced motion or in print). Nothing is drawn at fixed heights, so a task that wraps only lengthens
  its line. The old grouped list (a bold force name over a plain list, a 1px rule between groups, a one-line
  "○ Likely to change with AI" key) is gone, and no copy of it was saved (nothing is committed, and unlike the force
  track this change had no backup step): it was about 55 lines of CSS and 20 of markup, described above, and is easy to
  rebuild if wanted. Checked in headless Chromium at 390, 360 and
  320px (no overflow; wraps of 1 or 2 rows; paths present; drift running), reduced motion (finished, still), no JavaScript
  (text complete, lines absent) and at 599/600px (the switch). Not checked on a real phone or in Safari.
- **Mobile plan step 3, small fixes (Mel 2026-12-15 "go ahead").** (1) The three source links in section 2 are 18px tall;
  `TAP` in `page.tsx` gives them an invisible 46px-tall box on touch screens only (`pointer-coarse:after:...`, 14px above
  and below, 8px either side; it stays inside the 19px gap above the link, so it never reaches the description). A mouse
  is unchanged. (2) `CountUp` waits for its stagger only from 768px up (`SIDE_BY_SIDE`, the page's `md`, where the three
  figures sit side by side); stacked, each starts when it arrives. Measured: 41, 249 and 498ms at 1440, and 41ms at 390.
  (3) Landscape circle sizing was done in step 1 (`clamp(120px, 38svh, 240px)`). (4) A test now keeps `vh`/`dvh` out of
  the page's files (only `svh`). (5) The nav is untouched: its 32px menu button and 36px logo link are still below 44px.
- **Corners: the committed radii are back (Mel, 2026-12-15, "bring back the corner radius").** The floating bar is
  `rounded-lg` again and squares off its bottom corners while a menu or the form is open (the `borderBottom*Radius`
  animation), the menus and the form panel are `rounded-b-lg`, the Explore cards and their images `rounded-lg`, menu
  items `rounded-xl`, the CTA 8px, the phone menu button `rounded-md`. `Nav.tsx` and `ContactModal.tsx` now differ from
  the commit only by the gated Assessments pieces, `alwaysFloat`, the tablet spacing and (2026-12-15, Mel asked for it by
  name) `layoutScroll` on the fixed wrapper: opening the phone menu while scrolled down used to slide the bar up from the
  bottom of the page, because the menu freezes the body, the scroll position resets to 0 and Framer Motion read that as the
  bar moving by the whole scroll distance; closing it slid the bar down the same way. Checked at 390px with the page
  scrolled to 0, 2500 and 7000px, and in a 539px desktop window with a classic scrollbar: the bar stays at 10px from the
  first frame, open and close. A copy of `Nav.tsx` from just before is in the scratchpad (`orig/Nav.before-layoutscroll.tsx`). (Until 2026-12-15 these were
  square, as Mel had asked on 2026-12-12.)
- **Assessments pieces, all gated** by `lib/assessments/status.ts` (none of it exists in a normal build): the
  Assessments menu (four entries, "Coming soon" where there is no page, a dark question card, "All assessments"),
  its phone-menu entry, the form's Driving Forces option and its title echo, and the footer's Assessments link.
  Between 1024 and 1279px the bar is set a little tighter, only while that fifth link shows.
- `quietCta` (the text-link consultation button for pages that sell something) is gone; the Driving Forces page
  now shows the original red nav button, so the hero has two red elements in view. `DESIGN.md` section 4 asked for one.
- The nav and footer are no longer on the page grid, so `DESIGN.md` section 2's rule that the logo, H1 and footer
  share one left edge does not hold for them. `DESIGN.md` is unchanged; Mel to decide whether it should be.
The collection page shares the container and the
accordion but has not been rebuilt to `DESIGN.md`.

**Header brief not applied.** A later paste from Mel asked for a header that is a full-width bar on the page
background, pinned to the top, with a 1px rule under it and no floating box, border, shadow or gap, and the
"Schedule a consultation" link underlined with no arrow on this page. I built it, and Mel then said the navbar was
not to be touched, so it was reverted the same session: `Nav.tsx`, `ContactModal.tsx` and their test are as
described above. Nothing of that header remains. If it is wanted after all, it is a site-wide change (every page's
bar), so it needs Mel's explicit go and a look at the pages with a photograph behind the bar.

## Section 4: an editorial statement (Mel, 2026-12-14)

- Replaced the quotation section (Grant's pull quote, the attribution, the credentials note and "About Grant").
  Copy is Mel's [Draft], for Grant: "Understand what drives you, recognize what brings out your best, and make more
  informed choices about your work." (it first read "A good assessment helps you understand what drives you, recognize
  what brings out your best, and make more informed choices."; Mel changed it to three sentences, then asked whether
  joining them with ", and make more ..." beat the full stops. In a flowing paragraph it does: a full stop fell part-way
  along a row. To go back, restore the three sentences in `statement.runs`).
- **Latest (Mel, 2026-12-14): one plain paragraph on light grey.** One paragraph, the first row indented (one em,
  72px at 1440), the last clause in red, on `#f3f3f3` (the report page's grey), edge to edge. It was a full screen tall
  for a moment; Mel then asked to reduce the height, so it is as tall as its text plus the space between sections inside
  the grey (128px at 1440, 96 on a tablet, 64 on a phone): 563px at 1440, 532 at 1024, 371 at 768, 456 at 390. Mel asked for rows of "the same width". The paragraph is 14.5em wide, in ems so the
  words break the same way at every size (any width from 14.3 to 15.05em does): "Understand what drives you, /
  recognize what brings out your / best, and make more informed / choices about your work." The first three rows are
  98 to 99% full, so from 640px they are justified (the spaces stretch 1 to 2%) and end on one edge (1226px at 1440);
  the last row is left as it is (80%). Justifying every row stretched the short last row's spaces by about 17%
  ("choices   about   your   work."), so that is not used. A phone wraps to the screen, flush left, avoiding a one-word
  last row, with a half-em indent. The statement departs from `DESIGN.md`'s "no justified text" on this one block.
- **Motion:** every word has its own small mask; the words of a row slide up together (translateY 115% to 0, 1200ms,
  exponential ease-out), and the next row follows 180ms later, once, when the block scrolls into view. Which row a word is
  on is measured in `Statement.tsx` (and again when the width or the font changes). Transform only: no opacity or fade.
  Native CSS plus an IntersectionObserver; no new dependency, no pinning, no scroll hijacking. Visible as plain text
  without JavaScript, with reduced motion, in print, and when it is already on screen at load (checked in a headless
  browser: armed and fully masked before it scrolls in, row delays 0, 135, 270 and 405ms, at rest by about 1.3s).
- **Where this departs from `DESIGN.md` (unchanged, so say if you want it updated):** section 9 says the track is the
  one scroll-driven moment, so this is a second one. Section 4 keeps red for the primary action and allows one red
  element in a viewport and no other background band: the last sentence is red and the section has a light grey ground, at
  Mel's request, so with the red nav button there are two reds on screen. Section 3 says no justified text; the first three
  rows are justified at Mel's request for equal widths (1 to 2% stretch). The statement is serif step-6 (the H1's size),
  so the page no longer has a pull quote.
  The quote, its approval flag and the credentials stay in `coach` in the data file; nothing on this page shows them.
- Words on the page: 541 on the local draft, about 512 published, against a budget of 500 (the statement is the same words).

## Questions section (Mel, 2026-12-14)

- Arranged like the homepage FAQ: the heading on top, the five questions under it, the closing line and button
  below. Components are unchanged (same accordion). The heading is flush left, not centred as on the homepage, because
  `DESIGN.md` bans centred text blocks; say if you want it centred.
- New heading, [Draft] for Grant: "Questions about the 12 Driving Forces® assessment" (`faqHeading` in
  `lib/assessments/assessments.ts`). It names the assessment for search; the FAQ schema is unchanged.
- Answer width (Mel, 2026-12-15): each answer is `max-w-[66ch]` (`MEASURE_WIDE` in `lib/design/grid.ts`), 710px at 1440
  and three lines (was 50ch, four lines), about 85 characters a line against `DESIGN.md`'s 70. `Questions` has a new
  `measure` prop; only this page passes the wider one, so the collection page is unchanged. To go back, remove the prop.
- Widths: heading and list in columns 2 to 11 (909px at 1440, the homepage's column is 896px), so the block is
  centred on the page (columns 1 to 10 left it about 90px left of centre); 48px between them. The heading breaks as "Questions about the / 12 Driving Forces® assessment" on desktop and tablet.

## Width: the page now matches the nav's initial state (Mel, 2026-12-15)

- **What changed:** all Driving Forces sections (and the track's head and panels) use `WIDE` in `lib/design/grid.ts`:
  1238px of content from a 1344px window up, with the nav's own margins below that (53px from 1024px, 41px from 640px,
  23px on a phone). It was `CONTAINER`, 1096px. Measured against the nav's logo-left and button-right edges at ten widths
  (1920 to 390): equal to the pixel, no sideways overflow. Nothing in the nav was touched. The collection page
  (`/assessments`) still uses `CONTAINER`.
- **Knock-on:** the hero headline sets in 3 lines (was 4) and keeps a 24px gap to the image; the track holds its 240px
  circles with no clipping; section 5's image is six columns, 608px at 1440 (4:5, 760px tall) with its `sizes` hint
  updated; the report page (3b) is 712px wide at 1440 and the week map (3c) 712px, with every task still on one line;
  the statement stays at 14.5em and is centred (94px each side at 1440).
- **Driving Forces page corners (Mel, 2026-12-15):** rounded like the nav. 10px (`rounded-lg`, the site's `--radius`) on
  the section 5 image, the report page and the week map (`border-radius` in `assets.css`); the hero image is square again
  (Mel, 2026-12-15: "remove the corner radius on the hero image"); 8px
  (`rounded-md`) on the red buttons, as the nav's CTA. Left square: the grey statement band (it spans the window), the
  track's circles (already round) and the FAQ. `DESIGN.md` section 6 says square corners and 2px buttons: unchanged.
- **The report page and the week map play once, in view (Mel, 2026-12-15, "alive, not static"):** new
  `StagedFigure.tsx` (sets `data-stage` armed/shown and `data-flow`) and `alive.css` (all the motion, no opacity).
  Report: highlight sweep, pen loop (conic mask + `@property --df-sweep`), underline run, note pencilled in, 0.4s to
  about 6s. Map: per-group rules, curves, dot, name (`--g`, `--t` set in `WeekMap.tsx`), done by about 3.4s, then the dashes
  drift (8px/s, `df-drift`, the only loop) while on screen. Reduced motion, no JS, print, already-on-screen-at-load:
  finished and still. `assets.css` changed for it: `mark` and the underline are flat background layers (two
  `linear-gradient(var(--rp-x), var(--rp-x))`, allowed by the test as flat fills). **To go back:** render a plain
  `<figure>` in both components, delete `StagedFigure.tsx` and `alive.css`, and restore the `mark` fill and the
  `text-decoration` underline.
- **Slower reveals and count-up (Mel, 2026-12-15, after the track: "slow those down too"):** headings and the statement
  (they share the tokens, and a test keeps them equal) go from 850ms a row with 135ms between rows to **1200ms and
  180ms** (`reveal.css`, `statement.css`); the figures count for **2.2s** (was 1.5s) and start **220ms** apart (was
  150ms). **To go back:** 850ms / 135ms, 1500, `n * 150`.
- **Track pace (Mel, 2026-12-15, "too fast, I can barely keep up"):** `.df-track` is 800svh (was 400svh); `ForceTrack.tsx`
  maps the scroll so each pair rests in place for 20% of its stretch (`DWELL`) and slides with a mild ease (`EASE` 0.4);
  the fill window is 0.8 of a panel (was 0.5); `GLIDE` is 220ms (was 130). At 1440x900 one pair gets 1,109px of scrolling
  (was 475), its fill 665px (was 214), its rest 277px (was 24), its top slide speed 1.68x the scroll (was 2.65x). The
  page is about 3,600px longer on a 900px window. **To go back:** 400svh, `DWELL` 0, `EASE` 1, `--t` over 0.5, `GLIDE` 130.
- **Single-row headings (Mel, 2026-12-15):** "you haven't applied the animation on the more than assessment report". The reveal
  was on that heading, but on a window about 2000px wide it fits on one row, so all five words rose together and the
  ease-out-expo curve made it a pop of about 300ms. `useRowReveal` now numbers the words 0, 0.4, 0.8 ... (`WORD_STEP`, 72ms
  apart at the 180ms stagger) when a block fits on one row; longer headings and the statement keep their row numbers.
  Measured per animation frame at 2000px: words start at 32, 98, 174, 240 and 315ms and settle by 1.5s; at 1440 and 390px
  (two rows) the timings are unchanged. The same change removed the full stop from the headline and made the hero image square.
- **Motion, "more sleek" (Mel, 2026-12-15):** (1) six section headings use `RevealHeading` (words in masks, rows 180ms apart,
  1200ms, translate only; the hero `h1` stays plain on purpose, it is on screen at load); the statement and the headings
  share `useRowReveal.ts`. (2) `CountUp` counts the three figures from 0 (2.2s, 220ms apart, once; the real figure is in a
  `sr-only` copy). (3) `ForceTrack` eases `--p` towards the scroll (`GLIDE` = 130ms) and `track.css` fills with a
  rounded `circle()` front from the line side (`--fx`), for picks and for scroll. No smooth-scroll library was added (it
  would take the wheel away and fight the sticky track). Measured at 1440: headings rise from 59px below to 0 in about
  0.7s, row counts and heights identical to the plain version at 1440, 1024 and 390; figures 0 to 52, 19 and 10 in about
  1.1 to 1.5s with no width change; after a hard jump the track is within 2.5% in about 0.43s. **To undo:** swap
  `RevealHeading` back to `h2`/`h3`, `CountUp` back to its `span`, and restore the `inset()` clips and the direct
  `--p` write.
- **Hero from the top, nav floating (Mel, 2026-12-15):** the hero section starts at y=0 and is `min-h-svh`; the image
  runs from the top of the window to the bottom, with the nav card over it. Text keeps 4.5rem clear of the bar on a
  desktop and a phone (`pt-[4.5rem]`); the tablet's image band starts at the top (`sm:pt-0`). The nav is the white
  floating card at every scroll position on this page through a new opt-in prop, `alwaysFloat`, in `Nav.tsx` (an early
  return in the scroll effect and one prop; off by default, so every other page is unchanged). Checked at eight window
  sizes: image top 0, nav white, no overflow, headline 76 to 516px clear of the bar. This is the only edit to
  `Nav.tsx` in this stretch, and it was asked for. **To undo:** use `<Nav heroTheme="light" instantFloat />` as before
  and restore the hero's `mt-[4.5rem] ... min-h-[calc(100svh-4.5rem)]` classes.
- **Report page (3b), Mel 2026-12-15:** no caption under it, and no 4:5 minimum. The box is the text plus the page
  padding: 64px under the last line at 1440 (the same as above the header), 795px tall (was 890px, 4:5), 53 to 58px
  from 768 to 1024, 32px on a phone. Section 3b is still a screen tall, so the gap around it is unchanged.
- **3b and 3c text (Mel, 2026-12-15, "too narrow"):** the text blocks took the empty column beside their asset: 3b text
  is columns 8 to 12 (was 9 to 12), 3c text columns 1 to 5 (was 1 to 4), each with 24px of its own on the asset's side,
  so the gap to the asset is 48px. The block is 478px wide from 1344px up (was 397px), 345px at 1024px. The 3b heading
  sets in 3 lines (was 4) and the 3c heading in 2 (was 3). The assets did not change. 3c now uses column 5, which
  `DESIGN.md` section 2 says to leave empty.
- **For Mel:** `DESIGN.md` section 2 says the content width is about 1100px and that nav, content and footer share one
  container. The page is now the nav's width instead, so `DESIGN.md` is out of date for this page; the footer is
  untouched (it is the original). The nav shrinks to 1160px when the page scrolls, and the page does not follow it.

## Hero image: the booklet (Mel, 2026-12-15)

- **What changed:** the hero shows Mel's "Driving Forces Assessment Booklet" picture instead of the portrait of the man
  in glasses. Converted from the 2.4 MB PNG (1122 x 1402) to `public/assessments/driving-forces-hero.webp` (209 KB,
  quality 90, full size, mean difference from the PNG 1.6 of 255; `cwebp`, no metadata). It goes through `next/image`
  (served as resized WebP) like the other images. Desktop shows about 93% of it; tablet and phone bands are cropped to
  keep both page titles whole (clipped tagline only at 1000 to 1023px).
- **Before publishing, decide:** (1) it is a staged mockup with invented page text ("Chapter 1", "Understanding What
  Drives You."), not a TTI or BBTx deliverable; (2) it shows a printed book, and the page may not suggest clients get
  one unless that is confirmed; (3) `DESIGN.md` section 8 allows only real photographs of Grant and a real report page,
  so this is a departure; (4) the page now shows two different pictures of the deliverable (this book in the hero, a
  report with a TTI logo and invented scores in "What you get"). `hero.imageApproved` stays false and fails the
  publish test until one of those is settled.
- **Social card:** `seo.og` is still the man's photo, so the card's alt text now has its own entry instead of borrowing
  the hero's, and `hero.photoConfirmed` covers the card.

## 3a: the reader's picks and the scroll fill are red (Mel, 2026-12-15)

- **What it does:** each circle in the "Start with what drives you" track is now a button. The reader picks one side of a
  pair; red (the primary button's `#ca3726`) sweeps into the picked circle from the side its line is on over 300ms, its
  name turns white, and the line fills red from that circle across to the other. Clicking a pick again lets go; clicking
  the other side moves it. With reduced motion the red appears at once. Picks are
  kept in the component only (nothing stored, nothing sent). Works in the pinned layout and in the descent (checked in a headless browser, with the keyboard too; a tap on a
  phone and a vertical swipe across a circle both checked, the swipe scrolls and picks nothing).
- **Keyboard and screen readers:** the circles are tab stops with a pressed state, each pair is a labelled group, and a
  circle's description is attached to it. In the pinned layout, focusing a circle scrolls the page to bring its panel on
  screen (the one `scrollTo` in the file; wheel and scroll are still never intercepted). The pinned box now clips
  (`overflow: clip`) instead of hiding, so focus can't scroll it sideways.
- **`DESIGN.md` section 4** now reads "Red is for the primary action and for the reader's own picks in the Driving Forces
  track. Never decoration." That drops the old mention of the keyboard focus ring (the circles' and links' focus rings are
  still red in the code) and the "at most one red element in any viewport" sentence.
- **The scroll fill ("more lively"):** in the pinned desktop layout, scrolling also fills red through each pair as it
  arrives, in order: left circle (from the line side), then the line with a red dot at its head, then the right circle.
  It only ever moves left to right and the red stays behind the reader (it first unwound right to left as the pair left,
  which Mel found weird); scrolling back up undoes it, because it follows the scroll. The name turns white once the
  fill has covered it. A pick keeps its circle and the line lit and the other side gives its
  red back over 300ms. Since the mobile plan's step 1 (2026-12-15) the scroll fill also runs in the descent below 1100px and in
  short windows (`ForceTrack.tsx` writes `--t` per pair); it never runs with reduced motion, and not in browsers without
  `color-mix()`. It reverses the "nothing turns red on scroll" line of
  the picks brief, and it goes beyond `DESIGN.md` section 4 as now worded ("picks only"): decide whether to widen the
  rule or drop the scroll red.
- **Not built:** the picks brief's off-white progress dots and the final panel with a small red dot on each picked
  side. This page has neither (the progress curve was removed on 2026-12-12 at Mel's request, and there is no final
  panel). To add them, say what the final panel shows.
- **Open:** nothing tells a reader the circles can be picked (no hover caption, no hint line), and no copy was added.

## Section 5 redesign: "More than an assessment report." (Mel, 2026-12-14)

- **What changed:** the offer is now an editorial block: the report picture in columns 1 to 6, and in columns 8 to 12 the
  headline "More than an assessment report.", a description, the name "12 Driving Forces® Assessment & Coaching", four
  inclusions, "$599" (step-3, smaller than the headline) beside the button. The three numbered steps, the sentence under
  the price and the grey note are gone from the page, and nothing replaces them. The section is a screen tall again with the content
  centred (Mel, 2026-12-15); it had been only as tall as its content.
  Details are in the plan, section 5. The 2026-12-12 notes below are kept for the history.
- **The image is a mockup.** `public/assessments/driving-forces-report-mockup.webp` (converted from Mel's PNG,
  169 KB) shows the TTI Success Insights logo, invented scores and a printed booklet. It is for the local preview only:
  the page shows no note about it (Mel removed the two grey draft notes in this section on 2026-12-15), so the publish
  test, which fails until `included.image.approved` is true, is the only thing that stops it going live. Before
  publishing: replace it with an authorized visual (a TTI sample page with permission, or a corrected illustration), update
  its alt text in `lib/seo/image-alt.ts`, and do not imply a printed booklet unless one is included.
- **New proposed terms** (dotted underline on the local draft, not approved): "Individual coaching and interpretation"
  and "Practical recommendations for your work". The five of 2026-12-12 that this section no longer shows
  (two private sessions, written plan, the 60-minute sessions, written summary, within one business day) stay in
  `PROPOSED` on record. No session length, response time or facilitator is stated on the page.
- **For Grant:** are coaching, interpretation and recommendations part of this engagement; is the name right; the price.

## Section 5 and the draft markers (Mel, 2026-12-12, late)

- **Section 5** is now the offer on the left (columns 1 to 5: "What you get", "$599", "One assessment, two private
  sessions and a written plan.", the button, a grey note) and three numbered steps on the right (columns 7 to 12, a 1px
  ink rule on top, light rules between). The inclusions list, the label and value table and the "With" row are gone, and
  `PriceTable` is deleted. On a phone the price block is above the steps. Words in the plan, section 5.
- **Every figure and term in it is a proposal, not a confirmed fact.** They are in `PROPOSED`
  (`lib/assessments/assessments.ts`): $299 (Mel, 2026-12-15; it was $599), One 60-minute private debrief with Grant (it
  replaced "Individual coaching and interpretation" and the earlier two-session proposal), Practical recommendations for
  your work, written plan, about 15 minutes, written summary, within one business day. They show with a dotted underline on the local
  draft only; the dashed placeholder boxes are gone from the page (a missing detail is a grey dotted-underlined note).
  They also appear in the hero (the price), the FAQ answer on timing and the closing line.
- **Publishing is gated on them:** `termsApproved` must be true (and the engagement fields filled) or the publish test
  fails. In a preview build (`NEXT_PUBLIC_SHOW_DRAFTS=1`) the proposed terms show **without** the markers, as Mel
  asked; only a normal build hides the page.
- **Button note:** "We'll reply within one business day." while the button asks; "After you pay, you'll get your
  questionnaire link by email within one business day." once `CHECKOUT_LIVE` is true (the button then says "Buy the
  assessment"). Setting that flag is build step 5, not done.
- **Wording to settle with Grant:** "a written plan" (the sentence) against "a written summary" (step 3); and I read
  the brief's "then  written summary" as "then a written summary".
- **Words:** 573 on the local draft, about 547 on a published page, against a budget of 500.

## Round of 2026-12-12 (evening): section 2, spacing, text style, week map

- **Section 2** is now the heading, three sourced figures (52%, 19%, 10%, each linking its source) and one closing
  line; the three reader questions are gone. Spacing as briefed: 80px under the heading, a 1px ink rule and 20px above
  each figure, 96px under the figures; one column on a phone. The closing line starts on column 9 (the third
  figure's rule; column 5 until Mel asked for it "further to the right" on 2026-12-14) with balanced lines. Figure wording is as
  Mel supplied it; **all three differ from their sources' own wording** (Gallup's 19% is "somewhat or very likely";
  "very likely" alone is 3% to 4%). Details in `driving-forces-page.md`, section 2. Words on the page: 524 by the
  counter, against a budget of 500.
- **Space between sections** is 128px on a desktop, 96 on a tablet, 64 on a phone (half on each side of a section).
  `DESIGN.md` section 5 says so. Sections are still at least one screen tall (Mel's earlier request), so where content
  is shorter than the screen the visible gap is larger; it is never smaller. `lib/design/grid.ts` `SECTION` and the
  track's `--section` carry the values.
- **3b text position:** the heading and description are now level with the top of the report page (Mel: "align the right side on the same level on top"); they sat at the bottom before.
- **3b and 3c text style:** the heading and description take the 3a type (serif step-4, sans step-1). Placements are
  as before (Mel: "just the text style"). The headings are still `h3` elements, set in the serif that `DESIGN.md` keeps
  for H1 and H2.
- **Week map (A4)** is roomier from a 620px-wide box: 48px padding, 64px rows, the legend stacked, column heads and
  legend at step-0, force names at step-1. The tasks stay at step-0: one step up leaves under 50px for the curves in
  this column. Below 620px it keeps the compact size. Open for Mel: widening the map (for example from column 5)
  would allow bigger tasks.
- **Report page (A3)** has more room, with the same type: 64px round the page (10% of its width, between 32 and 64px;
  it was 9%), 56px under the header rule, 40px under the title, 32px between statements, line height 1.65. The line
  breaks are unchanged. The box is about 887px tall at 1440px (it was 787) and has an even margin on all four sides.
  On a phone: 32px above and below, 24px at the sides.

## SEO and credibility pass (Mel, 2026-12-15)

Built on the local draft from `docs/seo-aeo/DRIVING_FORCES_SEO_REVIEW_2026-12-15.md` (read section 9 there for the before-and-after copy, the technical review and the blockers). Nothing is published, committed or deployed; no OpenSEO credits were spent.

- **Confirmed by Mel (not yet by Grant in writing):** Dr. Grant Tate conducts every assessment debrief; his designation is "Certified Assessment Specialist"; TTI Success Insights developed the assessment. `engagement.facilitator` now holds "Dr. Grant Tate, Certified Assessment Specialist" (one of the publish gates is met). Not confirmed, so not claimed: licence, partnership, TTI-specific credential terms (OPEN-012 in `docs/seo-aeo/OPEN_DECISIONS.md`).
- **Metadata:** new description, "The 12 Driving Forces® motivation assessment with a private debrief by Dr. Grant Tate, Certified Assessment Specialist. For when your work changes." (147 characters; title and H1 unchanged). The Service markup has its own description without the designation (`seo.schemaDescription`).
- **Copy:** hero line names Dr. Grant Tate; the 3a introduction is the definition ("Developed by TTI Success Insights..."); the section 5 description names him and his designation; eight FAQs (three new, one replaced, one refined); the collection page's profile paragraph gains one sentence.
- **Sample report:** under the image in section 5, "View a sample assessment report" plus the grey note "Official TTI sample, PDF" (`included.sample`, `TTI_SAMPLE_REPORT`). The URL was checked on 2026-12-15 (200, PDF).
- **Internal links:** only from FAQ answers (`links`): `/team/grant`, `/coaching`, `/offerings/personal-assessment-coaching`, `/services/organizational-assessment`, and `/assessments` with `needs: "collection"`, which the page shows only when `SHOW_ASSESSMENTS`. The breadcrumb's "Assessments" crumb follows the same rule. Verified on production builds with both draft, Driving Forces published alone, and both published (the status file was restored byte for byte after each).
- **Not changed:** the live Personal Assessment & Coaching offering, `/team/grant`, the nav, contact panel and footer. No reverse link from the offering to Driving Forces (add it in the publishing change).
- **Track:** the pinned circles' size formula is now `clamp(160px, 100svh - 540px, 240px)` (was 500px) because the definition is one line longer.
- **Tests:** two new (`SEO and credibility pass`, `internal links`); the FAQ, description and tap-area tests were updated.

## "What you get": price, debrief and the Personal Assessment & Coaching inset (Mel, 2026-12-15)

- **Standalone terms:** the price is now a proposed **$299** (was $599) and the third inclusion is the proposed **"One 60-minute
  private debrief with Grant"** (was "Individual coaching and interpretation"). Both carry the dotted underline on the local
  draft and need Grant's approval (`termsApproved`). The earlier two-session proposals were removed from `PROPOSED`.
- **The inset:** under the offer, a compact block on the page's grayish white (`#f3f3f3`, the statement band's; it was a warm
  `#f5f3f0` until Mel asked for the grey on 2026-12-15; sharp corners, no border, shadow or rule). On 2026-12-15 Mel replaced its
  four lines (lead-in, name and $599, instruments, "two 60-minute sessions with Grant") with one sentence: "If you’d like to
  explore beyond your motivations, our **Personal Assessment & Coaching** engagement combines 12 Driving Forces®, DISC, and
  the Acumen Capacity Index with personalized coaching to help you better understand how you think, work and interact with
  others." The data is `included.alternative` (`before`, `after`, `link`); the name and the address are read from
  `lib/offerings/offerings.ts`, and the red text link "Explore the complete engagement" with a drawn arrow goes to
  `/offerings/personal-assessment-coaching`. The price, the sessions line and "with Grant" are gone, so the block states no
  price, session count or facilitator. It is the first link from the Driving Forces page to that offering outside the FAQ.
- **One centred group, close together (Mel, 2026-12-15):** from 1024px the picture and the text are one group centred on the
  page, 53px side margin, 56px between them, picture 660px at most, text 760px at most (639px each at 1440, was a 397px
  text column). `app/assessments/_components/offer.css` holds the maths. Mel's first ask was the picture at the page edge
  with wider text; it left the group off-centre, and centring the text alone left a 270px gap. All corners are 10px, the
  caption sits under the picture, the `sizes` hint is `(min-width: 1024px) 660px, (min-width: 768px) 34vw, 100vw`. The
  section is a screen tall; the 4:5 picture is not cropped. Tablet and phone are unchanged. The inset is on the statement
  band's grayish white (`#f3f3f3`). The group is wider than the 1238px container above 1344px, which `DESIGN.md` section 2
  does not allow.
- **Decisions this raised:** "Workplace Competencies" is **not** named, because the live page names three instruments and
  calls the fourth area "the professional skills you've developed". "With Grant" follows the brief; the live page says "a
  certified assessment specialist" (OPEN-012). Departures from `DESIGN.md`: a grey ground (the statement band's own), a red text link, a lead-in line
  above a heading, an arrow on a link, and square corners on a page that is otherwise rounded.
- **Layout:** one stack in columns 8 to 12 from 1280px; a strip across the page under both columns from 1024 to 1279px; full
  width on a tablet; after the offer on a phone, where the image is capped at 26rem. Checked in headless Chromium at ten widths
  from 1920 to 360px; not in Safari or on a real phone. Tests: the last test in `tests/assessments/assessments.test.mjs`.

## Where the content comes from

- Grant-approved: the question "What drives you in an AI-enabled world?" and the two opening paragraphs. Until
  2026-12-15 the question was the Driving Forces H1. After an SEO review (Mel: "make the headline straightforward") the
  H1 is "12 Driving Forces® assessment and coaching" [Draft] and the question, unchanged, opens the line under it
  (`hero.question`; `hero.proposition` starts with it). The Assessments menu card and the collection page's feature band
  still use the question on its own. The second paragraph appears only on the collection page. The ® in the H1 is a
  superscript and the box reaches 16px into the gutter from 1024px, so the name holds on one row from 1280px; below that
  it wraps after "12 Driving".
- Rewritten from BBTx's Drive material (TTI Basic User Guide, debrief guides, Finding Your Why): the twelve
  forces, the questionnaire, the report contents and the mark-up step. No questions or report text copied.
- Already on bbtx.ai: Grant's role, the IBM account, Personal Assessment & Coaching and $599, privacy wording.
- Marked [Draft] in the rework plan and unread by Grant: the hero sentence, the line under the three questions,
  the dark section's heading, the two blocks under it, the closing line and the trimmed answers.
- Proposed, unread by Grant: everything else. The collection page's one-line descriptions are from Mel's brief of
  2026-12-11; the fuller ones in the menu are from Mel's follow-up the same day.
- The "Assessment Overview" document reads as an AI-written answer addressed to Grant. Its ideas were used; it is
  not quoted as his. The Drive documents disagree on how the twelve forces are grouped into ranks, so the page
  does not state group sizes. Staying Relevant audio and video were not reviewed.

## Before publishing

Grant to confirm:

1. Fee, and whether it includes the assessment cost.
2. Number and length of sessions, and whether a written summary and next steps are included.
3. Who runs the debrief, and their TTI certification.
4. How long the questionnaire takes (the plan suggests about 15 minutes).
5. What happens after payment, and how soon the assessment link arrives.
6. All [Draft] copy, the pull quote and its wording, and two lines of credentials.
7. Permission to use TTI's name and materials, and whether a TTI sample report page may be shown.
8. That the mark-up exercise applies to individual coaching.
9. How this sits beside the $599 Personal Assessment & Coaching, and whether that page should link here
   (a test currently forbids a link from it until he decides).
10. The exact scope of that $599 engagement. Its live page says it includes DISC, 12 Driving Forces and the
    Acumen Capacity Index, while the collection calls DISC and Acumen "Coming soon" (meaning: not offered on
    their own). The fourth instrument is not named anywhere.

The hero is now Mel's booklet mockup (2026-12-15, see "Hero image" below), not a photo of a person. The man in
glasses (`/image5.jpg`, "Grant" according to the rework plan, unconfirmed) is still the social card. Its flag
(`hero.photoConfirmed`) and alt text are still to be set (step 2 below), and the hero image has its own flag
(`hero.imageApproved`).

Then:

1. Fill `engagement`, `coach.credentials` and `included.afterPayment` in `lib/assessments/assessments.ts`, move
   confirmed lines from `included.unconfirmed` to `items`, and set `coach.quote.approved` and `draftCopyApproved`.
2. Set `hero.photoConfirmed` (the social card photo), update the alt text for `/assessments/og/driving-forces.jpg`
   in `lib/seo/image-alt.ts`, and add `/image5.jpg` to the named-photo list in `tests/seo/images.test.mjs`; set
   `hero.imageApproved` once the hero image is replaced or approved.
3. Replace the grey boxes with assets A3 and A4, and connect the checkout ("Buy the assessment").
4. Change the statuses in `lib/assessments/status.ts` to `published` (Driving Forces first, or both together).
5. Add the two pages to `public/llms.txt`.
6. After deploying: request indexing in Search Console and mark the lead event in GA4.

A test stops publishing while any of 1, 2 or 3 (grey boxes) is missing.

## Photography needed

- A direct, calm portrait of Grant for the Driving Forces hero (the current one has a raised-hand gesture).
- Grant in a real one-to-one conversation.
- A better-lit working photo for the collection page than the workshop snapshot.

## Measurement

`offering_cta_click` (`offering_id: driving-forces-assessment`), `assessment_select` (collection to Driving
Forces), and the existing `generate_lead` after the server accepts the form. A click is not a lead. Events are
wired but were not observed in GA4, because analytics was blocked during testing.

## Validation (2026-12-12, rework step 4)

- `npm test` 220/220; `tsc --noEmit` clean; ESLint clean on the assessment folders; Impeccable detector no findings.
- Build succeeds. Both assessment routes 404, nothing in the sitemap, no draft wording in the public files.
- Headless Chrome on the dev server at 1440, 1024, 768, 600, 599 and 390px: map from 600px, list below; no task
  wraps; no sideways scroll; six type sizes (1440: 15.2, 19, 23.75, 37.1, 46.4, 72.5), two weights per family,
  no gradients or shadows, red only on the three buttons. The page content edges are unchanged (172 and 1268px at 1440).
- Visible words at 1440px: 381 of page copy, plus 147 inside the two illustrations (A3 and A4 and their
  captions) = 528 against the plan's 450. The plan does not say whether illustration text counts.
- Not done: Safari and Firefox, a real touch device, a screen reader on the A3 page and the A4 map, a
  full accessibility audit, a form submission.

## Copy taken off the Driving Forces page

Kept here in case Grant wants any of it back.

- Under "When work changes": the paragraph beginning "As AI changes the nature of work" (still on the collection
  page) and the question "I am expected to work with AI tools, and I am not sure how I feel about it."
- "Your report puts all twelve in order. The ones near the top tend to energize you. The ones near the bottom
  matter less to you, and work that depends on them can feel like effort."
- "One change, two people": a team starts using AI for first drafts; a strong Receptive force may welcome a new
  method, a strong Structured force may want to know how drafts are checked.
- Coaching topics: what motivates you at work; how uncertainty about AI may be affecting your motivation; working
  through concerns about AI; applying your motivations to new ways of working; practical adjustments.
- Grant's short biography on this page, and the heading "The person behind BBTx" (now read by screen readers only).
- The earlier illustrative marked-up excerpt (replaced by A3, which is the supplied page).
- Questions removed: "Do I need to use or understand AI?", "Who sees my results?" (folded into the results
  answer) and "Is there an assessment that covers more than motivation?"

## Adding the next assessment

DISC, Acumen Capacity Index and Workplace Competencies are "Coming soon": a name and one line each in
`lib/assessments/catalogue.ts`. Emotional Quotient was on the first list and is not on the four in Mel's second
brief, so it appears nowhere. When one is ready: confirm its commercial terms first, add its content block, and
write a page from the shared pieces in `app/assessments/_components/`, composed around what that assessment
measures rather than copied from Driving Forces. Add its status, inquiry label and sitemap entry, then give its
catalogue entry a `path` (the menu and collection pick it up; gate it on its own status, which today only
Driving Forces has).

## Validation (2026-12-12, the track)

- Tests, typecheck, lint, build: see the end of this section for the run. The old arc tests are replaced by tests
  of the track's rules (800svh, sticky, transform only, no snapping while pinned, no wheel
  or scroll-jacking code, no hover caption, the skip link, reduced motion).
- Headless Chrome, dev server. 1440x900: pinned at all three stops (pin top 0), 4.00 windows tall, `--p` 0, 0.5, 1
  gives 0, -2800px, -5600px. 1280x720, 1100x720 and 1920x1080 pinned with nothing clipped
  (foot 24px above the window's bottom). 1440x650, 768x1024, 600x900 and 390x844: swipe row. The area label sits 8px above the line, centred, wherever the
  panel is 620px or wider, and above the pair without touching a circle below that.
  Reduced motion at 1440 and 390: stacked, no pin. No sideways scroll anywhere. Keyboard: the skip link
  shows with the red ring and goes to What you get. Six type sizes page-wide; the band uses four.
- Words: 506 visible before the footnote came off, now about 492 (the counter says 497, which includes the five words
  of the skip link) against the budget of 500.
- Footnote removed (Mel, 2026-12-12): "12 Driving Forces® is an assessment from TTI Success Insights." no longer
  appears on the page (`forces.attribution` deleted). The ® name still appears in the intro. TTI naming permission is
  still open; whether the attribution belongs elsewhere (for example the site footer) is for Mel and Grant.
- Not done: Safari and Firefox (the pin uses `position: sticky`, container query units and `svh`, all current in
  both), a real touch device, a screen reader on the track, a long run of scrolling with the page's other scripts.

