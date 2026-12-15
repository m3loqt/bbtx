# Driving Forces page: rework plan

Read this with `DESIGN.md`. It sets the final sections, copy, assets and build order for the 12 Driving Forces assessment page.

**Published 2026-12-15 (Mel: "yes, publish both pages and push") with checks still open.** Everything marked [Draft] below is live and is still waiting for Grant's approval; so are the proposed terms, the two mockup images and the social-card photo (see `DRIVING_FORCES.publishOverride` and OPEN-013). Take it down by setting both statuses in `lib/assessments/status.ts` back to `draft`.

Markers used below:
- **[Draft]** copy that needs Grant's approval before it goes live.
- **[Confirm]** a fact or commercial term that stays a visible draft placeholder until confirmed. Never fill these in from guesses.

---

## The page at a glance

| # | Section | Ground | Layout | Its job |
| --- | --- | --- | --- | --- |
| 1 | Hero | Light | Text in columns 1 to 6; portrait full-bleed right | Say what it is and let people act |
| 2 | When work changes | Light | Heading columns 1 to 4; questions columns 6 to 12 | Name the problem in the reader's words |
| 3a | The 12 Driving Forces | Light, the page's own ground | Heading left; a pinned track of six pairs | Show the framework; the page's one bold element |
| 3b | See what energizes you | Light | Asset columns 1 to 7; text columns 8 to 12 | Show what they receive |
| 3c | Connect it to the work that is changing | Light | Text columns 1 to 5; asset columns 6 to 12 | Show how it answers the problem |
| 4 | A statement (it replaced "Who guides you") | Light grey, a trial | One paragraph of large serif, first row indented, the last clause red; as tall as its text plus padding | Say what a good assessment does |
| 5 | What you get | Light | Report image and a wide text column as one centred group (53px side margins, 56px between them); a screen tall, content centred | The decision |
| 6 | Questions | Light | Heading columns 1 to 4; accordion columns 6 to 12; closing line | Remove the last doubts |

**Word budget (an editorial guideline, not an SEO requirement; Mel, 2026-12-15):** aim for about 500 visible words on the page, not counting FAQ answers that stay closed. It was 450 until the twelve descriptions on the track became visible. Measured on the build (2026-12-12), with the footnote gone: about 492. After section 2 became three sourced figures the same counter read 524. After section 5 became the offer plus three steps it reads **573** on the local draft: about 26 of those are draft-only notes (the draft line and two grey notes), so about **547** on a published page, 47 over. The statement replacing the quote section (2026-12-14) brings it to **556** on the local draft (after the shorter three-line copy) and about **543** published, 43 over. Either raise the budget or cut elsewhere; not decided.

**Rhythm:** the space between two sections is 128px on desktop, 96 on a tablet and 64 on a phone (half of it as padding on each side of a section, so two neighbours add up to the value); sections that are a screen tall keep that height. (Was 144px of padding on each side; changed 2026-12-12.) There is no background change anywhere on the page: 3a is on the same ground as the rest, in ink, and sections are separated by space alone. (Changed 2026-12-12 at Mel's request; the dark band is gone.)

---

## Width (Mel, 2026-12-15)

Every section of this page now uses the nav's own edges in its initial state (the bar is 1280px wide over the hero), not the 1096px content column: the content runs from the logo's left edge to the Schedule button's right edge, **1238px** from a 1344px window up, with margins of 53px (from 1024px), 41px (from 640px) and 23px on a phone, which are the nav's page margin plus its padding and border. Measured in the browser at ten widths (1920 to 390): the content edges of all eight containers, the first panel of the track and the H1 equal the nav's logo-left and button-right edges to the pixel, with no sideways overflow. In code: `WIDE` in `lib/design/grid.ts` (the collection page keeps `CONTAINER`, 1096px). The 12-column grid is the same with wider columns (81px at 1440 against 69px), so every column span in this plan is unchanged and the blocks are wider. The track's edge maths (`--left`, `--pw`, `--side`) and the skip link use the same numbers. The statement keeps its 14.5em width (its breaks depend on it) and is now centred in the wider content. The nav shrinks to 1160px once the page scrolls; the page does not follow that. `DESIGN.md` section 2 still says to keep about 1100px for this page (see the handoff).

## Corners (Mel, 2026-12-15: "bring back the corner radius", the nav and the whole page)

Rounded again, as the site's other pages and the nav. The nav, its menus and the contact panel are back to the committed radii. On this page: 10px (`rounded-lg`) on the section 5 image, the report page and the week map; 8px (`rounded-md`) on the red buttons. The hero image (square again since Mel's request of 2026-12-15; it runs to the window edge) and the full-width grey statement band stay square. This supersedes "square corners" in `DESIGN.md` sections 1 to 6 for this page; `DESIGN.md` itself is unchanged.

## Motion across the page (Mel, 2026-12-15: "more sleek, add animations, smoother scrolling")

Three additions, all once-only or driven by the scroll, all off with reduced motion and absent without JavaScript:

- **Section headings rise in row by row**, the statement's masked reveal (a heading that fits on one row, such as "More than an assessment report" on a wide window, has its words follow one another 72ms apart instead, so it does not pop up as one block; Mel, 2026-12-15): each word in a small overflow-hidden mask, the words of a row together, the next row 180ms later, 1200ms each, ease-out-expo, a vertical translation only, no fade. Six headings: 2 (work), 3a (forces), 3b, 3c, 5 (included) and 6 (questions). `RevealHeading` renders a real `h2` or `h3` with its text and spaces in the server HTML. The statement and the headings share one hook, `useRowReveal`. A heading already on screen at load is left plain. **The hero heading is not animated**: it is on screen at load, and playing it then would flash the finished text first.
- **The three figures count up from 0** (`CountUp`): 2.2s, ease-out-expo, staggered 220ms from 768px (where the three sit side by side and arrive together; stacked on a phone each starts the moment it arrives, no stagger: mobile plan step 3, 2026-12-15), once, when the list scrolls into view. **The three source links have a 44px tap area on touch screens** (an invisible box 14px above and below and 8px either side of the 18px link; a mouse is unchanged; same step). The visible digits count; the real figure sits in a visually hidden copy for screen readers and search engines. Tabular figures keep the boxes the same width.
- **The two assets play once, in view (Mel, 2026-12-15: "make this feel alive and not static").** `StagedFigure` arms each figure and shows it when 45% is on screen (not at all with reduced motion, without JavaScript, in print, or if it is on screen at load); `alive.css` holds every move, and nothing fades. **3b, the report, is marked up in the order a client would mark it:** the highlighter sweeps its two lines (400ms in, 1.5s), the pen loops "proven" clockwise (2.2s, 1.0s, a conic mask opened by an angle), the underline runs its three lines (3.5s, 2.0s) and the margin note, rule and words together, is pencilled in from the top (4.7s, 1.3s). About 6s in all. **3c, the week map, draws one group at a time** (500ms apart; below 600px the same clock, turned downward: a group's lines are wiped open from the top in 1.1s, then the dot lands and the name is written on, and the dashes drift down towards the dot): each task's rule wipes open, the curve takes over 600ms later, the force's dot lands (1.3s) and its name is written on (1.45s); done by about 3.4s. **Then the dashed lines drift towards the force**, 8px a second, one dash period per turn (the one thing that keeps moving), group by group from 2.4s, only while the map is on screen and never with reduced motion. The phone list below 600px is not animated. Side effect on 3b: the highlight and underline are background layers, not a fill and a text underline, so the underline crosses descenders (like a pen) and the highlight's second line starts flush with its text.
- **The track was too fast, so it is slower (Mel, 2026-12-15: "I can barely keep up").** Measured at 1440x900, before and after: one pair got 475px of scrolling and now gets 1,109px; its red fill took 214px of scrolling and now takes 665px; it rested for 24px and now rests for 277px; it slid at up to 2.65 times the scroll speed and now at most 1.68. The pinned run is 800svh (it was 400svh), each pair rests in place for a fifth of its stretch (`DWELL`), the slide between rests is mostly a straight run (`EASE`), the fill starts when the pair is 0.8 of a panel away (it was 0.5) and the glide is 220ms. Cost: the track is eight windows of scrolling, about 3,600px more on a 900px window. The dials are `.df-track` height, `DWELL`, `EASE`, the fill window (`--t`) and `GLIDE`.
- **The track glides and its red fills like a liquid.** The scroll value is eased towards, not written as it arrives (`GLIDE` = 130ms, frame-rate independent): after a hard jump the track is within 2.5% of the scroll position in about 0.43s and settles exactly; a reload part-way down starts there. The red front is a rounded edge that spreads from where the line meets the circle (a `circle()` clip, not a flat `inset()` wipe), for the pick and for the scroll. The name turns white once the front covers it (from 0.85 of the way).

Not built: page-wide smooth scrolling (inertia). That needs a library such as Lenis, which takes the wheel away from the browser and would fight the sticky track; the statement's brief ruled out scroll hijacking and new dependencies. Native scrolling stays. `DESIGN.md` section 9 (one scroll-driven moment, nothing animates on scroll) is unchanged and no longer describes this page.

## 1. Hero

**Layout.** Text sits in columns 1 to 6, vertically centred against the image. The image runs from the very top of the window to the bottom of the hero and bleeds to the right edge of the viewport; the floating nav sits over it (Mel, 2026-12-15, "image pushed max top, nav already floating"). The hero section starts at the top of the page and is one screen tall (it was 80vh, at most 760px, then a screen less the bar's height). On a desktop and a phone the text keeps 4.5rem clear of the bar; on a tablet the image band is first and starts at y=0. On this page the nav is the white floating card from the first paint, not the transparent bar over the hero: `<Nav heroTheme="light" alwaysFloat />`, a new opt-in prop (off by default, so no other page changes). Square corners.

**Image (Mel, 2026-12-15).** The hero image is no longer the portrait of an unconfirmed man (`/image5.jpg`); it is Mel's "Driving Forces Assessment Booklet" picture: an open book on a wooden desk beside a coffee cup, left page "Chapter 1 / Driving Forces Assessment", right page "Understanding What Drives You." with a short paragraph and three half-circles. Converted from the 2.4 MB PNG (1122 x 1402) to `public/assessments/driving-forces-hero.webp` (209 KB, quality 90, same size, mean difference 1.6 of 255), served through `next/image` like every other image. On desktop the box is close to 4:5 so about 93% of the picture shows; on a tablet and a phone it is a wide band, cropped at 40% and 42% down so both page titles stay whole (the tagline clips only in the 1000 to 1023px range, where the band is 2:1). Alt text describes the picture and does not say clients receive a booklet. **Open, and blocking publication** (`hero.imageApproved` is false): it is a staged mockup with invented page text, it shows a printed book that the engagement is not confirmed to include, and `DESIGN.md` section 8 allows only real photographs of Grant (and a real report page). The social card for this page (`seo.og`) is still the man's photo, so `hero.photoConfirmed` now covers that card.

**Content, in order:**
1. H1 (serif, step-6): [Draft] "12 Driving Forces® assessment and coaching" (Mel, 2026-12-15, after an SEO review: the headline names the instrument, as the pages that rank for it and this page's title tag do; before this it was Grant's question below). The ® is a superscript, so the name stays on one row from 1280px; below that it wraps after "12 Driving".
2. One sentence (sans, step-1, two lines at most). [Draft] "What drives you in an AI-enabled world? A private debrief with Dr. Grant Tate, for when your work changes." Grant's approved question is kept word for word and opens the line (it was the H1). The Assessments menu card and the collection page's feature band still use the question on its own. (Dr. Grant Tate added 2026-12-15: Mel confirmed he conducts every debrief.)
3. Primary button and fee, side by side. Button text: "Ask about the assessment" until the Gumroad checkout is live, then "Buy the assessment". Fee as plain text beside it: [Confirm].

**Removed from the current hero:** the separate "12 Driving Forces® Assessment & Coaching" line (now part of the sentence), the "See how it works" link, and the helper line under the button.

**Mobile.** Portrait first, cropped to 4:3 (wider than tall) with the face in the upper half, then the H1, sentence and button. The button must be fully visible on a 390 × 844 screen without scrolling. If it is not, move the portrait below the button.

---

## 2. When work changes

**Layout.** H2 in columns 1 to 9. Eighty pixels below it, three figures, one per four columns (one column on a phone; two columns each of six on a tablet). Each figure has a 1px rule above it in the ink colour and 20px of padding, then the number, a caption and the source. Ninety-six pixels below the figures, one closing line from column 9 (column 5 on a tablet), so its left edge is the third figure's rule (it was column 5, under the middle figure, until 2026-12-14). No background change from the hero.

**Content:**
- H2 (serif, step-4). [Draft] "When work changes, experience can start to feel like it counts for less."
- Each figure: the number in the sans at step-6, regular weight, tabular figures; a caption at step-0, at most about 19em wide; the source as an underlined step--1 link in grey, opening in a new tab.
  - "52%" / "of U.S. workers are worried about how AI will affect the workplace." / Pew Research Center, 2025 (pewresearch.org, 25 February 2025)
  - "19%" / "of workers think AI is likely to eliminate their job within five years." / Gallup, 2026 (gallup.com, "AI not reassure workers, managers do")
  - "10%" / "of workers aged 55 to 64 strongly expect AI to help their job. Among younger workers, it is twice that." / ADP Research, 2026 (via Fortune, 25 March 2026)
- Closing line (step-1, ink colour, balanced lines). [Draft] "The usual answer is to learn the new tools. That helps, but it is not the whole answer."

**Cut:** the three reader questions, and (earlier) the long opening paragraph.

**Figures to check before this is published (checked against the three pages on 2026-12-12; all three numbers match):**
- Pew says "About half of workers (52%) say they're worried about the future impact of AI use in the workplace." The caption paraphrases it.
- Gallup's 19% is workers who say their job is "somewhat or very likely" to be eliminated by AI (Q1 2026). "Very likely" alone is 3% to 4%. "Is likely to eliminate their job within five years" drops the "somewhat or" and states the five years, which the article gives only in its method note.
- The ADP 10% and 20% come from Fortune's report of ADP Research's "Today at Work 2026" (survey collected late summer 2025): 20% of young workers (aged 18 to 26) and 10% of workers aged 55 to 64 "strongly agreed AI would positively impact their jobs in the next year". "Younger workers" is wider than 18 to 26, "help their job" is looser than "positively impact their jobs", and "in the next year" is missing. The primary ADP report was not read.

---

## 3. The 12 Driving Forces

One section with one H2, in three parts. Part 3a is a pinned track on the page's own ground, with no band. Parts 3b and 3c follow on the light ground as H3s under the same H2, moving from the framework to what it means for the reader.

### 3a. The track of twelve (the page's own ground)

**Copy:**
- H2 (serif, step-4), flush left in columns 1 to 6, capped at 9em so it sets in two lines at every width, "Start with what / drives you" (Mel, 2026-12-15, "visual text balance"; the two lines measure 7.1em and 4.8em, closer than "Start with / what drives you" at 4.6 and 7.3). [Draft] "Start with what drives you"
- Introduction (sans, step-1), columns 8 to 12, one sentence, definition first (Mel, 2026-12-15): "Developed by TTI Success Insights, the 12 Driving Forces® assessment explores the underlying motivations that influence your behavior, decisions and engagement at work." (It was "...looks at why you do what you do: six areas of motivation, each with two sides." A two-sentence version that kept the six areas pushed the first pair's text past the pinned frame at 1100x720, so the six areas are left to the track and FAQ 2.)
- Under the introduction (step-1, secondary colour; it was step--1 until 2026-12-14): "Neither side is better. Your report puts all twelve in your order, from what energizes you most to what matters least."
- No footnote. The line "12 Driving Forces® is an assessment from TTI Success Insights." was removed from the page at Mel's request on 2026-12-12.
- Skip link: "Skip to what you get"
- Each panel: the dimension name, the two forces, and each force's one-line description from the current draft (Knowledge: Instinctive, Intellectual; Utility: Selfless, Resourceful; Surroundings: Objective, Harmonious; Others: Intentional, Altruistic; Power: Collaborative, Commanding; Methodologies: Receptive, Structured).

**Desktop (1100px and wider): a pinned horizontal track.**
- The band sticks while normal vertical scrolling moves a track of six panels sideways, one per pair. Transforms only. No wheel hijacking, no scroll snapping. About 4 viewport heights in total.
- Each panel shows two circles about 240px wide, joined by a 1px line, both solid ink (#111111) on the page's ground, no fill; the dimension name (step-1, secondary) centred just above the line, between the circles (above the pair on a panel too narrow to fit it); the force name inside each circle (serif, step-1); and its one-line description underneath (sans, step-1, at most 28 characters per line). Mel set all four of these at step-1 on 2026-12-14, to match the description under the 3b heading; they were step--1, step-0 and step-0 before. `DESIGN.md` still lists force names at step-0; this page follows the plan.
- The next panel peeks about 10% at the right.
- The H2, the introduction and the "Neither side is better…" line stay fixed at the top.
- A "Skip to what you get" link appears on keyboard focus.
- There is no hover caption.
- **Picks (Mel, 2026-12-15).** Each circle is a button; the reader picks the side that sounds more like them, one side to a pair. A pick is the only red in the track, in the primary button's red (`#ca3726`): red sweeps into the picked circle from the side its line is on over 300ms and the name turns white; the line fills red from the picked circle across to the other circle (and leaves the same way); clicking a pick again lets go, clicking the other side moves it. With reduced motion the red appears at once. Scrolling never makes a pick. Picks live in the component only; nothing is stored or sent. Keyboard: the circles are tab stops (a pressed state for screen readers, the pair is a labelled group), and focusing one in the pinned layout scrolls the page to bring its panel on screen. `DESIGN.md` section 4 now reads: "Red is for the primary action and for the reader's own picks in the Driving Forces track. Never decoration."
- **The scroll fill (Mel, 2026-12-15, "more lively").** In the pinned layout and, since the mobile plan step 1, in the descent below 1100px (never with reduced motion), red also fills each pair as it arrives at the reading position, driven by the scroll value and always moving left to right as the reader scrolls on: the left circle fills from the line side, then the line fills with a red dot at its head (the dot is biggest half way and gone when the line is full), then the right circle fills; the name turns white once the fill has covered it. A pair is fully red when it rests and stays red behind the reader; it never empties as it moves on (scrolling back up undoes it, since it follows the scroll). Below 1100px, on short windows and with reduced motion there is no scroll value, so nothing is lit by scroll. A pick keeps its own circle and the line lit and the other side gives its red back over 300ms, so a pick still reads when the pair rests lit. Only where the browser supports `color-mix()`; elsewhere nothing is lit by scroll. This reverses the earlier "nothing turns red on scroll" line in the picks brief; `DESIGN.md` section 4 does not cover it (see the handoff).
- **Not built, because this page has no such thing:** the picks brief's off-white progress dots (the progress curve was removed on 2026-12-12) and a final panel with a small red dot on each picked side. The one dot is the red head of the line's scroll fill.

**Everywhere else, the descent** (mobile plan, `driving-forces-mobile-plan.md`, step 1, Mel 2026-12-15 "go"): below 1100px, in a window under 720px tall, and with reduced motion, there is no pinning and no sideways row. The six pairs stack and the page scrolls straight down through them. From 640px a pair is horizontal, as on the desktop (240px circles, shrinking with window height to 120px in phone landscape). Under 640px a pair is vertical: circle (128px) with its description beside it, a 56px line, circle, description; names and descriptions at body size (a 128px circle cannot hold the larger one). The scroll fill runs here too: `ForceTrack.tsx` writes `--t` per pair as it passes the reading position (starts when its top crosses 80% of the window, complete when its centre crosses 45%), glided like the pinned track; the red is the same, turned a quarter on a phone (first circle fills from its bottom edge, the line fills downward with the dot, the second circle fills from its top). Picks work by tap. With reduced motion: the same stack, nothing lit by scroll. The old swipe row is gone (it hid 10 of the 12 forces behind a gesture).

**Build note.** Keep the six continua in one data file (names, one-liners, order); the track reads `forces.pairs`. One list of panels serves every layout, so the reading order is the same in each. The script only writes one number (how far through the pinned scroll the reader is); the layouts and the movement are CSS. There is no progress indicator: the progress curve with six dots was built and then removed at Mel's request on 2026-12-12. Added when built: the track pins only in a window at least 720px tall; in a shorter window it is the swipe row, because the band would not fit. The circles shrink from 240px to 160px as the window gets shorter. Descriptions are capped at 20ch, about 26 characters a line in this sans.

### 3b. See what energizes you (light ground)

**Layout.** Asset A3 in columns 1 to 7, with no fixed shape (it was 4:5 until 2026-12-15, when Mel found too much empty space at the bottom of the page): it is as tall as its text plus the page padding, 64px under the last line at 1440, the same as above the header; 795px tall at 1440 (it was 890px). No caption under it either (Mel, 2026-12-15); it is still not a real report, so say so wherever it is shown outside the draft. Text in columns 8 to 12 (it was 9 to 12 until 2026-12-15, when Mel found the text too narrow), with 24px of its own on the asset's side so the gap to the grey page is 48px; its top level with the top of the asset (it was aligned to the bottom until 2026-12-12). The text block is 478px wide from a 1344px window up (it was 397px).

**Copy:**
- Heading (serif, step-4, as the 3a heading; still an `h3`). [Draft] "See what energizes you, and what wears you down"
- Description (sans, step-1, as the 3a description), under 40 words. [Draft] "Your report puts the twelve forces in your order and describes what each means for you at work. Before you talk it through, you mark it up: what fits, what does not, and which words you would change."

### 3c. Connect it to the work that is changing (light ground)

**Layout.** Text in columns 1 to 5 (it was 1 to 4 until 2026-12-15, when Mel found the text too narrow; this uses column 5, which `DESIGN.md` section 2 says to leave empty), with 24px of its own on the asset's side so the gap to the map is 48px, aligned to the top of the asset. The text block is 478px wide from a 1344px window up (it was 397px). Asset A4 in columns 6 to 12 (about 629 × 653 at 1440px).

**Copy:**
- Heading (serif, step-4, as 3a; still an `h3`). [Draft] "Then connect it to the work that is changing"
- Description (sans, step-1), under 40 words. [Draft] "Together, we look at which parts of your work feed your strongest forces, which parts AI is likely to change, and one practical step to take next."

**Why 3b and 3c differ.** Two blocks that mirror each other exactly read as a template zig-zag. They differ in asset shape (portrait against landscape) and in column split (7 and 4 against 4 and 7). Since 2026-12-12 both texts are top-aligned with their asset (3b was text low). Do not add a third alternating block.

**Text style (Mel, 2026-12-12).** 3b and 3c take the type of the 3a header: the heading in the serif at step-4, the description in the sans at step-1. Their placements stay as above; only 3a sets the heading and description side by side.

**Mobile.** For both: heading, description, then the asset at full width.

---

## 4. An editorial statement

Mel, 2026-12-14: this replaced "Who guides you" (Grant's pull quote, attribution, credentials note and "About Grant" link). Those still live in `coach` in `lib/assessments/assessments.ts` for the collection page and for later; the hero carries Grant's portrait.

**Layout (Mel, 2026-12-14, latest).** One plain paragraph of large serif on the light grey `#f3f3f3` that the report page and week map use, running edge to edge. It is as tall as its text plus the space between sections inside the grey (128px at 1440, 96 on a tablet, 64 on a phone): 563px at 1440, 532 at 1024, 371 at 768 and 456 at 390. It was a screen tall for a moment; Mel asked to reduce it. It is a trial: `DESIGN.md` allows no other background band. No photograph, no card, no rule, no graphic.
- **Indent:** only the first row steps in, like a paragraph: an em (72px at 1440) from 640px, half an em on a phone. The other rows start at the left edge.
- **Rows:** Mel asked for rows of the same width. The paragraph is 14.5em wide (in ems, so the words break the same way at every size; any width from 14.3 to 15.05em gives the same breaks) and comes out as four rows: "Understand what drives you," / "recognize what brings out your" / "best, and make more informed" / "choices about your work." From 640px the first three rows are justified: they are already 98 to 99% full, so the spaces stretch only 1 to 2% and the three rows end on one edge (right edge 1226px at 1440). The last row is left as it is (80%), like the end of a paragraph. Full justification was tried first and stretched the short last row's spaces by about 17%, so it is not used. On a phone it wraps to the screen, flush left, avoiding a one-word last row.

**Copy.** [Draft] One sentence (Mel, 2026-12-14). It was three sentences with full stops ("Understand what drives you. Recognize what brings out your best. Make more informed choices about your work."); Mel asked whether "...and make more..." reads better than having a period, and in a paragraph that flows it does, because a full stop fell part-way along a row. Set in the serif, heavier weight, ink, at **step-6 from 1024px up** (72px at 1440, the largest size there is) and step-4 below it, leading 1.06 and 1.1:

"Understand what drives you, recognize what brings out your best, and make more informed choices about your work." The last clause, "and make more informed choices about your work.", is in the brand red, `#ca3726`.

**Motion (the page's second scroll-triggered moment, after the track).** Each word sits in its own small mask (overflow hidden). When the block scrolls into view, the words of a row slide up from below their masks together and the next row follows: translateY 115% to 0 (the brief said about 110%; the masks have a little padding for descenders, so 115% hides them), 1200ms, exponential ease-out, 180ms between rows, once. `Statement.tsx` measures which row each word is on, and again when the width or the font changes. Only a vertical translation moves: no opacity or fade. Native CSS and an IntersectionObserver; no dependency, no pinning. Plain visible text without JavaScript, with reduced motion, in print, and when the block is already on screen at load.

**Where this departs from `DESIGN.md`.** Section 4 keeps red for the primary action and the focus ring, allows one red element in a viewport and no other background band: the last sentence is red and the section is grey, at Mel's request, so with the nav button there are two reds on screen. Section 9 allows one scroll-driven moment (the track); this is a second. Step-6 is the H1's size and the page now has no pull quote. `DESIGN.md` is unchanged.

---

## 5. What you get

**Redesigned by Mel on 2026-12-14** as an editorial offer: the report picture beside the offer, no numbered steps. It replaces the 2026-12-12 version (price at step-6, a sentence, three numbered steps). The steps are not moved to another section: the page is meant to get shorter. [Draft] The copy below is Mel's and waits for Grant.

**Layout.** A screen tall with the content centred, like the sections around it (it was only as tall as its content until Mel asked on 2026-12-15). On a short window, where the content is taller than the screen, it is as tall as its content.
- **Desktop (1024px up) (Mel, 2026-12-15):** the picture and the text are one group, centred on the page, with the same margin on both sides and 56px between them. Mel first asked for the picture to run to the page's left edge so the text could be wider ("match the side margin of the image to the section above"); that left the group off-centre ("it is not centered anymore"), and centring only the text in its column left a 270px gap and the picture at the far left ("why is the image on the far left side"). So now: side margin 53px (the nav's smallest); the picture is 660px at most (4:5, not cropped, all corners 10px); the text column is 760px at most and takes the rest up to that; above 1702px the group is centred (222px margins on a 1920px page). At 1440px picture and text are 639px each (the text was 397px), at 1100px 469px each. The headline and description sit level with the picture's top, then the offer; from 1280px the Personal Assessment & Coaching inset is the third item of that stack, as wide as the column, and from 1024 to 1279px it is a strip across both columns under the picture, with a flexible empty row so any extra picture height lands under the offer. The maths is in `offer.css`. Below 1024px nothing changes.
- **Tablet:** the headline and description across the top, then the image (columns 1 to 3) beside the offer (columns 4 to 6), the offer's foot level with the image's foot.
- **Phone:** one column in the order headline, description, image, offer. The offer stays together: name, inclusions, price, button.

**Content, in this order (right column):**
1. H2 (serif, step-4): "More than an assessment report" (no full stop, Mel 2026-12-15). (This is the `id="included"` heading the track's skip link lands on; the link still says "Skip to what you get".)
2. Description, step-1 (Grant's part added 2026-12-15): "A personalized understanding of what motivates you, reviewed with you personally by Dr. Grant Tate, a Certified Assessment Specialist." (Was "...with professional guidance on applying your insights to your work."; the fourth inclusion says that already.)
3. The assessment's name, H3 (sans, step-1, heavier weight): "12 Driving Forces® Assessment & Coaching"
4. Four inclusions, step-0, a plain list with no rules or icons: "12 Driving Forces assessment", "Personalized assessment report", "One 60-minute private debrief with Grant", "Practical recommendations for your work". The last two are proposed terms: dotted underline on the local draft. (Mel, 2026-12-15: the third line was "Individual coaching and interpretation".)
5. The price "$299" (Mel, 2026-12-15; it was $599) at step-3 (sans, regular, tabular figures; smaller than the H2) beside the primary button, "Ask about the assessment" (`InquiryButton`, the site's inquiry form). A proposed term: dotted underline on the local draft.
6. **The comprehensive alternative (Mel, 2026-12-15).** A compact inset directly under the offer, on the page's grayish white (`#f3f3f3`, the statement band's own; it was a warm `#f5f3f0` until Mel asked for the grey on 2026-12-15; the red link keeps 4.5:1, it is 4.63:1). Sharp corners, no border, shadow or rule, no image. It was a lead-in line, the engagement's name with its price, an instruments line and a sessions line; Mel replaced all of that with one sentence on 2026-12-15, word for word: "If you’d like to explore beyond your motivations, our **Personal Assessment & Coaching** engagement combines 12 Driving Forces®, DISC, and the Acumen Capacity Index with personalized coaching to help you better understand how you think, work and interact with others." (sans, step-0, at most 66ch, the name in the heavier weight and kept on one line from 640px; "12 Driving Forces®" and "Acumen Capacity Index" carry no-break spaces so no line splits them). Under it, a red underlined text link, "Explore the complete engagement" with a drawn arrow, to `/offerings/personal-assessment-coaching` (same tab); from 1024 to 1279px, where the inset is a strip under both columns, the link sits to the right of the sentence. The name and the address are read from the live offering in `lib/offerings/offerings.ts`, never typed. **The price ($599), the sessions line and "with Grant" are no longer in the block**, so nothing in it waits for Grant (it states no price, session count or facilitator); it has no heading, so the section's headings are the H2 and the offer's H3. Not a draft term, so no dotted underline. Wording and where it departs from the brief:
   - **"Workplace Competencies" is not named.** The brief listed four instruments. The live page names three (DISC, 12 Driving Forces, the Acumen Capacity Index), calls the fourth area "the professional skills you've developed" and says the instruments are confirmed before the engagement starts. The inset says "four areas, including" the three, which is exactly the live page's claim.
   - **Sessions and facilitator are not stated.** The earlier "Two 60-minute private coaching sessions with Grant" line is gone with the rest, so the OPEN-012 question about Grant leading the live engagement's sessions no longer touches this block.
   - **Layout:** from 1280px it is the third item in the right-hand stack (the image keeps 4:5 and the stack sets the height). From 1024 to 1279px it runs across the page under both columns as a strip: the name left, the lines in the middle, the price right. On a tablet it is full width; on a phone it follows the offer, in one column. The image is capped at 26rem on a wide phone.
   - **`DESIGN.md` departures, all from the brief:** a grey ground that is not the page's own (section 4; it is the statement band's grey, so the page has one grey); red on a text link that is not the primary action (section 4); a line above a heading (section 3: no small labels above headings; it is set at body size in grey, as a sentence); an arrow on a link (section 7); and square corners where the rest of this page is rounded (section 6, Mel's 2026-12-15 round-corner request).

No draft note appears in this section (Mel removed the two grey notes on 2026-12-15: the mockup warning under the image and the "Draft only: a dotted underline marks a proposed term..." line). The dotted underlines on the proposed terms stay on the local draft.

**The sample report link (Mel, 2026-12-15).** Directly under the image, a text link "View a sample assessment report" (step--1, ink, underlined, no arrow, opens in a new tab with `rel="noopener noreferrer"`) and, beside it in grey, "Official TTI sample, PDF". It points to TTI's own seven-page sample, `https://images.ttisi.com/wp-content/uploads/2025/06/12110351/MarketingShortenedReport_12DrivingForces.pdf` (checked 2026-12-15: HTTP 200, `application/pdf`, 4.0 MB, last modified 12 June 2025). It is TTI's marketing sample, not the report a client receives, and the mockup above it is not that document either; the grey note is what says so.

**The image** is `public/assessments/driving-forces-report-mockup.webp`: Mel's PNG (1122 x 1402, 2.4 MB) converted to WebP at full size (169 KB, visually identical), shown with `next/image`, square, no border, frame or shadow, alt text in `lib/seo/image-alt.ts`.
- **It is an illustrative design mockup, not a TTI report.** It carries the TTI Success Insights logo, invented scores (86, 78 and so on) and a printed booklet, none of which BBTx can claim; `DESIGN.md` section 8 says never to invent scores. Local preview only: the page shows no note about it (removed 2026-12-15), so the publish test, which fails until `included.image.approved` is true, is the only thing that stops it going live.
- **Before publishing:** replace it with an authorized, accurate visual (a TTI sample page used with permission, or a corrected illustration) and update the alt text. Do not suggest that clients receive a printed booklet unless that is part of the engagement.

**Removed:** the three numbered steps ("Answer the questionnaire online", "Mark up your report", "Talk it through"), the sentence under the price, and the grey "We'll reply within one business day." note. The note's two versions stay in `included.note` for the checkout step (build step 5); no response time is stated on the page until it is confirmed. `CHECKOUT_LIVE` still switches the button label.

**Draft markers (whole page).** A proposed term has a dotted underline on the local draft (`npm run dev`) and nowhere else. `PROPOSED` in `lib/assessments/assessments.ts` holds seven: $299 (it was $599 until 2026-12-15), about 15 minutes, One 60-minute private debrief with Grant (it replaced "Individual coaching and interpretation"), Practical recommendations for your work, and three of 2026-12-12 that this section no longer shows (written plan, written summary, within one business day). The earlier "two private sessions" and "Two private 60-minute sessions online" are gone: the proposal is now one debrief. The fee and the duration still appear in the hero, the FAQ and the closing line; the rest are on record for Grant, not on the page.

**To confirm with Grant:** that one 60-minute debrief and practical recommendations are part of this engagement; the offering's name "12 Driving Forces® Assessment & Coaching"; and the $299 price.

---

## 6. Questions and close

**Answer width (Mel, 2026-12-15: "increase answer text container width").** Each answer now runs `max-w-[66ch]`, 710px at 1440 (it was `50ch`, about 540px) and three lines instead of four. In characters that is about 85 a line, past the 70 that `DESIGN.md` section 3 asks for, so it is a departure. Only this page: `Questions` takes a `measure` prop, the collection page keeps the shared 50ch, and the closing line under the list is unchanged. The list is still 1028px wide, so the answers fill about 70% of it.

**Layout (Mel, 2026-12-14: "follow the format of the FAQ section in the homepage… just rearrange, don't change the design of components").** Stacked like the homepage FAQ: the H2 and the accordion in columns 2 to 11 (909px, about the homepage's 56rem column, so the block is centred on the page and sits on grid edges), the H2 on top and 48px below it the accordion, then the closing line and button 96px below, flush left on the light ground. The accordion rows, plus/minus marks and rules are unchanged. The homepage centres its heading; this page keeps it flush left because `DESIGN.md` bans centred text blocks.

**Heading.** [Draft] "Questions about the 12 Driving Forces® assessment" (it was "Questions"): it names the assessment so the section reads on its own in search results, and it matches the FAQ schema on the page. "12 Driving Forces®" is held together on one line.

**Eight questions (Mel, 2026-12-15; five before).** Answers are 50 words or fewer, for Grant to approve. Full wording and the sources are in `docs/seo-aeo/DRIVING_FORCES_SEO_REVIEW_2026-12-15.md`, section 9.2.
1. What is the 12 Driving Forces assessment? (replaces "What does the assessment measure?": names TTI Success Insights as the developer, sets motivation apart from behavior and skill)
2. What are the 12 Driving Forces? (the six areas in TTI's order; the report ranks the twelve within you and also shows how your scores compare with the wider population)
3. Who will help me understand my assessment results? (Dr. Grant Tate, a Certified Assessment Specialist; links to his profile and to one-to-one coaching)
4. How is it different from DISC?
5. How is this different from Personal Assessment & Coaching? (purpose: focused on motivation and the changing work, against the live offering's four areas; links to that offering and, where visible, to the collection)
6. Will it tell me whether AI will replace my job? (No; does not measure AI readiness, diagnose anxiety, predict career success or determine job risk; the debrief connects motivations to the changing work)
7. How long does it take, and how will I receive my results? (Fold "who sees my results" into this answer.)
8. Can my organization arrange this for a team? (links to Organizational Assessment & Analysis)

Nothing in the page says "TTI certified", "partner", "authorized", "accredited" or "licensed": the licence and TTI's own credential terms are unconfirmed (OPEN-012). The FAQ links to the collection page and the breadcrumb's "Assessments" crumb appear only where that page can be visited (`SHOW_ASSESSMENTS`), so Driving Forces can publish first without a dead link.

**Cut:** "Do I need to use or understand AI?", "Who sees my results?" as its own question, and "Is there an assessment that covers more than motivation?"

**Close.** One line. [Draft] "Start with the questionnaire. It takes about 15 minutes." ("about 15 minutes" is a proposed term, dotted-underlined on the local draft.) Then the primary button. No dark band.

---

## Assets

| ID | Asset | Made how | Status |
| --- | --- | --- | --- |
| A1 | Hero portrait | Existing photograph | Ready. Optional: a calmer, direct-to-camera frame from the same shoot |
| A2 | Track of twelve | Code (CSS, a short script) | Built as a draft, spec in 3a |
| A3 | Report preview | Scan of a real TTI sample page, or an illustrative page built in HTML | Needs TTI permission for the real page |
| A4 | Your week, mapped | SVG in code | To build |

**A3, report preview.**
- **Preferred:** one text page from TTI's 12 Driving Forces sample report, such as the page describing the primary cluster, used only with TTI's written permission. Not TTI's graph or wheel.
- **Fallback (build this now):** a BBTx-written illustrative page set in the page fonts, with no scores (the "Illustrative example, not a real report." caption under it was removed on 2026-12-15 at Mel's request). It must not copy TTI's report design: no TTI logo, cover, layout, graphs or wording, and no page from anyone's real report.
  - Page title (sans, step-1): "What drives you at work"
  - Five statements (serif, step-0, generous line height):
    1. "You are energized by learning, and by understanding a subject well before you act."
    2. "You prefer proven methods and a clear plan, and you want to know why something is changing before you change it."
    3. "Helping other people succeed gives much of your work its meaning."
    4. "You may lose energy when work becomes a run of quick fixes with no time to understand them."
    5. "Under pressure, you may keep researching when a decision is already needed."
  - Mark-up: highlight statement 1; circle the word "proven" in statement 2; underline statement 4; one margin note beside statement 4 reading "More true since we started using AI tools."
- **Treatment:** flat on the off-white ground, rounded corners like the nav (10px; Mel, 2026-12-15), no shadow, no perspective. Crop it at the bottom edge so it reads as part of a document.
- **Mark-up** in graphite grey, drawn as SVG strokes over the page: one highlighted sentence, one circled word, one underlined phrase, and one short margin note in the sans at step--1. No handwriting fonts, and no red.
- Export at 1600 × 2000px in WebP or AVIF, with alt text that describes the page and the mark-up.

**A4, "Your week, mapped".**
- Left column, headed "A week of work": six generic tasks, for example writing the weekly status report, coaching a new supervisor, analysing last quarter's numbers, resolving a customer escalation, documenting a process, planning next year's budget.
- Right column: three forces, for example Intellectual, Altruistic and Structured.
- Thin lines connect each task to the force it feeds. Tasks likely to change with AI are set in secondary grey with a small open-circle marker, explained in a one-line key.
- Ink and grey only, set in the page fonts. Caption: "Illustrative example, not a real client."
- On a light grey (#f3f3f3), shared with A3, with padding. From 620px wide (the desktop column is 629px) it is the roomy size: 48px padding, 64px rows, the legend one line above the other, the column heads and legend at step-0 and the force names at step-1; the tasks stay at step-0, because one step up leaves the curves under 50px in this column. Narrower (550px at 1024px) it keeps the compact size: 32px padding, 48px rows, heads and legend at step--1.
- Mobile (below 600px), **branch and merge** (mobile plan step 2, Mel 2026-12-15 "go"): the same map turned to flow downward, in the same grey box. Each group is its tasks in a column (body size, AI-likely ones in grey with the open circle), a line from each task turning down a narrow gutter on the left and merging into the force's dot, the force's name in the serif beside the dot. Solid and dashed lines as on the wide map. The lines are one SVG per group, measured from the text by `WeekLines.tsx` (so a task that wraps, two of the six at 390px, only lengthens its line); nothing is drawn at fixed heights. The key now has both lines, the circle and the dashed sample. The old list's rules between groups are gone (space separates them). The list stays a real list: the circle's meaning is said aloud as "(likely to change with AI)". Without JavaScript the tasks and forces are all there, only the lines are missing.

No other imagery: no stock photographs, no AI-generated people, no decorative illustrations.

---

## Build order for Claude Code

Do one step per session. After each step, take screenshots at 1440, 1024 and 390px and stop for review.

1. **Structure and copy.** Put the six sections in order with grey placeholder boxes, sized to the specified proportions, for A3 and A4. Apply the copy above. Delete the removed sections. Fix the known issues listed in `DESIGN.md`.
2. **Grid, type and colour.** One container; the Utopia type and space tokens; the colour rules in `DESIGN.md`.
3. **The track.** Data file, the pinned desktop track, the descent below 1100px and the skip link. Test at 1440, 1280, 1100, 1024 and 390px, and with reduced motion.
4. **Assets.** Build A4 in SVG. Build the A3 fallback, and swap in the TTI page if permission arrives.
5. **Offer, questions and close.** Connect the Gumroad link once it exists.
6. **Review.** Run the `DESIGN.md` checklist and the checks below.

## Checks for this page

- [ ] At 1440 and 1280px, every pair's names and descriptions read in full at rest, and nothing is clipped.
- [ ] Below 1100px the track is the descent (pairs stack, no sideways row), and the page does not scroll sideways.
- [ ] The skip link appears on keyboard focus and lands on What you get. With reduced motion the six pairs stack.
- [ ] No more than 500 visible words before any FAQ answer is opened.
- [ ] No dark or tinted background bands; red only on the primary button.
- [ ] 3b and 3c differ in asset shape, column split and alignment.
- [ ] The three steps are the only numbered items on the page.
- [ ] Every [Draft] and [Confirm] item is either approved or still shown as a placeholder.

## Waiting on

- **Grant:** approval of the [Draft] copy (the section 4 statement included), who runs the debrief, and the proposed terms (the $299 fee, one 60-minute private debrief with Grant, the written plan or summary, about 15 minutes, a reply within one business day).
- **TTI:** permission to show a sample report page.
- **Gumroad:** the product link for the button.
