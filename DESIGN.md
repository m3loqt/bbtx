# BBTx design rules

These rules govern every visual decision on bbtx.ai. Read them before changing any page. When a rule and a request conflict, ask before breaking the rule.

The direction is Swiss in method, not in costume: a strict grid, few type sizes, generous space, one accent, and nothing on the page that does not help someone understand, trust or buy. It is not a newspaper layout with rules everywhere, and it is not a SaaS template with cards.

---

## 1. Intent

- **Audience:** experienced professionals and managers, roughly 45 to 65. They are skeptical of hype and read carefully.
- **Feeling:** calm, senior, precise. A well-made book from an independent publisher, not a startup landing page.
- **One bold thing per page.** On the Driving Forces page it is the 12 Driving Forces section. Everything around it stays quiet.

## 2. Grid

- **One container for everything.** Nav, page content and footer share the same max width and side margins. Keep the current content width (about 1100px). The logo's left edge, the H1's left edge and the footer's left edge are the same line. The nav button's right edge is the content's right edge.
- **12 columns** on desktop with a 24px gutter; 6 on tablet; 4 on mobile with 20px side margins.
- **Asymmetric by default.** A section heading sits in columns 1 to 4; its content sits in columns 6 to 12, with column 5 left empty. Use an even 50/50 split only when two things really are equal (the hero text and portrait).
- **Images** either run full-bleed to the viewport edge or snap exactly to column edges. Never a floating card with a shadow.
- **Alignment:** flush left, ragged right, everywhere. No centered text blocks, including the closing call to action. No justified text. The one exception is the Driving Forces track, a centred figure; its heading and text still align left.

## 3. Type

- **Two families, strict roles.**
  - Serif (the current display face): H1, H2, the twelve force names, and at most one pull quote per page. Nothing else.
  - Sans (the current text face): everything else, including H3, body, lists, buttons, labels, the price block and the FAQ.
  - Classic Swiss work uses one grotesk family. The serif stays because it is BBTx's voice, so it is used only where it carries meaning.
- **Six sizes only.** Generate a fluid scale at [utopia.fyi/type/calculator](https://utopia.fyi/type/calculator): min viewport 390, max viewport 1440, base 18px to 19px, ratio 1.2 to 1.25. Use these steps and no others:

  | Token | Role |
  | --- | --- |
  | step-6 | H1 |
  | step-4 | H2 |
  | step-3 | The page's one pull quote (serif) |
  | step-1 | Lead sentence under a heading; H3 |
  | step-0 | Body, lists, buttons, FAQ; force names (serif) |
  | step--1 | Captions, footnotes, form hints, legal |

- **Two weights per family:** regular and one heavier weight. No bold italic.
- **Measure:** body text 45 to 70 characters per line (`max-width: 66ch`). Line height 1.5 for body, 1.35 for lead text, 1.05 to 1.1 for display. Display sizes get slightly negative tracking (about -0.015em).
- **Sentence case everywhere.** No all-caps labels, no small labels above headings, no single word in a headline set in another colour or in italics.
- **Figures:** lining, tabular numbers for prices and step numbers.

## 4. Colour

- **Ground:** one off-white for the whole page (the current one).
- **Ink:** the current near-black for text; one grey for secondary text; one light grey for rules.
- **Red** is for the primary action and for the reader's own picks in the Driving Forces track. Never decoration.
- **One dark section per page:** the 12 Driving Forces. No other background bands. Separate sections with space, not with alternating grey and white.
- **Nav button:** on pages that sell something, "Schedule a consultation" in the nav is a text link, so the page's own buy button is the only red one.

## 5. Space

- 8px base. Tokens: 8, 16, 24, 32, 48, 64, 80, 96, 128.
- Space between sections: 128 desktop, 96 tablet, 64 mobile (Mel, 2026-12-12; this was "section padding 144" and meant the space between two sections, not the padding on each). Each section holds half on each side. Every section uses the same value.
- A section that is at least one screen tall keeps that height, so where its content is shorter than the screen the gap between two blocks of content is larger than this value; it is never smaller.
- Inside a section: heading to text 24; text to action 32; between list rows 16; caption to image 8.
- When something looks crowded, remove an element before shrinking the space.

## 6. Shape and surface

- Images and content blocks: square corners. Buttons and inputs: 2px radius.
- No shadows, no outlined cards, no gradients, no blur.
- Rules (1px, light grey) only between items of a list or table: the force pairs, the inclusions, the FAQ. Never around a section and never as decoration.
- Draft markers (Mel, 2026-12-12): a proposed value that Grant has not approved is shown with a dotted underline, on the local draft only; a detail nobody has proposed yet is a short grey step--1 note with the same underline. No dashed boxes. None of it may remain at publish.

## 7. The component kit

Use only these. Anything new needs a stated reason.

1. Primary button: verb plus object, no arrow or icon ("Buy the assessment"). The price sits beside it as text.
2. Text link: underlined, no arrow.
3. List with rules.
4. Label and value table (the price block). Not used on the Driving Forces page since 2026-12-12: its price is a figure beside the offer.
5. Accordion (FAQ), using a plain plus/minus in ink, not in red.
6. Portrait photograph.
7. Report preview image.

## 8. Imagery

- Real photographs of Grant only. No stock photography, no AI-generated people.
- Portraits: natural light, neutral background, direct and calm.
- At most one photograph per section.
- **Report preview:** a real TTI sample report page, used only with TTI's permission, with BBTx's own mark-up on top (circled words, underlines and margin notes, which mirrors how clients mark up their report in the debrief). If permission is not confirmed, label the preview clearly as illustrative. Never invent scores.
- Diagrams are built in SVG or HTML, set in the page fonts. No text inside generated images. Do not copy TTI's proprietary graphics.

## 9. Motion

- One scroll-driven moment is allowed, the Driving Forces track. Nothing else animates on scroll.
- Nothing animates on load.
- The FAQ accordion opens and closes in 150 to 200ms.
- Respect `prefers-reduced-motion`.

## 10. Words

- Each section: one heading, no more than about 40 words of body, then one list, table or image.
- Number only real sequences, such as the three steps. No "01 —" section numbers.
- A button says what happens, and the next screen uses the same words.
- Never state as fact who runs the debrief, the fee or the session length until confirmed. Until then they appear only as proposed terms with the dotted underline (on the local draft), and publishing needs the terms approved.

---

## Driving Forces page

The section-by-section plan is in `driving-forces-page.md`. Where it is more specific than this file, it wins for that page.

## Known issues in the December 11 draft

- "How it works" is numbered 1, 2, 4, 5.
- Step 2's description renders two strings on top of each other.
- The marked-up report card cuts a line off mid-sentence.
- The nav and footer container is about 70px wider on each side than the content container.
- Two dark bands (the framework and the closing call to action).
- Red serif headings for "Receptive" and "Structured".
- Arrows inside the buttons; the closing call to action is centred.
- The round "N" at the left edge is Next.js's development indicator. It will not ship, but hide it before taking review screenshots.

## Review before calling a page done

Take full-page screenshots at 1440, 1024 and 390px wide (Playwright) and check each one:

- [ ] Every left edge sits on a grid column, and the logo, H1 and footer share one edge.
- [ ] No more than six font sizes in the computed styles, and two weights per family.
- [ ] Red appears only on the primary action.
- [ ] One dark section; no other background bands.
- [ ] No shadows, outlined cards, arrows in buttons, all-caps labels or section numbers.
- [ ] Body lines are under 70 characters.
- [ ] Nothing overlaps, clips or skips a number.
- [ ] Before shipping, remove one more element that is not earning its place.
