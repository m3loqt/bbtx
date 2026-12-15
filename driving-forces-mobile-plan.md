# Driving Forces page: mobile plan

Written 2026-12-15 with Impeccable's shape and adapt playbooks. **Steps 1 (the descent), 2 (branch and merge) and 3 (small fixes) are built, 2026-12-15 ("go" three times); step 4 (the review) is not.** Local, uncommitted. Decisions taken by "go":
1 yes (swipe row retired below 1100px), 2 yes (body size under 640px). Not taken, still open: 3 (the "tap the side that
sounds more like you" hint), 4 (WebKit), 5 (nav tap targets). Saved copies of the swipe row's files:
`docs/offerings/track.swipe-row.css.bak` and `docs/offerings/ForceTrack.swipe-row.tsx.bak`.
The picture next to this plan is `docs/offerings/driving-forces-mobile-prototype.png`: two rough prototypes injected into the
live page at 390px (real fonts, real red) and discarded. They show direction, not finished geometry.

## 1. Job and audience

- **Who and where:** experienced professionals, about 45 to 65, skeptical, careful readers. On a phone they arrive from a link
  (an email, a LinkedIn post), read one-handed in short stretches, and scroll vertically. Nobody on a phone is going to
  hunt for a hidden gesture.
- **What they must do:** understand what the assessment is, feel that it was made with care, and reach the one button.
- **The point of the motion here:** it is the page's proof of care. It must survive the move to a phone as an idea, not as a
  squeezed copy. So each moment below is **translated**, not shrunk.

## 2. What the page does on a desktop, and what each moment becomes on a phone

| Moment | On a desktop | On a phone | Verdict |
| --- | --- | --- | --- |
| Hero | Booklet image to the top edge, nav floating over it | Same: text, button and price, the image as a full-bleed band | Keep |
| Section headings | Masked rise, row by row | Same. Rows are measured per width already | Keep |
| Three figures | Count up from 0 | Same, but each counts when **it** arrives (three stacked figures are 700px apart; today the third counts below the fold) | Small fix |
| **The 12 forces** | Pinned, slides sideways, red fills left to right | **The descent** (below). Today: a swipe row | **Redesign** |
| Report page | A pen marks it up in order | Same. It already works at 390px | Keep |
| **Week map** | Lines draw group by group, dashes drift to the force | **Branch and merge** (below). Today: a plain list that loses the lines | **Redesign** |
| Editorial statement | Masked rows, red last sentence | Same (8 rows at 390px) | Keep |
| What you get | Image beside the offer | Image, then offer, price and button stacked and close | Keep |
| Questions | Accordion | Same | Keep |

## 3. Why the swipe row has to go

Measured at 390, 360, 768 and 1024px, and in phone landscape:

- A phone shows one 312px panel and a sliver of the next, so **10 of the 12 forces are behind a gesture** with no sign of
  how many there are or where you are.
- The circles shrink to 143px and the line between them to about 24px, so the pair's idea (two circles joined by a line that
  fills) has no room.
- The red scroll fill does not run on a phone, only taps do.
- A sideways row inside a vertical page fights diagonal thumb movement.
- In phone landscape (844 by 390) the row is 722px tall inside a 390px window.

## 4. Direction A: the descent (the 12 forces)

**One idea:** the pair is a choice, and the red flows through it as you scroll down the page.

**Layouts, by width and height:**

| Window | Layout |
| --- | --- |
| 1100px wide and 720px tall, or more | The pinned side-scroll. **Unchanged.** |
| 640 to 1099px (tablets, phone landscape, short desktops) | The descent, with **horizontal pairs**: the 240px circles, as today's stacked layout. In landscape the circles shrink with the window height (`clamp(120px, 38svh, 240px)`) so a pair fits one screen. |
| Under 640px (phones) | The descent, with **vertical pairs** (picture, left). |

The swipe row is retired below 1100px. Reduced motion keeps the same layouts with no scroll fill, as today.

**The vertical pair, under 640px:**
- Circle A (128px) with its description beside it, a 56px line, circle B with its description. The area name sits above in grey.
- A pair is 408px tall with its gap. Six pairs are about 2,450px, against 871px for the swipe row.
- Names and descriptions at body size (18px). The larger size would not fit a 128px circle or a 196px text column.
- Side margins as the rest of the page (23px).

**The fill, rotated 90 degrees and driven by the reader's scroll:**
- Same three parts and the same windows as the desktop: circle A fills from the line side (bottom edge, rounded front), then the line fills with the red dot riding its head, then circle B fills from its top edge. Each circle's name turns white once covered.
- The pair fills as it passes the reading position: it starts when the pair's top crosses about 80% of the window height and ends when its centre crosses about 45%. Tune on a real phone.
- One direction, down with the reader. The red stays behind. Scrolling back up undoes it, as on a desktop.
- **Reuses what exists:** the `--c1`, `--l`, `--c2` formulas and the round `circle()` front from `track.css`, and the same 220ms glide from `ForceTrack.tsx`. The scroll reader that today writes one number (`--p`) for the pinned track will write one number per pair (`--t`). Only pairs within a screen of the window are updated.
- Picks: tap a circle. It keeps its red and the other side hands its red back, as now. The circles are 128px, so the tap target is fine.

**Why this and not the others:** a pinned track on a phone is fragile (the browser toolbar resizes the window as you scroll), a vertical pair keeps the line long enough to carry the fill and the dot, and nothing on the page needs a gesture to be found.

## 5. Direction B: branch and merge (the week map)

**One idea:** the map is the same map turned to flow downward. Tasks above, the force below, the lines run from each task into the force's dot.

- Same box, same grey, same words, same order, same two kinds of line (solid, and dashed for tasks that may change with AI), same hollow marker.
- Each group: its tasks stacked, one line per task running down a narrow gutter and curving into one dot, the force's name set in the serif beside it (picture, right).
- **Geometry follows the text, not fixed rows.** At 390px two of the six task names wrap at body size. The lines are built so a wrapped task does not break them (CSS connectors per row, or an SVG measured from the DOM), not drawn at fixed heights as the prototype does.
- **Motion is the desktop sequence turned downward:** groups one at a time; each task's line draws down from its marker, the lines merge, the dot lands, the name is written on. Then the dashes **drift down toward the force**, about 8px a second, only while the map is on screen and never with reduced motion. One trigger for the whole box (it is about 560px tall and fits a screen).
- The legend gets both lines, the circle and the dashed sample (the phone list today explains only the circle).
- The breakpoint stays at 600px. Same data, same order, so no different information on a phone.

## 6. Smaller fixes

1. **Source links in section 2** are 18px tall. Give them a 44px tap area without changing how they look.
2. **Count-up stagger:** on a phone, start each figure when it arrives and drop the 220ms stagger (it only helps when they arrive together).
3. **Landscape:** size the circles by window height (section 4).
4. **Keep `svh`, never `vh`/`dvh`,** for the full-height sections, so the browser toolbar does not resize them mid-scroll. Every section uses `svh` today.
5. **Nav (not touched):** the menu button is 32 by 32px and the logo link 36px tall. Both are below 44px. They are in `Nav.tsx`, so I will not touch them unless you say so.

## 7. Not doing

- No pinned scrolling and no scroll hijacking on a phone; no smooth-scroll library.
- No hover-dependent behaviour; no sticky bottom button (three buttons are already on the page and a sticky one would feel pushy to this audience).
- No new type size (the page keeps its six), no new dependency, and no change to the nav, contact panel or footer.

## 8. Cost

The phone page is about 9,050px tall now (about 10.7 screens). With the descent it is about 10,630px (about 12.6 screens), because the track grows from 871px to about 2,450px. Under reduced motion it gets shorter, from 11,100px to about 10,600px. I would not trim copy to offset it. That is your call.

## 9. Build order (each step stands alone and can be reverted)

| Step | What | Files | Done when |
| --- | --- | --- | --- |
| 1 | The descent: vertical pairs under 640px, horizontal pairs to 1099px, per-pair scroll fill, swipe row removed | `track.css`, `ForceTrack.tsx`, the track tests | Every pair fills as it passes at 390, 768 and 1024px and in landscape; picks work by tap; nothing overflows sideways; reduced motion shows no scroll fill |
| 2 | Branch and merge (**built**) | `WeekMap.tsx`, `WeekLines.tsx` (new), `assets.css`, `alive.css`, tests | Lines hold with wrapped labels at 360 and 390px; draw order and drift match the desktop, turned downward |
| 3 | Small fixes (section 6, items 1 to 3; **built**) | `page.tsx`, `CountUp.tsx`, `track.css` | Tap areas 44px; no change to how anything looks |
| 4 | Review | none | Impeccable polish pass over the page at phone sizes; the plan, handoff note and status row updated |

**Rollback:** nothing is committed, so git has no earlier copy of these files. Before step 1 I will save today's `track.css`, `ForceTrack.tsx` and the track tests next to the plan's backups, so the swipe row can be restored. Steps 2 and 3 are self-contained.

## 10. How it will be checked

- **What I can run:** headless Chromium with touch emulation at 320, 360, 390, 430, 768 and 1024px, and phone landscape. That checks layout, overflow, tap-target sizes, the fill values at set scroll positions, and the motion frame by frame.
- **What I cannot run:** real touch, real iOS Safari behaviour (the toolbar resizing, momentum scrolling) and a real thumb. Only Chromium is installed here. I can install WebKit for Playwright, which would be a closer first pass for Safari but still not a phone.
- **Needs you:** a look on a real iPhone, and ideally an Android, before this is called done. The fill's start and end positions (80% and 45%) are the first things to tune there.
- **Gestures:** each interactive part gets the two checks the Impeccable playbook asks for: it responds to a tap, and a vertical swipe across it scrolls the page without picking anything.

## 11. Open decisions (my recommendation first)

1. **Retire the swipe row below 1100px for the descent?** Recommended: yes. The other option is to keep it on tablets only.
2. **Phone type for the circles' names and descriptions:** body size (18px) under 640px, the larger size from 640px. Recommended. The larger size does not fit a 128px circle.
3. **A one-line hint** that the circles can be picked, such as "Tap the side that sounds more like you", in grey at the small size under the intro, on every size. This was an open item on the desktop too. Recommended: yes.
4. **Install WebKit for Playwright** for the Safari check. Recommended: yes.
5. **Nav tap targets:** raise the menu button to 44px? Only if you say so.
