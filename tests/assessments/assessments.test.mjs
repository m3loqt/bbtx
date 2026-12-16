import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { COLLECTION, CTA_LABEL, CHECKOUT_LIVE, DRIVING_FORCES, PROPOSED } from "../../lib/assessments/assessments.ts";
import { ASSESSMENT_CATALOGUE } from "../../lib/assessments/catalogue.ts";
import { ASSESSMENT_STATUS, SHOW_ASSESSMENTS, SHOW_DRIVING_FORCES, SHOW_PLACEHOLDERS, isVisible } from "../../lib/assessments/status.ts";
import { ASSESSMENT_INQUIRY, ENGAGEMENT_INQUIRY_OPTIONS } from "../../lib/promo/inquiry-labels.ts";
import { getOffering } from "../../lib/offerings/offerings.ts";
import { altFor } from "../../lib/seo/image-alt.ts";

const ROOT = new URL("../../", import.meta.url).pathname;
const read = (p) => readFileSync(join(ROOT, p), "utf8");
const DF_PAGE = "app/assessments/driving-forces/page.tsx";
const HUB_PAGE = "app/assessments/page.tsx";

/** Every string in a content block, flattened, for copy checks. */
function allText(o) {
  const out = [];
  (function walk(v) {
    if (typeof v === "string") out.push(v);
    else if (Array.isArray(v)) v.forEach(walk);
    else if (v && typeof v === "object") Object.values(v).forEach(walk);
  })(o);
  return out.join("\n");
}

test("a draft is hidden everywhere unless it is local development or an explicit preview build", () => {
  // Tests run with neither NODE_ENV=development nor NEXT_PUBLIC_SHOW_DRAFTS, which is a normal build.
  assert.equal(isVisible("draft"), false);
  assert.equal(isVisible("published"), true);
  assert.equal(SHOW_PLACEHOLDERS, false);
  assert.equal(SHOW_ASSESSMENTS, ASSESSMENT_STATUS.collection === "published");
  assert.equal(SHOW_DRIVING_FORCES, ASSESSMENT_STATUS.drivingForces === "published");
});

test("every way in to a draft is gated", () => {
  for (const page of [DF_PAGE, HUB_PAGE]) {
    assert.match(read(page), /if \(!SHOW_(ASSESSMENTS|DRIVING_FORCES)\) notFound\(\);/);
    assert.match(read(page), /robots: ASSESSMENT_STATUS\.\w+ === "published" \? undefined : \{ index: false, follow: false \}/);
  }
  const nav = read("app/components/Nav.tsx");
  assert.equal((nav.match(/SHOW_ASSESSMENTS \? \[\{ label: "Assessments", hasDropdown: true \}\]/g) ?? []).length, 2, "desktop and phone lists");
  // Neither the menu's items nor its panel exist while hidden, so no draft link reaches the HTML.
  assert.match(nav, /\.\.\.\(SHOW_ASSESSMENTS\s+\? \{\s+Assessments: ASSESSMENT_CATALOGUE\.map/);
  assert.match(nav, /\.\.\.\(SHOW_ASSESSMENTS\s+\? \{\s+Assessments: \{\s+panelId: "nav-panel-assessments"/);
  assert.match(nav, /href: SHOW_DRIVING_FORCES \? path : undefined/);
  assert.match(read("app/components/Footer.tsx"), /SHOW_ASSESSMENTS \? \[\{ label: "Assessments"/);
  assert.match(read("app/components/ContactModal.tsx"), /SHOW_DRIVING_FORCES \? \[ASSESSMENT_INQUIRY\.drivingForces\]/);
  assert.match(read("app/coaching/page.tsx"), /\{SHOW_DRIVING_FORCES && \(/);
  const sitemap = read("app/sitemap.ts");
  assert.match(sitemap, /ASSESSMENT_STATUS\.collection === "published"/);
  assert.match(sitemap, /ASSESSMENT_STATUS\.drivingForces === "published"/);
});

test("publishing needs the commercial details and the photo confirmed, and Driving Forces first", () => {
  if (ASSESSMENT_STATUS.collection === "published") {
    assert.equal(ASSESSMENT_STATUS.drivingForces, "published", "the collection links to Driving Forces");
  }
  if (ASSESSMENT_STATUS.drivingForces !== "published") return;
  const { engagement, hero, publishOverride } = DRIVING_FORCES;
  // Every check, true when it is met. The two pages went live on 2026-12-15 by Mel's decision with some still open: those are
  // named in `publishOverride.waives`, and the list must match the open checks exactly, so a check that is later met has to be
  // taken off it and a new open check cannot go live unnoticed.
  const checks = {
    "engagement.fee": Boolean(engagement.fee),
    "engagement.sessions": Boolean(engagement.sessions),
    "engagement.facilitator": Boolean(engagement.facilitator),
    "engagement.duration": Boolean(engagement.duration),
    "hero.imageApproved": hero.imageApproved === true, // the hero booklet is a staged mockup with invented page text
    "hero.photoConfirmed": hero.photoConfirmed === true, // who is in the social card photo (seo.og)
    draftCopyApproved: DRIVING_FORCES.draftCopyApproved === true, // Grant's approval of the [Draft] copy
    termsApproved: DRIVING_FORCES.termsApproved === true, // Grant's approval of every proposed term
    "included.image.approved": DRIVING_FORCES.included.image.approved === true, // the report picture is an illustrative mockup
  };
  const open = Object.entries(checks).filter(([, met]) => !met).map(([name]) => name).sort();
  assert.equal(publishOverride.by, "Mel");
  assert.equal(publishOverride.on, "2026-12-15");
  assert.deepEqual([...publishOverride.waives].sort(), open, "publishOverride.waives names exactly the checks that are still open");
  assert.ok(open.length > 0 ? publishOverride.waives.length > 0 : publishOverride.waives.length === 0);
  // The flags record Grant's approval. Publishing over them did not give it, so none was flipped to make a test pass.
  assert.equal(DRIVING_FORCES.termsApproved, false);
  assert.equal(DRIVING_FORCES.draftCopyApproved, false);
});

test("both assessment pages are published, with the pages, the nav, the sitemap and the cross-links agreeing (Mel, 2026-12-15)", () => {
  assert.deepEqual(ASSESSMENT_STATUS, { collection: "published", drivingForces: "published" });
  assert.equal(SHOW_ASSESSMENTS, true);
  assert.equal(SHOW_DRIVING_FORCES, true);
  // Indexable: the pages carry no noindex once published (the robots line is undefined then).
  for (const page of ["app/assessments/page.tsx", DF_PAGE]) assert.match(read(page), /\? undefined : \{ index: false, follow: false \}/);
  // The Service and breadcrumb data carry no price, no credential claim and no review rating.
  const src = read(DF_PAGE);
  const service = src.slice(src.indexOf("const serviceJsonLd"), src.indexOf("const breadcrumbJsonLd"));
  assert.doesNotMatch(service, /offers|price|aggregateRating|review|credential|hasCredential/i);
});

test("Grant's approved question and opening paragraph are kept word for word", () => {
  // The question was the headline until 2026-12-15, when the headline became the instrument's name (an SEO review) and the
  // question moved, unchanged, to the first words under it. The collection page's feature band still uses it.
  assert.equal(DRIVING_FORCES.hero.question, "What drives you in an AI-enabled world?");
  assert.ok(DRIVING_FORCES.hero.proposition.startsWith(`${DRIVING_FORCES.hero.question} `), "the line under the headline opens with the question");
  assert.equal(
    DRIVING_FORCES.work.lede,
    "As AI changes the nature of work, many professionals are experiencing uncertainty about their roles, the value of their expertise, and their future careers. Understanding what motivates us can be a meaningful first step in navigating these changes.",
  );
});

test("nothing unconfirmed is stated: no price on Driving Forces, no inflated proof, no sales filler", () => {
  // The proposed terms (Mel, 2026-12-12) live in `proposed` and nowhere else; everything else is checked without them.
  const copy = allText({ ...DRIVING_FORCES, proposed: undefined });
  if (!DRIVING_FORCES.engagement.fee) assert.ok(!copy.includes("$"), "no price outside the proposed terms while the fee is unconfirmed");
  const everything = (copy + "\n" + allText(COLLECTION) + "\n" + allText(ASSESSMENT_CATALOGUE)).toLowerCase();
  for (const banned of ["unlock", "unleash", "empower", "leverage", "seamless", "supercharge", "game-chang", "100+", "40+", "guarantee", "—"]) {
    assert.ok(!everything.includes(banned), `copy should not contain "${banned}"`);
  }
  // Facts still waiting on Grant are not written into the copy anywhere.
  if (!DRIVING_FORCES.engagement.duration) assert.doesNotMatch(copy, /\d+ minutes/);
  if (!DRIVING_FORCES.coach.credentials) assert.doesNotMatch(copy, /\byears of\b/i);
  // "AI readiness" appears only where the page says the assessment does not measure it.
  for (const sentence of everything.split(/(?<=[.?!])\s+/).filter((s) => s.includes("ai readiness"))) {
    assert.match(sentence, /does not/, sentence);
  }
});

test("Grant's quotation is not on the Driving Forces page: a statement replaced it (2026-12-14)", () => {
  assert.doesNotMatch(read(DF_PAGE), /blockquote|coach\.quote|showQuote/);
  // Still in the data for later: it stays unapproved, so it needs Grant's say before it is shown anywhere.
  assert.equal(DRIVING_FORCES.coach.quote.approved, false);
});

test("the button asks, until there is a checkout to buy through", () => {
  assert.equal(CTA_LABEL, "Ask about the assessment");
});

test("the Driving Forces page follows the rework plan: six sections, no background bands, eight questions, three steps", () => {
  const src = read(DF_PAGE);
  assert.equal((src.match(/<section\b/g) ?? []).length, 6);
  assert.deepEqual(
    src.match(/(?<!selection:)\bbg-(\[#|white|black|neutral|gray)[^\s"`]*/g),
    ["bg-[#f3f3f3]", "bg-[#f3f3f3]"],
    "one grayish white, #f3f3f3: the constant the inset for Personal Assessment & Coaching uses in \"What you get\" (Mel, 2026-12-15) and the statement band (Mel's trial, 2026-12-14); the framework is on the page's own ground",
  );
  assert.doesNotMatch(src, /161616|text-white(?!\/?\w)(?<!selection:text-white)/, "no dark band and no white text left over");
  assert.doesNotMatch(src, /Arrow|uppercase|shadow|text-center|italic/);
  assert.deepEqual(
    DRIVING_FORCES.faqs.map((f) => f.question),
    [
      "What is the 12 Driving Forces assessment?",
      "What are the 12 Driving Forces?",
      "Who will help me understand my assessment results?",
      "How is it different from DISC?",
      "How is this different from Personal Assessment & Coaching?",
      "Will it tell me whether AI will replace my job?",
      "How long does it take, and how will I receive my results?",
      "Can my organization arrange this for a team?",
    ],
  );
  for (const { question, answer } of DRIVING_FORCES.faqs) {
    assert.ok(answer.split(/\s+/).length <= 50, `${question}: answer is over 50 words`);
  }
  assert.equal(DRIVING_FORCES.work.figures.length, 3);
  assert.ok(DRIVING_FORCES.work.figures.every((f) => f.source.href.startsWith("https://")), "every figure links to its source");
  assert.equal((src.match(/<ol\b/g) ?? []).length, 0, "no numbered list: the steps were removed from \"What you get\" on 2026-12-14");
});

test("A3 and A4 carry the supplied wording, word for word", () => {
  const { preview } = DRIVING_FORCES.report;
  assert.deepEqual(
    preview.statements.map((parts) => parts.map((p) => p.text).join("")),
    [
      "You are energized by learning, and by understanding a subject well before you act.",
      "You prefer proven methods and a clear plan, and you want to know why something is changing before you change it.",
      "Helping other people succeed gives much of your work its meaning.",
      "You may lose energy when work becomes a run of quick fixes with no time to understand them.",
      "Under pressure, you may keep researching when a decision is already needed.",
    ],
  );
  assert.deepEqual(
    preview.statements.flat().filter((p) => p.mark).map((p) => [p.mark, p.text.slice(0, 12)]),
    [["highlight", "You are ener"], ["circle", "proven"], ["underline", "You may lose"]],
  );
  assert.equal(preview.title, "What drives you at work");
  assert.equal(preview.note, "More true since we started using AI tools.");
  assert.equal(preview.noteBeside, 3, "the margin note sits beside the fourth statement");
  assert.equal("caption" in preview, false, "no caption under the report page (Mel, 2026-12-15)");
  assert.doesNotMatch(read("app/assessments/_components/ReportPreview.tsx"), /figcaption|df-caption/);
  const { map } = DRIVING_FORCES.week;
  assert.deepEqual(map.heads, ["A week of work", "What it feeds"]);
  assert.deepEqual(
    map.groups.map((g) => [g.force, ...g.tasks.map((t) => `${t.text}${t.ai ? " (AI)" : ""}`)]),
    [
      ["Structured", "Weekly status report (AI)", "Documenting a process (AI)"],
      ["Altruistic", "Coaching a new supervisor", "Resolving a customer escalation"],
      ["Intellectual", "Analyzing last quarter’s numbers (AI)", "Planning next year’s budget"],
    ],
  );
  assert.deepEqual(map.keys, { ai: "Likely to change with AI", shrink: "A source of energy that may shrink" });
  assert.equal(map.caption, "Illustrative example, not a real client.");
});

test("the assets map the supplied CSS variables to the site's tokens and keep to its type steps", () => {
  const css = read("app/assessments/_components/assets.css");
  for (const token of ["--color-ink: #111111", "--color-ink-secondary: #555555", "--color-rule:"]) assert.ok(css.includes(token), token);
  for (const file of ["ReportPreview", "WeekMap"]) {
    assert.match(read(`app/assessments/_components/${file}.tsx`), /"--font-serif": serif\.style\.fontFamily/, `${file} sets the serif`);
  }
  const fonts = css.match(/\bfont:[^;]+;/g) ?? [];
  assert.ok(fonts.length >= 10);
  // --small and --force only ever name a step (the map sets them per size), so a shorthand using them is still on the scale.
  for (const font of fonts) assert.match(font, /var\(--(step-?-?\d|small|force)\)/, `a font shorthand without a step: ${font}`);
  for (const [, value] of css.matchAll(/--(?:small|force):\s*([^;]+);/g)) assert.match(value, /^var\(--step-?-?\d\)$/, `not a step: ${value}`);
  assert.doesNotMatch(css, /font-size\s*:/, "no fixed font sizes");
  // The one gradient allowed is a flat fill: the same colour twice, as a background layer the motion can size (the
  // highlighter and the pencilled underline in the report). Nothing else, and no shadows or blur.
  const bare = css.replace(/\/\*[\s\S]*?\*\//g, "").replace(/linear-gradient\((var\(--[\w-]+\)),\s*\1\)/g, "");
  assert.doesNotMatch(bare, /gradient|box-shadow|text-shadow|blur/, "no gradients, shadows or blur");
  assert.equal((css.match(/linear-gradient\(var\(--rp-/g) ?? []).length, 2, "exactly two flat fills: the highlight and the underline");
});

test("the week map shows from 600px and the grouped list below it", () => {
  const src = read("app/assessments/_components/WeekMap.tsx");
  assert.match(src, /className="df-map hidden min-\[600px\]:block"/);
  assert.match(src, /className="df-week min-\[600px\]:hidden"/);
  assert.match(src, /role="img" aria-labelledby="week-title week-desc"/);
  assert.match(read(DF_PAGE), /<ReportPreview preview=\{report\.preview\} \/>/);
  assert.match(read(DF_PAGE), /<WeekMap map=\{week\.map\} \/>/);
});

test("mobile plan step 3 (2026-12-15): a 44px tap area on the section 2 source links, touch only; the full-height sections use svh and never vh or dvh", () => {
  const src = read(DF_PAGE);
  // The link is 18px tall; on a touch screen an invisible box reaches 14px above and below it (46px) and 8px either side.
  assert.match(src, /const TAP = "relative pointer-coarse:after:absolute pointer-coarse:after:-inset-x-2 pointer-coarse:after:-inset-y-3\.5 pointer-coarse:after:content-\['']";/);
  assert.match(src, /className=\{`\$\{TEXT_LINK\} \$\{TAP\} \$\{STEP\.small\} \$\{GREY\}`\}/);
  assert.equal((src.match(/\$\{TAP\}/g) ?? []).length, 3, "the three source links share one line of markup; the sample report link and the link in the Personal Assessment & Coaching inset are the other two");
  // svh, never vh or dvh: the browser's toolbar must not resize a full-height section while the reader scrolls.
  const files = [];
  const walk = (dir) => {
    for (const entry of readdirSync(join(ROOT, dir), { withFileTypes: true })) {
      const path = `${dir}/${entry.name}`;
      if (entry.isDirectory()) walk(path);
      else if (/\.(css|tsx?)$/.test(entry.name)) files.push(path);
    }
  };
  walk("app/assessments");
  walk("lib/design");
  assert.ok(files.length > 10, "the page's own files were found");
  for (const file of files) assert.doesNotMatch(read(file).replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, ""), /\b\d+(?:\.\d+)?(?:d|l)?vh\b/, `${file} uses vh or dvh`);
});

test("the phone week map is branch and merge: the same map turned to flow downward, its lines measured from the text (Mel, 2026-12-15, mobile plan step 2)", () => {
  const src = read("app/assessments/_components/WeekMap.tsx");
  const lines = read("app/assessments/_components/WeekLines.tsx");
  const css = read("app/assessments/_components/assets.css").replace(/\/\*[\s\S]*?\*\//g, "");
  const phone = css.slice(css.indexOf(".df-week {"));
  // Same words, same order: each group is a real list of its tasks and the force, with one line component per group.
  assert.match(src, /<div key=\{group\.force\} className="df-week__group" style=\{\{ "--g": g \} as CSSProperties\}>/);
  assert.match(src, /<WeekLines ai=\{group\.tasks\.map\(\(task\) => Boolean\(task\.ai\)\)\} \/>/);
  assert.match(src, /<p className="df-week__force">\s*<span className="df-week__force-name">\{group\.force\}<\/span>/);
  // A task the circle marks is said aloud, in the key's own words.
  assert.match(src, /\{task\.ai && <span className="sr-only"> \(\{aiNote\}\)<\/span>\}/);
  assert.match(src, /const aiNote = map\.keys\.ai\.charAt\(0\)\.toLowerCase\(\) \+ map\.keys\.ai\.slice\(1\);/);
  // The key has both lines now (the circle and the dashed sample), as on the wide map, and the old list's rules are gone.
  assert.equal((src.match(/map\.keys\.shrink/g) ?? []).length, 2, "both legends in both layouts");
  assert.doesNotMatch(src, /df-week__key|○/);
  assert.doesNotMatch(phone, /border-top: 1px solid/, "no rules between the groups: space does that");
  // The geometry the paths read, and the places the stylesheet uses it, agree.
  for (const v of ["--xd: 13px;", "--spread: 8px;", "--dot: 9px;", "--corner: 10px;", "--stub-plain: 48px;", "--stub-ai: 36px;", "--text-x: 56px;"]) assert.ok(phone.includes(v), v);
  assert.match(phone, /\.df-week__list li \{\s*position: relative;\s*padding-left: var\(--text-x\);/);
  assert.match(phone, /\.df-week__list li\.is-ai::before \{[^}]*left: var\(--stub-ai\);/, "the circle sits where an AI task's line stops");
  assert.match(phone, /\.df-week__force \{[^}]*padding-left: calc\(var\(--xd\) - var\(--dot\) \/ 2\);/, "the dot is centred on --xd, where the lines meet");
  assert.match(phone, /\.df-week__lines path\[data-ai\] \{\s*stroke: var\(--color-ink-secondary\);\s*stroke-dasharray: 5 5;/, "the same dashed grey line as the wide map");
  assert.match(phone, /\.df-week \.df-map__key \{\s*flex-direction: column;/);
  // The lines are measured, not drawn at fixed heights, and nothing is kept in state.
  assert.match(lines, /^"use client";/);
  assert.match(lines, /task\.offsetTop \+ parseFloat\(getComputedStyle\(task\)\.lineHeight\) \/ 2/, "the middle of the task's first line");
  assert.match(lines, /force\.offsetTop \+ force\.offsetHeight \/ 2 - px\("--dot"\) \/ 2/, "down to the top of the dot");
  assert.match(lines, /new ResizeObserver\(draw\)/);
  assert.match(lines, /document\.fonts\?\.ready\.then\(draw\)/);
  assert.match(lines, /paths\[i\]\.setAttribute\("d", d\)/);
  for (const v of ["--xd", "--spread", "--corner", "--dot", "--stub-ai", "--stub-plain"]) assert.ok(lines.includes(`"${v}"`), `${v} is read from the stylesheet`);
  assert.doesNotMatch(lines, /useState|setState|wheel|preventDefault|scrollTo|scrollBy/);
  // From 600px the phone block is hidden, so it measures nothing there.
  assert.match(lines, /if \(!group\.offsetHeight\) return;/);
});

test("every block is at least one screen tall: the hero (from the very top of the window), and seven more", () => {
  const src = read(DF_PAGE);
  assert.equal((src.match(/\$\{SCREEN\}/g) ?? []).length, 5, "work, 3b, 3c, \"What you get\", questions: the track sizes itself, and the grey statement is only as tall as its text plus padding");
  assert.match(src, /id="hero"\s+aria-labelledby="title"\s+className="relative flex min-h-svh flex-col pt-\[4\.5rem\] sm:pt-0 lg:flex-row lg:items-center lg:pt-\[4\.5rem\]"/, "hero: a full screen from the top of the window; the text keeps 4.5rem clear of the bar on a phone and a desktop, the tablet's image band starts at the top");
  // The nav is the floating card from the first paint on this page (Mel, 2026-12-15): an opt-in prop, off everywhere else.
  assert.match(src, /<Nav heroTheme="light" alwaysFloat \/>/);
  const nav = read("app/components/Nav.tsx");
  assert.match(nav, /alwaysFloat\?: boolean/);
  assert.match(nav, /alwaysFloat = false/, "off by default: no other page changes");
  assert.match(nav, /if \(alwaysFloat\) return;/);
  assert.match(read("lib/design/grid.ts"), /SCREEN = "min-h-svh"/);
  assert.equal((src.match(/<section\b/g) ?? []).length, 6, "still six sections");
});

test("on a phone the portrait comes after the button", () => {
  const src = read(DF_PAGE);
  assert.match(src, /className="relative order-last aspect-\[4\/3\] sm:order-first/);
  assert.ok(src.indexOf("<h1 id=\"title\"") < src.indexOf("<Image"), "text before the portrait in the markup");
});

test("the track takes the forces from one list, and the arc is gone", () => {
  const track = read("app/assessments/_components/ForceTrack.tsx");
  assert.doesNotMatch(track, /Instinctive|Structured|Methodologies/);
  assert.match(read(DF_PAGE), /<ForceTrack\s+pairs=\{forces\.pairs\}/);
  for (const gone of ["ForceArc", "ForcePairs"]) {
    assert.equal(existsSync(join(ROOT, `app/assessments/_components/${gone}.tsx`)), false, `${gone} is removed`);
  }
  assert.equal(existsSync(join(ROOT, "lib/design/arc.ts")), false, "arc.ts is removed");
  assert.equal(existsSync(join(ROOT, "lib/design/globe.ts")), false, "the progress curve is removed too");
});

test("the track: pinned from 1100px for about eight windows, transforms only, nothing takes scrolling away; the descent everywhere else", () => {
  const css = read("app/assessments/_components/track.css");
  const track = read("app/assessments/_components/ForceTrack.tsx");
  const pinnedQuery = "(min-width: 1100px) and (min-height: 720px) and (prefers-reduced-motion: no-preference)";
  assert.ok(track.includes(pinnedQuery), "the component's query");
  assert.ok(css.includes(`@media ${pinnedQuery}`), "the stylesheet's query is the same");
  const pinned = css.slice(css.indexOf(`@media ${pinnedQuery}`), css.indexOf("/* The scroll fill (Mel, 2026-12-15), in both layouts"));
  assert.match(pinned, /height: 800svh/, "about eight windows in all (it was four until 2026-12-15, when Mel found it too fast)");
  assert.match(pinned, /position: sticky/);
  assert.match(pinned, /translate3d\(/, "moved by a transform");
  assert.doesNotMatch(css, /scroll-snap|overflow-x: auto/, "no snapping and no sideways scrolling row anywhere: the swipe row is gone (2026-12-15)");
  assert.doesNotMatch(pinned, /(^|\s)(left|margin-left|scroll-behavior):/m, "no layout property is moved");
  const code = track.replace(/\/\/.*$/gm, "").replace(/\/\*[\s\S]*?\*\//g, "");
  assert.doesNotMatch(code, /wheel|preventDefault|scrollBy|scrollIntoView|touchmove/, "no scroll hijacking");
  // One scrollTo, and only when the keyboard puts focus on a button in a panel that is off screen (2026-12-15): the page
  // follows the focus, as it does for any focused control. Scrolling and the wheel are never intercepted.
  assert.equal((code.match(/scrollTo\(/g) ?? []).length, 1);
  assert.match(code, /const bringIntoView = \(event: FocusEvent<HTMLOListElement>\) => \{[\s\S]*?window\.scrollTo\([\s\S]*?\};/);
  assert.doesNotMatch(code, /aria-live|onMouseEnter|onMouseOver|addEventListener\("(wheel|keydown)"/, "no hover caption, no key or wheel handlers");
  // Below 1100px (or in a short window, or with reduced motion): the descent. The six pairs stack and the page scrolls
  // straight down through them; from 640px a pair is horizontal, under it a pair is vertical.
  const rules = css.replace(/\/\*[\s\S]*?\*\//g, "");
  const base = rules.slice(0, rules.indexOf("@media (min-width: 640px)"));
  assert.match(rules, /\.df-track__list \{\s*--circle: clamp\(120px, 38svh, 240px\);\s*display: flex;\s*flex-direction: column;/);
  assert.match(pinned, /flex-direction: row;/, "the pinned list is the one place the panels run sideways");
  assert.match(pinned, /\.df-panel \{\s*flex: 0 0 var\(--pw\);/);
  assert.doesNotMatch(base + rules.slice(rules.indexOf("@media (max-width: 639px)")), /transform: translate3d/, "nothing is slid in the descent");
  assert.doesNotMatch(css, /\/\* Reduced motion: no pinning/, "reduced motion is the descent without the scroll fill, not a layout of its own");
  // Under 640px: a vertical pair, a 128px circle, a 56px line.
  const phone = rules.slice(rules.indexOf("@media (max-width: 639px) {"));
  assert.match(phone, /--circle: 128px;\s*--line: 56px;/);
  assert.match(phone, /grid-template-columns: var\(--circle\) 1fr;\s*grid-template-rows: auto auto var\(--line\) auto;/);
  assert.match(phone, /\.df-side--1 \.df-side__name \{\s*grid-column: 1;\s*grid-row: 2;\s*--fx: 50%;\s*--fy: 100%;/, "the first circle fills from its bottom edge");
  assert.match(phone, /\.df-side--2 \.df-side__name \{\s*grid-column: 1;\s*grid-row: 4;\s*--fx: 50%;\s*--fy: 0%;/, "the second from its top edge");
  assert.match(phone, /\.df-pair__line \{[^}]*width: 1px;[^}]*height: var\(--line\);/);
  assert.match(phone, /\.df-pair__dot \{\s*transform: translateY\(calc\(var\(--l\) \* var\(--line\)\)\)/, "the dot moves down the line by transform");
  assert.match(phone, /\.df-pair\[data-pick\] \.df-pair__line::after \{\s*transform: scaleY\(1\);/);
});

test("the track: no arc and no dots, ink circles on the page ground, the area's name on the line, a skip link on keyboard focus", () => {
  const track = read("app/assessments/_components/ForceTrack.tsx");
  const css = read("app/assessments/_components/track.css");
  assert.doesNotMatch(track, /globe|<svg|<path|\bdots?\b|progress/i, "no curve, no dots, no progress state (the only state is the reader's picks)");
  assert.doesNotMatch(css, /curve|\bellipse\b/i);
  // The one dot is the scroll fill's red head on the line (2026-12-15); there are no progress dots.
  assert.equal((css.replace(/\/\*[\s\S]*?\*\//g, "").match(/dot/gi) ?? []).length, (css.replace(/\/\*[\s\S]*?\*\//g, "").match(/df-pair__dot/g) ?? []).length);
  assert.match(css, /\.df-side__name \{[^}]*border: 1px solid #111111;/, "circles are solid ink, not tinted");
  assert.match(css, /\.df-pair__line \{[^}]*background: #111111;/, "and so is the line");
  assert.match(track, /<div className="df-pair" role="group" aria-label=\{area\}[^>]*>\s*<p className=\{`df-pair__area /, "the area's name is in the pair, so it can sit on the line");
  assert.match(css, /\.df-pair__area \{[^}]*grid-column: 2;[^}]*text-align: center/, "centred over the line");
  assert.match(css, /@container \(max-width: 619px\)/, "narrow panels put it above the pair");
  assert.equal(DRIVING_FORCES.forces.skip, "Skip to what you get");
  assert.match(read(DF_PAGE), /skip=\{\{ href: "#included"/);
  assert.match(read(DF_PAGE), /<RevealHeading id="included"/, "the skip link lands on a real heading (an h2 by default, with its id)");
  assert.match(css, /\.df-track__skip:focus-visible \{[^}]*clip-path: none/, "visible on keyboard focus");
  assert.match(css, /\.df-track__skip \{[^}]*clip-path: inset\(50%\)/, "out of sight otherwise");
  assert.doesNotMatch(css, /font-size|font-family|gradient|shadow|blur/, "the stylesheet sets no type and no effects");
  assert.match(css, /\.df-side__text \{[^}]*max-width: 20ch/, "descriptions: 20ch is about 26 characters of this sans, under the plan's 28");
});

test("six pairs, twelve driving forces", () => {
  const { pairs } = DRIVING_FORCES.forces;
  assert.deepEqual(
    pairs.map((p) => [p.area, ...p.sides.map((s) => s.name)]),
    [
      ["Knowledge", "Instinctive", "Intellectual"],
      ["Utility", "Selfless", "Resourceful"],
      ["Surroundings", "Objective", "Harmonious"],
      ["Others", "Intentional", "Altruistic"],
      ["Power", "Collaborative", "Commanding"],
      ["Methodologies", "Receptive", "Structured"],
    ],
  );
});

test("the Driving Forces inquiry is its own option, apart from the engagement ones", () => {
  assert.equal(DRIVING_FORCES.inquiry, ASSESSMENT_INQUIRY.drivingForces);
  assert.ok(!ENGAGEMENT_INQUIRY_OPTIONS.includes(ASSESSMENT_INQUIRY.drivingForces));
});

test("the collection quotes Personal Assessment & Coaching at its own published price", () => {
  const offering = getOffering("personal-assessment-coaching");
  assert.equal(COLLECTION.coaching.fee, offering.fee.amount);
  assert.equal(COLLECTION.coaching.summary, offering.offerSummary);
  assert.equal(COLLECTION.coaching.href, `/offerings/${offering.slug}`);
});

test("the coaching engagement is not presented as a bundle of the four assessments", () => {
  const words = allText(COLLECTION.coaching).toLowerCase();
  for (const claim of ["all four", "all assessments", "bundle", "package of", "disc", "acumen", "competencies", "driving forces"]) {
    assert.ok(!words.includes(claim), `the coaching section should not say "${claim}"`);
  }
});

test("four assessments, in order, and only Driving Forces has a page", () => {
  assert.deepEqual(ASSESSMENT_CATALOGUE.map((a) => a.name), ["12 Driving Forces®", "DISC", "Acumen Capacity Index", "Workplace Competencies"]);
  const [featured, ...upcoming] = ASSESSMENT_CATALOGUE;
  assert.equal(featured.path, `/assessments/${DRIVING_FORCES.slug}`);
  for (const entry of upcoming) {
    assert.equal(entry.path, undefined, `${entry.name} is coming soon, so it has no link`);
    assert.deepEqual(Object.keys(entry).sort(), ["menuText", "name", "slug", "summary"], `${entry.name} carries no fee or sales words`);
    assert.ok(!existsSync(join(ROOT, "app/assessments", entry.slug)), `${entry.slug} has no route`);
  }
});

test("the Assessments menu is one row of four, with no Explore card", () => {
  const nav = read("app/components/Nav.tsx");
  assert.match(nav, /panelId: "nav-panel-assessments",[\s\S]{0,160}oneRow: true,/);
  assert.match(nav, /const card = meta\.oneRow \? null :/);
  assert.match(nav, /card \? "col-span-2 grid-cols-2" : "grid-cols-4"/);
  assert.equal(ASSESSMENT_CATALOGUE.length, 4, "four columns, one for each");
});

test("titles, descriptions and share images fit", () => {
  for (const { seo } of [DRIVING_FORCES, COLLECTION]) {
    assert.ok(`${seo.title} | BBTx`.length <= 60, `${seo.title}: title too long`);
    assert.ok(seo.description.length >= 70 && seo.description.length <= 155, `${seo.title}: description is ${seo.description.length}`);
    assert.ok(statSync(join(ROOT, "public", seo.og)).size < 150_000, `${seo.og} is over 150 KB`);
  }
});

test("section 2 is three figures, each with its source linked, and the three reader questions are gone", () => {
  const { work } = DRIVING_FORCES;
  assert.equal("questions" in work, false);
  assert.deepEqual(work.figures.map((f) => f.value), ["52%", "19%", "10%"]);
  assert.deepEqual(work.figures.map((f) => f.source.label), ["Pew Research Center, 2025", "Gallup, 2026", "ADP Research, 2026"]);
  assert.equal(work.heading, "When work changes, experience can start to feel like it counts for less.");
  assert.equal(work.close, "The usual answer is to learn the new tools. That helps, but it is not the whole answer.");
  const src = read(DF_PAGE);
  // 1px ink rule and 20px above each figure; number at step-6 in the sans, regular; caption at most 19em; source underlined in grey.
  assert.match(src, /border-t border-\[#111111\] pt-5/);
  assert.match(src, /font-normal \$\{STEP\.h1\}/);
  assert.match(src, /max-w-\[19em\]/);
  assert.match(src, /TEXT_LINK\} \$\{TAP\} \$\{STEP\.small\} \$\{GREY\}/, "underlined step--1 grey link, with the touch tap area");
  // 80px under the heading, 96px under the figures; one column on a phone, four columns each on a desktop.
  assert.match(src, /mt-20 grid grid-cols-subgrid/);
  assert.match(src, /mt-24 text-balance/);
  assert.match(src, /col-span-4 border-t[^"]*md:col-span-2 lg:col-span-4/);
});

test("3a, 3b and 3c set their heading and description alike: serif step-4, then the lead at step-1; only 3a is side by side", () => {
  const src = read(DF_PAGE);
  assert.match(src, /<RevealHeading as="h3" className=\{H2\}>\s*\{report\.heading\}\s*<\/RevealHeading>\s*<p className=\{`mt-6 text-pretty \$\{STEP\.lead\}`\}>\{report\.text\}/);
  assert.match(src, /<RevealHeading as="h3" className=\{H2\}>\s*\{week\.heading\}\s*<\/RevealHeading>\s*<p className=\{`mt-6 text-pretty \$\{STEP\.lead\}`\}>\{week\.text\}/);
  assert.doesNotMatch(src, /SectionHeader|const H3/);
  // placements: 3a heading 1 to 6 and description 8 to 12; 3b asset 1 to 7 with its text 8 to 12 (it was 9 to 12) and 24px of
  // its own on the asset's side; 3c text 1 to 5 (it was 1 to 4) with 24px of its own on the asset's side, asset 6 to 12
  // (Mel, 2026-12-15: the text blocks were too narrow)
  assert.match(src, /lg:col-span-6 \$\{H2\}/);
  assert.match(src, /lg:col-span-5 lg:col-start-8/);
  assert.match(src, /\$\{FULL\} lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:self-start lg:pl-6`\}>\s*<RevealHeading as="h3" className=\{H2\}>\s*\{report\.heading/);
  assert.match(src, /\$\{FULL\} lg:col-span-7 lg:col-start-1 lg:row-start-1/, "the report page stays in columns 1 to 7");
  assert.match(src, /\$\{FULL\} lg:col-span-5 lg:pr-6`\}>\s*<RevealHeading as="h3" className=\{H2\}>\s*\{week\.heading/);
  assert.match(src, /const BODY = `\$\{FULL\} lg:col-span-7 lg:col-start-6`;/, "the week map stays in columns 6 to 12");
});

test("the space between two sections is 128 on a desktop, 96 on a tablet and 64 on a phone: half on each side", () => {
  assert.match(read("lib/design/grid.ts"), /SECTION = "py-8 md:py-12 lg:py-16"/);
  const css = read("app/assessments/_components/track.css");
  assert.match(css, /\.df-track \{\s*\/\*[^*]*\*\/\s*--section: 2rem;/);
  assert.match(css, /min-width: 768px\) \{\s*\.df-track \{ --section: 3rem; \}/);
  assert.match(css, /min-width: 1024px\) \{\s*\.df-track \{\s*--section: 4rem;/);
  const page = read(DF_PAGE);
  assert.doesNotMatch(page, /py-36/, "the old 144px padding is gone");
  assert.ok((page.match(/\$\{SECTION\}/g) ?? []).length >= 5, "every block below the hero takes its padding from SECTION, except the grey statement");
  // The grey statement has the whole space between sections inside its band (SECTION is half of it): 64, 96, 128.
  assert.match(page, /\$\{GRID\} py-16 md:py-24 lg:py-32/);
  assert.match(read("lib/design/grid.ts"), /SECTION = "py-8 md:py-12 lg:py-16"/);
});

test("section 5 is the report image beside the offer, with no steps, and every proposed term marked on the local draft only", () => {
  const src = read(DF_PAGE);
  const { included } = DRIVING_FORCES;
  // Mel's wording of 2026-12-12, kept on record, plus the two inclusions added on 2026-12-14.
  // Mel's brief of 2026-12-15 changed the price to $299 and the coaching line to one 60-minute debrief with Grant; the
  // earlier "two private sessions" terms are gone, because the proposal is now one debrief.
  assert.deepEqual(PROPOSED, {
    fee: "$299",
    duration: "about 15 minutes",
    debrief: "One 60-minute private debrief with Grant",
    recommendations: "Practical recommendations for your work",
    plan: "written plan",
    summary: "written summary",
    reply: "within one business day",
  });
  assert.equal(DRIVING_FORCES.termsApproved, false, "nobody has approved the proposed terms yet");
  // Mel removed the two grey draft notes from this section on 2026-12-15 (the mockup warning under the image and the
  // "Draft only: a dotted underline..." line). The dotted underlines stay; the publish gates are what stop a draft going live.
  assert.equal("draftLine" in included, false);
  assert.equal("imageNote" in included, false);

  // The copy of Mel's 2026-12-14 brief, word for word.
  // No full stop (Mel, 2026-12-15): the other section headings have none either.
  assert.equal(included.heading, "More than an assessment report");
  // Mel's description, with Grant's part added on 2026-12-15 (see the SEO and credibility test at the end of this file).
  assert.equal(included.description, "A personalized understanding of what motivates you, reviewed with you personally by Dr. Grant Tate, a Certified Assessment Specialist.");
  assert.equal(DRIVING_FORCES.name, "12 Driving Forces® Assessment & Coaching");
  assert.deepEqual(included.items, [
    ["12 Driving Forces assessment"],
    ["Personalized assessment report"],
    [{ term: "debrief" }],
    [{ term: "recommendations" }],
  ]);
  assert.equal("steps" in included, false, "the three numbered steps are gone from this section");
  assert.equal("sentence" in included, false);

  // The image: a static 4:5 asset through next/image, rounded like the nav, no frame, and flagged as a mockup until it is replaced.
  const { image } = included;
  assert.equal(image.approved, false, "the mockup is not an authorized visual");
  assert.ok(image.width / image.height > 0.79 && image.width / image.height < 0.81, "4:5");
  assert.equal(image.src, "/assessments/driving-forces-report-mockup.webp");
  assert.ok(existsSync(join(ROOT, "public", image.src)), "the WebP is in /public");
  assert.ok(statSync(join(ROOT, "public", image.src)).size < 400 * 1024, "optimized: the 2.4 MB PNG became a WebP");
  assert.match(src, /<Image\s+src=\{included\.image\.src\}\s+alt=\{altFor\(included\.image\.src\)\}/);
  assert.match(src, /width=\{included\.image\.width\}\s+height=\{included\.image\.height\}/, "the real size, so no layout shift");
  assert.match(src, /className="block h-auto w-full rounded-lg"/, "the nav's 10px radius (Mel, 2026-12-15), and no border, shadow or frame");
  // The hero image is square: Mel took its corner radius off on 2026-12-15 (the rest of the page keeps the nav's radius).
  const heroBox = src.slice(src.indexOf('id="hero"'), src.indexOf("{/* 2."));
  assert.doesNotMatch(heroBox, /rounded/, "the hero image has no corner radius");
  const sectionFive = src.slice(src.indexOf('aria-labelledby="included"'), src.indexOf('aria-labelledby="questions"'));
  assert.doesNotMatch(sectionFive, /Placeholder|SHOW_PLACEHOLDERS|Draft only|TTI report/, "no draft note in the section any more");
  assert.match(read("lib/seo/image-alt.ts"), /"\/assessments\/driving-forces-report-mockup\.webp": "Design mockup of/, "the alt text says it is a mockup");

  // Desktop (Mel, 2026-12-15): the image runs to the page's left edge in the first column of a two-column grid, with the
  // headline level with its top and the offer under it in the second; see offer.css.
  assert.match(src, /df-offer__grid grid grid-cols-4 gap-x-6 md:grid-cols-6 lg:grid-rows-\[auto_auto_1fr_auto\] xl:grid-rows-none content-center gap-y-10 \$\{SCREEN\} \$\{SECTION\}/, "a screen tall, content centred (Mel, 2026-12-15)");
  assert.match(src, /lg:col-span-1 lg:col-start-1 lg:row-span-3 lg:row-start-1/, "the image");
  assert.match(src, /lg:col-span-1 lg:col-start-2 lg:self-start/, "the headline");
  assert.match(src, /lg:col-span-1 lg:col-start-2 lg:row-start-2 lg:self-start/, "the offer");
  assert.match(src, /md:col-span-6 md:row-start-1/, "tablet: the headline across the top");

  // The offer: name, four inclusions, the price beside one button, the price smaller than the headline.
  assert.match(src, /<h3 className=\{`text-balance font-medium \$\{STEP\.lead\}`\}>\{page\.name\}<\/h3>/);
  assert.match(src, /included\.items\.map/);
  assert.match(src, /font-normal lining-nums tabular-nums \$\{STEP\.force\}/, "the price: sans, step-3, regular, tabular, so smaller than the h2");
  assert.doesNotMatch(src, /font-normal lining-nums tabular-nums \$\{STEP\.h1\}/);
  assert.match(src, /<Cta placement="bottom" \/>/);
  // No steps, no table, no rules, no dashed box.
  for (const gone of ["PriceTable", "included.steps", "included.sentence", "included.unconfirmed", "facilitator", "divide-y", "<ol"]) {
    const section = src.slice(src.indexOf('aria-labelledby="included"'), src.indexOf('aria-labelledby="questions"'));
    assert.ok(!section.includes(gone), `${gone} is not in section 5`);
  }
  const shared = read("app/assessments/_components/shared.tsx");
  assert.doesNotMatch(shared, /border-dashed|PriceTable/);
  assert.match(shared, /underline decoration-dotted/);
  assert.match(shared, /if \(!SHOW_PLACEHOLDERS \|\| approved\) return <>\{children\}<\/>;/, "the marker shows on the local draft only, and not once the terms are approved");
  // The terms are never typed into the page: they come from PROPOSED through Term and Parts.
  for (const value of Object.values(PROPOSED)) assert.ok(!src.includes(value), `${value} is not written into the page`);
  // The note after the button stays on record for the checkout step; it is not on the page.
  assert.equal(CHECKOUT_LIVE, false);
  assert.deepEqual(included.note.ask, ["We’ll reply ", { term: "reply" }, "."]);
  assert.deepEqual(included.note.buy, ["After you pay, you’ll get your questionnaire link by email ", { term: "reply" }, "."]);
  assert.doesNotMatch(src, /included\.note/, "no response time is stated on the page");
});

test("the track's four texts and the closing line of section 2 follow Mel's 2026-12-14 requests", () => {
  const track = read("app/assessments/_components/ForceTrack.tsx");
  const src = read(DF_PAGE);
  // Area name, force name, description and the caveat under the introduction are all step-1, like the 3b description.
  // From 640px; under it (a 128px circle, a 196px text column) they are body size (2026-12-15, the mobile plan).
  assert.match(track, /const PAIR_TEXT = `\$\{STEP\.lead\} max-sm:text-\[length:var\(--step-0\)\] max-sm:leading-normal`;/);
  assert.match(track, /df-pair__area \$\{PAIR_TEXT\}/);
  assert.match(track, /df-side__name \$\{serif\.className\} font-medium \$\{PAIR_TEXT\}/);
  assert.match(track, /df-side__text \$\{PAIR_TEXT\}/);
  assert.match(src, /\{forces\.caveat\}/);
  // The 3a heading is capped at 9em, so it sets in two lines at every width, "Start with what / drives you" (Mel, 2026-12-15):
  // 7.1em and 4.8em, the closest pair; the whole line is 12.1em, "Start with what drives" 10.4em.
  assert.match(src, /<RevealHeading id="forces" className=\{`\$\{FULL\} max-w-\[9em\] lg:col-span-6 \$\{H2\}`\}>/);
  assert.match(src, /text-pretty \$\{STEP\.lead\} \$\{GREY\}`\}>\{forces\.caveat\}/);
  // The closing line of section 2 starts on the third figure's rule (column 9 on a desktop, 5 on a tablet).
  assert.match(src, /md:col-span-2 md:col-start-5 lg:col-span-4 lg:col-start-9/);
});

test("the questions are stacked under a heading that names the assessment, like the homepage FAQ", () => {
  const src = read(DF_PAGE);
  assert.equal(DRIVING_FORCES.faqHeading, "Questions about the 12\u00a0Driving\u00a0Forces® assessment");
  assert.match(src, /<RevealHeading id="questions" className=\{`\$\{FULL\} lg:col-span-10 lg:col-start-2 \$\{H2\}`\}>\s*\{page\.faqHeading\}/);
  assert.match(src, /content-center gap-y-12 \$\{CONTAINER\}|gap-y-12 \$\{SCREEN\}/);
  // Columns 2 to 11: the block is centred on the page and on grid edges.
  assert.match(src, /<div className=\{`\$\{FULL\} lg:col-span-10 lg:col-start-2`\}>\s*<Questions/);
  assert.doesNotMatch(src, /const HEAD\b/);
});

test("section 4 is a one-paragraph editorial statement, a screen tall on light grey, with a masked, staggered, once-only reveal (Mel, 2026-12-14)", () => {
  const src = read(DF_PAGE);
  const css = read("app/assessments/_components/statement.css");
  const comp = read("app/assessments/_components/Statement.tsx") + read("app/assessments/_components/useRowReveal.ts");
  const { runs } = DRIVING_FORCES.statement;
  // The copy (Mel, 2026-12-14): one sentence (she asked whether ", and make more ..." beats three full stops) set as one
  // paragraph, no forced line breaks.
  const text = (p) => (typeof p === "string" ? p : p.accent);
  assert.deepEqual(runs.map(text), ["Understand what drives you, recognize what brings out your best,", "and make more informed choices about your work."]);
  assert.equal("lines" in DRIVING_FORCES.statement || "sentences" in DRIVING_FORCES.statement, false, "no per-sentence lines any more");
  // The red is the last clause, the one that matters.
  assert.deepEqual(runs.filter((p) => typeof p !== "string").map(text), ["and make more informed choices about your work."]);
  assert.equal(typeof runs.at(-1), "object");
  // On the light grey of the report page and week map (a trial: DESIGN.md allows no other ground), as tall as its text
  // plus 128, 96 and 64px above and below inside the grey. It was a screen tall for a moment; Mel asked to reduce it.
  const section = src.slice(src.lastIndexOf("<section", src.indexOf("<Statement")), src.indexOf("</section>", src.indexOf("<Statement")));
  assert.match(section, /<section className="bg-\[#f3f3f3\]">/);
  assert.match(section, /\$\{GRID\} py-16 md:py-24 lg:py-32/);
  assert.doesNotMatch(section, /SCREEN|min-h/);
  assert.match(read("app/assessments/_components/assets.css"), /--df-grey: #f3f3f3;/, "the same grey as the assets");
  // Across 12 columns, serif in the heavier weight, ink, at step-6 from 1024px up and step-4 below.
  assert.match(section, /lg:col-span-12 \$\{serif\.className\} font-medium \$\{INK\} \$\{STEP\.h2\} lg:text-\[length:var\(--step-6\)\] lg:leading-\[1\.06\]/);
  assert.doesNotMatch(section, /text-center|italic|justify/);
  // Red is on the accent words only, in the brand red, set in the stylesheet and not by the page.
  assert.match(comp, /df-statement__word--accent/);
  assert.match(css, /\.df-statement__word--accent \{\s*color: #ca3726;\s*\}/);
  assert.equal((css.match(/#ca3726/g) ?? []).length, 1);
  assert.doesNotMatch(section, /ca3726/);
  // Only the first row is indented, like a paragraph (not each word, not every wrapped row): half an em on a phone, an em from 640px.
  assert.match(css, /\.df-statement \{[^}]*text-indent: var\(--indent\);/);
  assert.match(css, /--indent: 0\.5em;/);
  assert.match(css, /@media \(min-width: 640px\) \{\s*\.df-statement \{\s*--indent: 1em;/);
  assert.match(css, /\.df-statement__word \{[^}]*text-indent: 0;/);
  // One plain paragraph: balanced, a width in ems so the four rows break the same way at every size, and from 640px
  // the first three rows justified (1 to 2% of stretch) with the last row left as it is.
  assert.match(css, /max-width: 14\.5em;/);
  assert.match(css, /text-wrap: balance;/);
  assert.match(css, /text-wrap: pretty;/, "a phone: too many rows to balance, so no one-word last row");
  assert.match(css, /@media \(min-width: 640px\) \{\s*\.df-statement \{[^}]*text-align: justify;\s*text-align-last: left;/);
  // Each word has its own mask and only a vertical translation moves; a row's words share a delay (the row is measured).
  assert.match(css, /\.df-statement__word \{[^}]*overflow: hidden;/);
  assert.match(css, /--from: 115%;/);
  assert.match(css, /--duration: 1200ms;/);
  assert.match(css, /--stagger: 180ms;/);
  assert.match(css, /--ease: cubic-bezier\(0\.16, 1, 0\.3, 1\);/);
  assert.match(css, /transition: transform var\(--duration\) var\(--ease\) calc\(var\(--row, 0\) \* var\(--stagger\)\);/);
  assert.match(comp, /setProperty\("--row"/);
  const code = (css + comp).replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "");
  assert.doesNotMatch(code, /opacity|fade|blur|filter/i);
  // Once, with no scroll hijacking, no pinning and no new dependency; plain text without JavaScript or under reduced motion.
  assert.match(comp, /new IntersectionObserver/);
  assert.match(comp, /prefers-reduced-motion: reduce/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\), print/);
  assert.match(comp, /watch\.disconnect\(\);/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\), print \{[^}]*\{[^}]*transform: none !important;[^}]*transition: none !important;/);
  assert.doesNotMatch(comp + css, /position: sticky|scroll-snap|addEventListener\("(scroll|wheel)"|framer-motion|gsap/);
  const hiding = css.match(/\[data-reveal="armed"\][^{]*\{[^}]*\}/)[0];
  assert.doesNotMatch(css.slice(0, css.indexOf("[data-reveal=")), /translate3d\(0, var\(--from\)/, "visible by default: it is hidden only once armed by script");
  assert.match(hiding, /translate3d\(0, var\(--from\), 0\)/);
  // Sizes come from the type steps only.
  assert.doesNotMatch(css, /font-size|font-family/);
});

test("3a: the reader's picks stay red (Mel, 2026-12-15)", () => {
  const track = read("app/assessments/_components/ForceTrack.tsx");
  const css = read("app/assessments/_components/track.css");
  const design = read("DESIGN.md");
  const rules = css.replace(/\/\*[\s\S]*?\*\//g, "");
  // Each circle is a button that is pressed or not, one side to a pair, in a labelled group; a second click lets go.
  assert.match(track, /<button\s+type="button"\s+aria-pressed=\{picks\[p\]\.side === i \+ 1\}/);
  assert.match(track, /role="group" aria-label=\{area\}/);
  assert.match(track, /p\.side === side \? \{ side: 0, from: p\.from \} : \{ side, from: side \}/);
  assert.match(track, /data-pick=\{picks\[p\]\.side \|\| undefined\}/);
  // Picks live in the component only: nothing stored, nothing sent.
  assert.doesNotMatch(track, /localStorage|sessionStorage|fetch\(|sendBeacon|document\.cookie/);
  // Red is the primary button's red, sweeps in from the side the line is on over 300ms, and the name turns white.
  assert.match(rules, /\.df-pair \{\s*--pick-ms: 300ms;/);
  // Liquid, not a flat wipe (2026-12-15): a curved front that spreads from the point where the line meets the circle.
  assert.match(rules, /\.df-side__name::before \{[^}]*background: #ca3726;[^}]*clip-path: circle\(0% at var\(--fx, 0%\) var\(--fy, 50%\)\);[^}]*transition: clip-path var\(--pick-ms\)/);
  assert.match(rules, /\.df-side--1 \.df-side__name \{ --fx: 100%; \}/, "the left circle's line is on its right");
  assert.match(rules, /\.df-side--2 \.df-side__name \{ --fx: 0%; \}/, "the right circle's line is on its left");
  assert.match(rules, /\.df-side__name\[aria-pressed="true"\] \{\s*border-color: #ca3726;\s*color: #ffffff;/);
  assert.match(rules, /\.df-side__name\[aria-pressed="true"\]::before \{\s*clip-path: circle\(101% at var\(--fx, 0%\) var\(--fy, 50%\)\);/);
  assert.match(read("app/assessments/_components/InquiryButton.tsx") + read("app/assessments/driving-forces/page.tsx"), /#ca3726/, "the same red as the primary button");
  // The line fills red from the picked circle across to the other, and leaves the same way.
  assert.match(rules, /\.df-pair__line::after \{[^}]*background: #ca3726;[^}]*transform: scaleX\(0\);[^}]*transform-origin: left;/);
  assert.match(rules, /\.df-pair\[data-from="2"\] \.df-pair__line::after \{\s*transform-origin: right;/);
  assert.match(rules, /\.df-pair\[data-pick\] \.df-pair__line::after \{\s*transform: scaleX\(1\);/);
  // Reduced motion: the red appears at once.
  assert.match(rules, /@media \(prefers-reduced-motion: reduce\) \{\s*\.df-side__name,\s*\.df-side__name::before,\s*\.df-pair__line::after \{\s*transition: none;/);
  // Red is set on a pressed circle, the pick's line fill, the keyboard focus ring and the scroll fill's own layers (below).
  const base = rules.slice(0, rules.indexOf("@media (min-width: 1100px)"));
  const reds = base.split("}").filter((block) => /#ca3726/.test(block)).map((block) => block.split("{")[0].trim().replace(/\s+/g, " "));
  assert.deepEqual(reds, [
    ".df-side__name::before",
    '.df-side__name[aria-pressed="true"]',
    ".df-side__name:focus-visible",
    ".df-pair__line::after",
    ".df-side__name::after",
    ".df-pair__line::before",
    ".df-pair__dot",
  ]);
  // No progress dots or final panel were built: the plan removed the progress indicator on 2026-12-12.
  assert.doesNotMatch(track, /progress|final/i);
  // A pinned box that clips (not hides) cannot be scrolled sideways when a button inside takes focus, and a button that
  // takes focus brings its panel on screen.
  assert.match(rules, /overflow: clip;/);
  assert.match(track, /onFocus=\{bringIntoView\}/);
  // DESIGN.md says so.
  assert.match(design, /- \*\*Red\*\* is for the primary action and for the reader's own picks in the Driving Forces track\. Never decoration\./);
});

test("3a: the scroll fills each pair red as it passes, in the pinned track and in the descent, one way, and it stays filled (Mel, 2026-12-15)", () => {
  const track = read("app/assessments/_components/ForceTrack.tsx");
  const css = read("app/assessments/_components/track.css");
  const rules = css.replace(/\/\*[\s\S]*?\*\//g, "");
  const baseEnd = rules.indexOf("@media (min-width: 1100px)");
  const base = rules.slice(0, baseEnd);
  const sharedStart = rules.indexOf("@media (prefers-reduced-motion: no-preference) {", baseEnd);
  const pinned = rules.slice(baseEnd, sharedStart);
  const shared = rules.slice(sharedStart, rules.indexOf("@media (max-width: 639px) {"));
  const reduced = rules.slice(rules.lastIndexOf("@media (prefers-reduced-motion: reduce) {", baseEnd), baseEnd);
  // Each panel knows its place, and each line carries a dot.
  assert.match(track, /className="df-panel" style=\{\{ "--i": p \} as CSSProperties\}/);
  assert.match(track, /<span className="df-pair__line" aria-hidden="true">\s*<span className="df-pair__dot" \/>\s*<\/span>/);
  // The three layers are hidden by default, so a page with no scroll value (reduced motion, no script) never shows them.
  assert.match(base, /\.df-side__name::after \{[^}]*background: #ca3726;[^}]*clip-path: circle\(0% at var\(--fx, 0%\) var\(--fy, 50%\)\);/);
  assert.match(base, /\.df-pair__line::before \{[^}]*background: #ca3726;[^}]*clip-path: inset\(0 100% 0 0\);/);
  assert.match(base, /\.df-pair__dot \{[^}]*background: #ca3726;[^}]*transform: scale\(0\);/);
  assert.doesNotMatch(reduced, /--c1|--c2|--l\b|#ca3726/, "no scroll fill with reduced motion");
  // The fill rules live in one shared block, never with reduced motion, and only where the browser can do the sums.
  assert.match(shared, /^@media \(prefers-reduced-motion: no-preference\) \{\s*@supports \(color: color-mix\(in srgb, red 50%, blue\)\) \{/);
  assert.doesNotMatch(base + pinned, /--c1|--c2/, "the three windows are defined once, in the shared block");
  // The pinned track gives each pair its distance from the scroll value; the descent writes --t itself (inline). A pair with
  // neither is not lit: the default has no weight, so it cannot override either.
  assert.match(pinned, /@supports \(color: color-mix\(in srgb, red 50%, blue\)\) \{/);
  assert.match(pinned, /--d: calc\(var\(--p, 0\) \* var\(--steps\) - var\(--i, 0\)\);/);
  assert.match(pinned, /--t: clamp\(0, 1 \+ var\(--d\) \/ 0\.8, 1\);/, "fills over most of the pair's approach, then stays filled: one direction");
  assert.match(shared, /:where\(\.df-pair\) \{\s*--t: 0;\s*\}/);
  assert.doesNotMatch(rules, /abs\(/, "no return trip: nothing empties as the pair moves on");
  // In order: the first circle, then the line, then the second circle.
  assert.match(shared, /--c1: clamp\(0, var\(--t\) \/ 0\.3, 1\);/);
  assert.match(shared, /--l: clamp\(0, \(var\(--t\) - 0\.25\) \/ 0\.5, 1\);/);
  assert.match(shared, /--c2: clamp\(0, \(var\(--t\) - 0\.7\) \/ 0\.3, 1\);/);
  // A curve that grows from the line side (--fx and --fy: where the line meets the circle) and covers the disc at 101%.
  assert.match(shared, /\.df-side--1 \.df-side__name \{\s*--c: var\(--c1\);\s*\}/);
  assert.match(shared, /\.df-side--2 \.df-side__name \{\s*--c: var\(--c2\);\s*\}/);
  assert.match(shared, /\.df-side__name::after \{\s*clip-path: circle\(calc\(var\(--c\) \* 101%\) at var\(--fx\) var\(--fy, 50%\)\);/);
  assert.match(shared, /\.df-pair__line::before \{\s*clip-path: inset\(0 calc\(\(1 - var\(--l\)\) \* 100%\) 0 0\);/);
  // The name turns white only once the fill has covered it.
  assert.match(shared, /color-mix\(in srgb, #ffffff calc\(clamp\(0, \(var\(--c\) - 0\.85\) \/ 0\.15, 1\) \* 100%\), #111111\)/);
  // The dot rides the head of the line by transform (never by left), biggest half way.
  assert.match(base, /\.df-pair__line \{[^}]*container-type: inline-size;/);
  assert.match(shared, /\.df-pair__dot \{\s*transform: translateX\(calc\(var\(--l\) \* 100cqw\)\) scale\(calc\(4 \* var\(--l\) \* \(1 - var\(--l\)\)\)\);/);
  assert.doesNotMatch(shared.slice(shared.indexOf("@supports")), /(^|\s)(left|top|margin-left|width|height):/m, "the fill moves no layout property");
  // The scroll drives it directly: no transition lags behind (the unpicked side of a picked pair gives its red back over 300ms).
  assert.match(shared, /\.df-side__name:not\(\[aria-pressed="true"\]\) \{\s*transition: none;/);
  assert.match(shared, /\.df-pair\[data-pick="1"\] \.df-side--2 \.df-side__name::after,\s*\.df-pair\[data-pick="2"\] \.df-side--1 \.df-side__name::after \{\s*clip-path: circle\(0% at var\(--fx\) var\(--fy, 50%\)\);\s*transition: clip-path var\(--pick-ms\)/);
  // The scroll value --p is used for the pinned move and the pinned distance, nothing else.
  assert.equal((rules.match(/var\(--p, 0\)/g) ?? []).length, 2);
  // The descent: ForceTrack.tsx writes --t per pair from where it is on the screen, eased, and only in that layout.
  const code = track.replace(/\/\/.*$/gm, "").replace(/\/\*[\s\S]*?\*\//g, "");
  assert.match(code, /const FROM = 0\.8;/);
  assert.match(code, /const TO = 0\.45;/);
  assert.match(code, /along\[i\] = Math\.min\(1, Math\.max\(0, \(start - box\.top\) \/ \(start - end\)\)\);/);
  assert.match(code, /const end = height \* TO - box\.height \/ 2;/, "complete when the pair's centre reaches TO");
  assert.match(code, /el\.style\.setProperty\("--t", value\);/);
  assert.match(code, /el\.style\.removeProperty\("--t"\);/, "cleared when the layout changes to the pinned one or to reduced motion");
  assert.match(code, /if \(reduced\.matches\) return;/);
  assert.doesNotMatch(code, /tabindex|tabIndex|scroll-snap|scrollLeft/, "no sideways row, so no keyboard stop for one");
});

test("the hero is the booklet image as a full-size WebP, cropped to keep both page titles on small screens (Mel, 2026-12-15)", () => {
  const { hero } = DRIVING_FORCES;
  assert.equal(hero.photo.src, "/assessments/driving-forces-hero.webp");
  const file = readFileSync(new URL(`../../public${hero.photo.src}`, import.meta.url));
  assert.equal(file.subarray(0, 4).toString("latin1"), "RIFF");
  assert.equal(file.subarray(8, 12).toString("latin1"), "WEBP");
  assert.ok(file.length < 300 * 1024, "web-friendly: under 300 KB (the PNG was 2.4 MB)");
  // 1122 x 1402, the size of the original, so nothing is thrown away. The VP8 header stores the size.
  const chunk = file.subarray(12, 16).toString("latin1");
  const [w, h] = chunk === "VP8 " ? [file.readUInt16LE(26) & 0x3fff, file.readUInt16LE(28) & 0x3fff] : [0, 0];
  assert.deepEqual([w, h], [1122, 1402]);
  assert.equal(hero.smallPosition, "50% 40%");
  assert.equal(hero.phonePosition, "50% 42%");
  assert.equal(hero.imageApproved, false, "still a mockup: it blocks publishing");
  // The alt describes what is visible and never promises a printed booklet.
  const alt = altFor(hero.photo.src);
  assert.doesNotMatch(alt, /receive|you get|included|booklet/i);
  assert.match(alt, /open book/);
  // The social card keeps its own alt (it is the man's photo, not the hero).
  assert.match(read(DF_PAGE), /alt: altFor\("\/assessments\/og\/driving-forces\.jpg"\)/);
});

test("every Driving Forces section uses the nav's own edges, 1238px of content from 1344px up (Mel, 2026-12-15)", () => {
  const grid = read("lib/design/grid.ts");
  const page = read(DF_PAGE);
  const track = read("app/assessments/_components/ForceTrack.tsx");
  const css = read("app/assessments/_components/track.css");
  // The nav (untouched) is 1280px wide in its initial state, with a 1px border and 20px padding on a desktop, so its content
  // runs 1238px from the logo to the button; the nav's page margin plus padding and border is 53px (from 1024px), 41px, 23px.
  assert.match(grid, /export const WIDE =\s*"w-full px-\[max\(23px,calc\(\(100%_-_1238px\)_\/_2\)\)\] sm:px-\[max\(41px,calc\(\(100%_-_1238px\)_\/_2\)\)\] lg:px-\[max\(53px,calc\(\(100%_-_1238px\)_\/_2\)\)\]";/);
  assert.match(grid, /export const CONTAINER = "mx-auto w-full max-w-\[1160px\] px-5 sm:px-8";/, "the collection page keeps its own container");
  assert.doesNotMatch(page, /\$\{CONTAINER\}|CONTAINER,/, "no section of this page uses the old container");
  assert.ok((page.match(/\$\{WIDE\}/g) ?? []).length >= 7);
  assert.match(track, /className=\{`df-track__head \$\{WIDE\}`\}/);
  // The track's edge maths and the skip link use the same numbers as WIDE.
  assert.doesNotMatch(css, /1096px/);
  assert.match(css, /--left: max\(var\(--side\), calc\(\(100cqw - 1238px\) \/ 2\)\);/);
  assert.match(css, /--pw: min\(1238px, /);
  assert.match(css, /left: max\(var\(--side\), calc\(\(100% - 1238px\) \/ 2\)\);/);
  assert.match(css, /\.df-track \{\s*(?:\/\*[^*]*\*\/\s*)?--section: 2rem;\s*(?:\/\*[^*]*\*\/\s*)?--side: 23px;/);
  assert.match(css, /@media \(min-width: 640px\) \{\s*\.df-track \{ --side: 41px; \}/);
  assert.match(css, /@media \(min-width: 1024px\) \{\s*\.df-track \{\s*--section: 4rem;\s*--side: 53px;/);
  // The statement keeps the width its breaks depend on and is centred in the wider content.
  assert.match(read("app/assessments/_components/statement.css"), /\.df-statement \{[^}]*margin: 0 auto;[^}]*max-width: 14\.5em;/);
  // Section 5's image runs to the page edge from 1024px and is never wider than 660px (see offer.css).
  assert.match(page, /sizes="\(min-width: 1024px\) 660px, \(min-width: 768px\) 34vw, 100vw"/);
});

test("the Driving Forces answers run wider than the shared default; the collection page keeps its own (Mel, 2026-12-15)", () => {
  const grid = read("lib/design/grid.ts");
  assert.match(grid, /MEASURE = "max-w-\[50ch\]"/, "the shared measure is unchanged");
  assert.match(grid, /MEASURE_WIDE = "max-w-\[66ch\]"/);
  const shared = read("app/assessments/_components/shared.tsx");
  assert.match(shared, /measure = MEASURE,/, "the default answer width is the shared one");
  assert.match(shared, /<p className=\{`\$\{measure\} text-pretty \$\{STEP\.body\}`\}>/);
  assert.match(read(DF_PAGE), /<Questions\s+measure=\{MEASURE_WIDE\}/, "only this page passes the wider width");
  assert.doesNotMatch(read("app/assessments/page.tsx"), /MEASURE_WIDE/, "the collection page is unchanged");
});

test("every section heading rises in row by row with the statement's masked reveal; the hero heading stays still (Mel, 2026-12-15)", () => {
  const page = read(DF_PAGE);
  const comp = read("app/assessments/_components/RevealHeading.tsx");
  const css = read("app/assessments/_components/reveal.css");
  const hook = read("app/assessments/_components/useRowReveal.ts");
  // The six section headings use it; the hero's H1 and the offer's small name are not section headings and are left alone.
  assert.equal((page.match(/<RevealHeading\b/g) ?? []).length, 6);
  for (const id of ["work", "forces", "included", "questions"]) assert.match(page, new RegExp(`<RevealHeading id="${id}"`), `#${id} keeps its id for aria-labelledby`);
  assert.equal((page.match(/<RevealHeading as="h3"/g) ?? []).length, 2, "3b and 3c stay h3");
  assert.match(page, /<h1 id="title"/, "the hero heading is a plain h1, not animated");
  assert.doesNotMatch(page, /<h2\b/, "no plain h2 is left");
  // The same motion tokens as the statement, and only a vertical translation moves.
  const statement = read("app/assessments/_components/statement.css");
  for (const token of [/--from: 115%;/, /--duration: 1200ms;/, /--stagger: 180ms;/, /--ease: cubic-bezier\(0\.16, 1, 0\.3, 1\);/]) {
    assert.match(css, token);
    assert.match(statement, token, "the statement has the same token");
  }
  assert.match(css, /\.df-reveal__word \{[^}]*overflow: hidden;/);
  assert.match(css, /\.df-reveal\[data-reveal="armed"\] \.df-reveal__text \{\s*transform: translate3d\(0, var\(--from\), 0\);/);
  assert.match(css, /transition: transform var\(--duration\) var\(--ease\) calc\(var\(--row, 0\) \* var\(--stagger\)\);/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\), print \{[^}]*\{[^}]*transform: none !important;[^}]*transition: none !important;/);
  const code = (css + comp).replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "");
  assert.doesNotMatch(code, /opacity|fade|blur|filter|font-size|font-family/i);
  // Visible by default; hidden only once script arms it, and only for a heading that is below the fold.
  assert.doesNotMatch(css.slice(0, css.indexOf("[data-reveal=")), /translate3d\(0, var\(--from\)/);
  // One shared hook, so the statement and the headings cannot drift apart.
  assert.match(read("app/assessments/_components/Statement.tsx"), /useRowReveal\(ref, "\.df-statement__word"\)/);
  assert.match(comp, /useRowReveal\(ref, "\.df-reveal__word"\)/);
  assert.match(hook, /setProperty\("--row"/);
  // A heading that fits on one row has no second row to stagger, so its words follow one another (72ms apart) instead of
  // rising as one block (Mel, 2026-12-15). Rows of a longer heading or of the statement are numbered as before.
  assert.match(hook, /const WORD_STEP = 0\.4;/);
  assert.match(hook, /const oneRow = row === 0 && words\.length > 1;/);
  assert.match(hook, /oneRow \? i \* WORD_STEP : rows\[i\]/);
  assert.match(hook, /new IntersectionObserver/);
  assert.match(hook, /prefers-reduced-motion: reduce/);
  assert.match(hook, /box\.top < window\.innerHeight && box\.bottom > 0\) return/, "already on screen at load: shown as it is");
  assert.match(hook, /watch\.disconnect\(\);/, "once");
  // The heading is real text with real spaces, so it reads the same without script.
  assert.match(comp, /children\.split\(" "\)/);
  assert.match(comp, /\{i > 0 && " "\}/);
  assert.doesNotMatch(comp + hook, /position: sticky|scroll-snap|addEventListener\("(scroll|wheel)"|framer-motion|gsap|lenis/i);
  // The question section's heading keeps its non-breaking spaces, so "12 Driving Forces®" never splits across masks.
  assert.match(DRIVING_FORCES.faqHeading, /12\u00a0Driving\u00a0Forces®/);
});

test("the three figures count up from 0 once, and the real figure is always in the page (Mel, 2026-12-15)", () => {
  const page = read(DF_PAGE);
  const comp = read("app/assessments/_components/CountUp.tsx");
  assert.equal((page.match(/<CountUp\b/g) ?? []).length, 1, "one element in the list, so one per figure");
  assert.match(page, /<CountUp value=\{value\} delay=\{n \* 220\} className=\{`block lining-nums tabular-nums font-normal \$\{STEP\.h1\}`\} \/>/, "tabular lining figures at step-6, staggered by 220ms");
  // From 0, eased out, about two seconds, once.
  assert.match(comp, /const DURATION = 2200;/);
  // The stagger only passes the count from one figure to the next when they arrive together, from 768px (the page's md
  // breakpoint, where the figures sit side by side); stacked, each starts when it arrives (mobile plan step 3, 2026-12-15).
  assert.match(comp, /const SIDE_BY_SIDE = "\(min-width: 768px\)";/);
  assert.match(comp, /const wait = window\.matchMedia\(SIDE_BY_SIDE\)\.matches \? delay : 0;/);
  assert.match(comp, /\}, wait\);/);
  assert.match(read(DF_PAGE), /className="col-span-4 border-t border-\[#111111\] pt-5 md:col-span-2 lg:col-span-4"/, "one column below 768px, three across from it");
  assert.match(comp, /1 - Math\.pow\(2, -10 \* t\)/, "ease-out");
  assert.match(comp, /\$\{before\}0\$\{after\}/, "starts at 0");
  assert.match(comp, /el\.textContent = t >= 1 \? value : /, "ends on the exact figure");
  assert.match(comp, /watch\.disconnect\(\);/, "once");
  assert.match(comp, /prefers-reduced-motion: reduce/);
  assert.match(comp, /box\.top < window\.innerHeight && box\.bottom > 0\) return/, "already on screen at load: left as it is");
  // Only the visible digits count; the real figure is in a hidden copy for screen readers, and the server renders it.
  // In print the hidden copy is the one shown, so a figure still waiting to count never prints as 0%.
  assert.match(comp, /<span className="sr-only print:not-sr-only">\{value\}<\/span>/);
  assert.match(comp, /<span ref=\{visible\} aria-hidden="true" className="print:hidden">\s*\{value\}\s*<\/span>/);
  // The three figures are those in the data, unchanged.
  assert.deepEqual(DRIVING_FORCES.work.figures.map((f) => f.value), ["52%", "19%", "10%"]);
  assert.doesNotMatch(comp, /position: sticky|addEventListener\("(scroll|wheel)"|framer-motion|gsap|lenis/i);
});

test("3a: the track eases towards the scroll so it glides, and the fill spreads like a liquid (Mel, 2026-12-15)", () => {
  const track = read("app/assessments/_components/ForceTrack.tsx");
  const code = track.replace(/\/\/.*$/gm, "").replace(/\/\*[\s\S]*?\*\//g, "");
  // The scroll value is read, then eased towards, at the same rate at any frame rate; it never takes scrolling away.
  assert.match(code, /const GLIDE = 220;/);
  // Each pair rests in place for a fifth of its stretch of scrolling, and the slide between two rests is mostly a straight run.
  assert.match(code, /const DWELL = 0\.2;/);
  assert.match(code, /const EASE = 0\.4;/);
  assert.match(code, /target = \(from \+ \(1 - EASE\) \* t \+ EASE \* t \* t \* \(3 - 2 \* t\)\) \/ steps;/);
  assert.match(code, /\(at - from - DWELL \/ 2\) \/ \(1 - DWELL\)/, "half the rest before a pair, half after");
  assert.match(code, /const ease = 1 - Math\.exp\(-dt \/ GLIDE\);/, "the same glide at any frame rate");
  assert.match(code, /shown \+= \(target - shown\) \* ease;/);
  assert.match(code, /lit\[i\] \+= \(along\[i\] - lit\[i\]\) \* ease;/, "the descent glides too");
  assert.match(code, /let settled = false;/);
  assert.match(code, /if \(!settled\) shown = target;/, "a reload part-way down starts there instead of gliding from 0");
  assert.match(code, /if \(!settled\) lit\[i\] = along\[i\];/);
  assert.match(code, /if \(moving\) frame = requestAnimationFrame\(tick\);/, "it stops once it has arrived");
  assert.match(code, /pinEl\.style\.setProperty\("--p", shown\.toFixed\(4\)\)/);
  assert.doesNotMatch(code, /wheel|preventDefault|scrollBy|scrollIntoView|touchmove|lenis/);
  // Never with reduced motion.
  assert.match(code, /if \(reduced\.matches\) return;/);
  // The fill front is a curve, not a flat wipe, for the pick and for the scroll.
  const css = read("app/assessments/_components/track.css").replace(/\/\*[\s\S]*?\*\//g, "");
  assert.equal((css.match(/circle\(/g) ?? []).length, 5, "pick: hidden and pressed; scroll: hidden and driven; the unpicked side giving its red back");
  assert.doesNotMatch(css.replace(/\.df-pair__line::before \{[^}]*\}/g, "").replace(/\.df-track__skip[^{]*\{[^}]*\}/g, ""), /clip-path: inset\(0 /, "no flat wipe is left on a circle");
});

test("the two assets play their drawing once, in view: staged, nothing fades, no looping except the dashes", () => {
  const stage = read("app/assessments/_components/StagedFigure.tsx");
  const css = read("app/assessments/_components/alive.css");
  const report = read("app/assessments/_components/ReportPreview.tsx");
  const map = read("app/assessments/_components/WeekMap.tsx");
  // Both assets sit in the staged figure; only the map asks for the drift.
  assert.match(report, /<StagedFigure>/);
  assert.match(map, /<StagedFigure className="df-map-figure" flow>/);
  // The states: armed only when it is off screen at load and motion is allowed, shown once, the observer lets go.
  assert.match(stage, /prefers-reduced-motion: reduce/);
  assert.match(stage, /"IntersectionObserver" in window/);
  assert.match(stage, /el\.dataset\.stage = "armed"/);
  assert.match(stage, /el\.dataset\.stage = "shown"[\s\S]*once\.disconnect\(\)/);
  assert.match(stage, /entry\.isIntersecting \? "on" : "off"/, "the drift runs only while the map is on screen");
  assert.doesNotMatch(stage, /preventDefault|scrollTo|scrollBy|wheel|touchmove/, "no scroll hijacking");
  // Nothing fades.
  assert.doesNotMatch(css.replace(/\/\*[\s\S]*?\*\//g, ""), /opacity/, "no opacity anywhere in the motion");
  // The report: the highlight, the loop, the underline and the note each have their own delay, in reading order.
  const delays = [/\.df-report mark \{[^}]*400ms/, /\.df-report__circled svg \{[^}]*2200ms/, /\.df-report__underlined \{[^}]*3500ms/, /\.df-report__note \{[^}]*4700ms/];
  for (const d of delays) assert.match(css.replace(/\s+/g, " ").replace(/\[data-stage="shown"\] /g, ""), d);
  assert.match(css, /@property --df-sweep \{[^}]*<angle>/, "the loop is drawn by an angle that can be transitioned");
  // The map: group number --g and task number --t drive the stagger; the dot and the name follow the curves.
  for (const v of ['"--g": g', '"--t": t']) assert.ok(map.includes(v), v);
  assert.match(map, /<span className="df-map__force-name"/);
  assert.match(css, /calc\(var\(--stagger\) \+ var\(--t, 0\) \* 120ms\)/);
  // Only the dashes loop, one dash period per turn (5 on, 5 off = 10), paused off screen, absent with reduced motion.
  assert.equal((css.match(/infinite/g) ?? []).length, 2, "the dashes on the lines and on the key sample, nothing else loops");
  assert.match(css, /stroke-dashoffset: -10;/);
  assert.match(read("app/assessments/_components/assets.css"), /stroke-dasharray: 5 5;/);
  assert.match(css, /\[data-flow="on"\] \.df-map__task\[data-ai\] \.df-map__rule line/);
  // The phone map (below 600px) plays the same drawing turned downward: a group's lines wiped open from the top, then
  // its dot, then its name; the dashes drift down the same lines. It adds no loop of its own (the count above).
  assert.match(css, /\[data-flow="on"\] \.df-week__lines path\[data-ai\] \{\s*animation: df-drift 1250ms linear infinite calc\(var\(--g, 0\) \* 500ms \+ 2400ms\);/);
  assert.match(css, /\[data-stage="armed"\] \.df-week__lines \{\s*clip-path: inset\(-4px -4px 100% -4px\);/);
  assert.match(css, /\[data-stage="shown"\] \.df-week__lines \{\s*clip-path: inset\(-4px -4px -4px -4px\);\s*transition: clip-path 1100ms var\(--ease-draw\) var\(--stagger\);/);
  assert.match(css, /\[data-stage="shown"\] \.df-week__force::before \{[^}]*calc\(var\(--g, 0\) \* 500ms \+ 1300ms\)/, "the dot lands on the wide map's clock");
  assert.match(css, /\[data-stage="shown"\] \.df-week__force-name \{[^}]*calc\(var\(--stagger\) \+ 1450ms\)/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\), print \{[\s\S]*\.df-week__lines,\s*\[data-stage\] \.df-week__force-name \{\s*clip-path: none !important;/);
  assert.match(css, /\[data-flow\] \.df-week__lines path,/, "no drift with reduced motion");
  assert.match(css, /@media \(prefers-reduced-motion: reduce\), print \{[\s\S]*animation: none !important/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\), print \{[\s\S]*background-size: 100% 100% !important/);
});

test("SEO and credibility pass (Mel, 2026-12-15): the description, the definition, the facts about Grant and TTI, and nothing more is claimed", () => {
  const src = read(DF_PAGE);
  const { seo, hero, forces, included, faqs, engagement } = DRIVING_FORCES;

  // Title and headline are kept; the description leads with the instrument and names who runs the debrief.
  assert.equal(seo.title, "12 Driving Forces Assessment & Coaching");
  // The headline names the instrument, as the title does (Mel, 2026-12-15, SEO: "make the headline straightforward"). It carries the
  // registered mark, so the mark is on first use for the page; the question follows in the line under it.
  assert.equal(hero.headline, "12 Driving Forces® assessment and coaching");
  assert.equal(hero.headline.replace("®", "").replace("assessment and coaching", "Assessment & Coaching"), seo.title, "the headline and the title name the same thing");
  assert.equal(seo.description, "The 12 Driving Forces® motivation assessment with a private debrief by Dr. Grant Tate, Certified Assessment Specialist. For when your work changes.");
  assert.ok(seo.description.length >= 120 && seo.description.length <= 155, `description is ${seo.description.length} characters`);
  assert.doesNotMatch(seo.description, /\$|\d{3}|minutes|sessions/, "no price, length or session count in the metadata");
  // The structured data says the same facts as the page, without the designation: nothing is marked up as a credential.
  assert.equal(seo.schemaDescription, "The 12 Driving Forces® motivation assessment with a private debrief by Dr. Grant Tate.");
  assert.match(src, /description: page\.seo\.schemaDescription,/);
  assert.doesNotMatch(src, /aggregateRating|"review"|hasCredential|\boffers\s*:|\bperformer\b|knowsAbout/, "no ratings, credentials, offers or speculative markup in the page's JSON-LD");

  // Who runs the debrief is confirmed (Mel); the designation is used exactly as given.
  assert.equal(engagement.facilitator, "Dr. Grant Tate, Certified Assessment Specialist");
  // "Dr. Grant Tate" has non-breaking spaces so it never splits over two rows.
  assert.equal(hero.proposition, "What drives you in an AI-enabled world? A private debrief with Dr.\u00a0Grant\u00a0Tate, for when your work changes.");
  assert.match(src, /<KeepAiEnabled>\{hero\.proposition\}<\/KeepAiEnabled>/, "AI-enabled does not split at its hyphen in the line under the headline");
  assert.match(read("app/assessments/page.tsx"), /<KeepAiEnabled>\{DRIVING_FORCES\.hero\.question\}<\/KeepAiEnabled>/, "the collection page's feature band keeps the question, with the name under it");

  // Definition first, in the section that explains the six areas: TTI named as the developer, motivations and not behavior.
  assert.equal(forces.intro, "Developed by TTI Success Insights, the 12 Driving Forces® assessment explores the underlying motivations that influence your behavior, decisions and engagement at work.");
  assert.equal((src.match(/<section\b/g) ?? []).length, 6, "no new section for any of this");

  // Every sentence on the page that names TTI, Grant or the report, checked for claims nobody has established.
  const copy = JSON.stringify([hero, forces, included, faqs, DRIVING_FORCES.coach.paragraphs]);
  assert.doesNotMatch(copy, /TTI[- ]certified|certified (by|through) TTI|authori[sz]ed|accredited|official partner|\bpartner\b|licen[cs]ed|reseller|endorsed/i, "no TTI certification, partnership, accreditation or licence is claimed");
  assert.match(copy, /Developed by TTI Success Insights/);
  assert.equal((copy.match(/Certified Assessment Specialist/g) ?? []).length >= 3, true, "the designation, as given, where Grant is introduced");
  assert.match(DRIVING_FORCES.faqs[5].answer, /does not measure AI readiness, diagnose anxiety, predict career success or determine job risk/);
  assert.doesNotMatch(copy, /measures? (your )?AI readiness(?!,)|predicts? (your )?(career )?success(?! or)|diagnos(es|e) (AI )?anxiety(?!,)/i);

  // The FAQs: definition, the six areas in TTI's words and order, the person who helps, the difference from the live offer.
  const [what, areas, who, , versus] = faqs;
  assert.match(what.answer, /developed by TTI Success Insights/);
  assert.match(what.answer, /not how you behave or how skilled you are/, "motivation, set apart from behavior and capability");
  assert.deepEqual(forces.pairs.map((p) => p.area), ["Knowledge", "Utility", "Surroundings", "Others", "Power", "Methodologies"]);
  for (const area of forces.pairs.map((p) => p.area)) assert.ok(areas.answer.includes(area), `${area} is in "What are the 12 Driving Forces?"`);
  assert.ok(areas.answer.indexOf("Knowledge") < areas.answer.indexOf("Methodologies"));
  assert.match(areas.answer, /put[s]? all twelve in your order/, "the ranking is within the person");
  assert.match(areas.answer, /compare with the wider population/, "and the report also compares with the population (TTI's sample report, Areas for Awareness)");
  for (const f of areas.answer.match(/Instinctive|Intellectual|Selfless|Resourceful/g) ?? []) assert.fail(`${f} repeats the interactive section`);
  assert.match(who.answer, /^Dr\. Grant Tate, a Certified Assessment Specialist, reviews your results with you personally\./);
  assert.match(versus.answer, /^Personal Assessment & Coaching is broader\./);
  assert.match(versus.answer, /focuses on what motivates you and how that relates to your changing work/);
  // The live Personal Assessment & Coaching page is described only in its own published words (four areas) and is not changed.
  const pac = getOffering("personal-assessment-coaching");
  assert.ok(pac.intro.join(" ").includes("how you tend to work with others, what motivates you, how you make judgments, and the professional skills you’ve developed"));

  // The official TTI sample report, under the picture in "What you get", named as TTI's own.
  assert.equal(included.sample.href, "https://images.ttisi.com/wp-content/uploads/2025/06/12110351/MarketingShortenedReport_12DrivingForces.pdf");
  assert.equal(included.sample.label, "View a sample assessment report");
  assert.match(included.sample.note, /^Official TTI sample/);
  assert.match(src, /<Image\s+src=\{included\.image\.src\}[\s\S]*?\/>\s*\{\/\*[\s\S]*?\*\/\}\s*<p[^>]*>\s*<a href=\{included\.sample\.href\} target="_blank" rel="noopener noreferrer"/, "the link is right under the picture and opens safely in a new tab");
  assert.doesNotMatch(altFor(included.image.src), /official|TTI sample/i, "the mockup's alt text does not pass the mockup off as the sample");
  assert.match(altFor(included.image.src), /mockup/i);

  // The collection page's profile line (it reads DRIVING_FORCES.coach) says the same about Grant, and only that.
  assert.match(DRIVING_FORCES.coach.paragraphs[0], /As a Certified Assessment Specialist, he conducts every assessment debrief himself\./);
});

test("internal links: in the body, to live pages, and the collection only where it can be visited (Mel, 2026-12-15)", () => {
  const src = read(DF_PAGE);
  const links = DRIVING_FORCES.faqs.flatMap((f) => f.links ?? []);
  assert.deepEqual(
    links.map((l) => l.href),
    ["/team/grant", "/coaching", "/offerings/personal-assessment-coaching", "/assessments", "/services/organizational-assessment"],
  );
  // Every target is a real page, so none is a dead end.
  for (const { href } of links) {
    if (href.startsWith("/offerings/")) assert.ok(getOffering(href.split("/").pop()), `${href} is an offering`);
    else assert.ok(existsSync(join(ROOT, "app", href, "page.tsx")), `${href} has a page`);
  }
  // The collection page is a draft: its link, and its breadcrumb, exist only where SHOW_ASSESSMENTS is true.
  assert.deepEqual(links.filter((l) => l.needs === "collection").map((l) => l.href), ["/assessments"]);
  assert.match(src, /f\.links\.filter\(\(l\) => !\("needs" in l\) \|\| SHOW_ASSESSMENTS\)/);
  assert.match(src, /\.\.\.\(SHOW_ASSESSMENTS \? \[\{ name: "Assessments", path: "\/assessments" \}\] : \[\]\),\s*\{ name: page\.seo\.title, path: PATH \},/);
  assert.doesNotMatch(src.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, ""), /href="\/assessments"/, "no unconditional link to the collection page");
  // Nothing outside the draft pages gained a link to a draft route: the live offering is untouched.
  assert.match(read("app/coaching/page.tsx"), /\{SHOW_DRIVING_FORCES && \(/);
  assert.doesNotMatch(read("lib/offerings/offerings.ts"), /driving-forces|\/assessments/);
});

test("section 5 inset: one sentence about the live Personal Assessment & Coaching engagement under the offer (Mel, 2026-12-15)", () => {
  const src = read(DF_PAGE);
  const alt = DRIVING_FORCES.included.alternative;
  const pac = getOffering(alt.offeringSlug);
  assert.equal(alt.offeringSlug, "personal-assessment-coaching");
  assert.ok(pac, "the offering exists");

  // The name and the address are read from the live offering, so they cannot drift: neither is typed on the page.
  assert.match(src, /const pac = getOffering\(alt\.offeringSlug\);/);
  assert.match(src, /\{pac\.name\}/);
  assert.match(src, /href=\{`\/offerings\/\$\{pac\.slug\}`\}/);
  assert.equal(pac.name, "Personal Assessment & Coaching");
  // Mel's sentence, word for word (the no-break spaces inside two names are not words).
  const sentence = `${alt.before}${pac.name}${alt.after}`.replace(/\u00a0/g, " ");
  assert.equal(
    sentence,
    "If you\u2019d like to explore beyond your motivations, our Personal Assessment & Coaching engagement combines 12 Driving Forces\u00ae, DISC, and the Acumen Capacity Index with personalized coaching to help you better understand how you think, work and interact with others.",
  );
  assert.match(alt.after, /12\u00a0Driving\u00a0Forces\u00ae/, "no line splits the first name");
  assert.match(alt.after, /Acumen\u00a0Capacity\u00a0Index/, "no line splits the last name");
  assert.equal(alt.link, "Explore the complete engagement");
  // The three instruments are the ones the live page names; "Workplace Competencies" is not named there, so it is not named here.
  const live = [pac.intro.join(" "), ...pac.faqs.map((f) => f.answer)].join(" ").replace(/\u2019/g, "'");
  for (const name of ["12 Driving Forces", "DISC", "Acumen Capacity Index"]) assert.ok(live.includes(name), `the live offering names ${name}`);
  assert.doesNotMatch(JSON.stringify(alt), /Workplace Competencies/);
  // No price, session count or facilitator is stated, so nothing in the block waits for Grant.
  assert.doesNotMatch(JSON.stringify(alt), /\$|session|Grant|"term"/);
  assert.doesNotMatch(src.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, ""), /\$599|pac\.fee/, "the page never shows or types the live price");

  // Composition: after the offer in reading order; sharp, flat and warm; a red text link, not a second filled button.
  assert.ok(src.indexOf("<Cta placement=\"bottom\" />") < src.indexOf("{alt.before}"), "the inset follows the standalone offer");
  assert.ok(src.indexOf("alt={altFor(included.image.src)}") < src.indexOf("<Cta placement=\"bottom\" />"), "image, then offer, then inset on a phone");
  const insetStart = src.indexOf("{pac ? (");
  const inset = src.slice(insetStart, src.indexOf(") : null}", insetStart)).replace(/\{\/\*[\s\S]*?\*\/\}/g, "");
  assert.match(inset, /\$\{INSET\} px-6 py-6 md:px-8 md:py-7/);
  assert.doesNotMatch(inset, /rounded|border|shadow|divide|<hr|<button|<InquiryButton|<Cta|<Image|bg-\[#ca3726\]/, "no corners, border, shadow, rule, button or image in the inset");
  assert.match(inset, /\$\{TEXT_LINK\} \$\{TAP\} text-\[#ca3726\]/, "the second action is a red text link");
  assert.match(inset, /<svg\s+aria-hidden="true"/, "the arrow is drawn and hidden from screen readers");
  assert.match(src, /const INSET = "bg-\[#f3f3f3\]";/, "the inset is on the same grayish white as the statement band");
  // The red link keeps 4.5:1 on that grey (it is 4.63:1); the palette's #e8e5de would be 4.1:1.
  const lum = (hex) => {
    const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const contrast = (a, b) => (Math.max(lum(a), lum(b)) + 0.05) / (Math.min(lum(a), lum(b)) + 0.05);
  assert.ok(contrast("#ca3726", "#f3f3f3") >= 4.5, "the red link is readable on the grayish white");

  // Layout: one stack in columns 8 to 12 from 1280px; a strip across the page from 1024 to 1279px; full width on a tablet.
  assert.match(src, /lg:col-span-2 lg:col-start-1 lg:row-start-4 xl:col-span-1 xl:col-start-2 xl:row-start-3 xl:self-start/, "a strip across both columns from 1024px, the third item of the stack from 1280px, as wide as the column");
  assert.match(src, /lg:row-span-3 lg:row-start-1/, "the image spans the headline, the offer and the empty row that absorbs its extra height");
  assert.match(src, /col-span-4 max-w-\[26rem\] self-start md:col-span-3 md:col-start-1 md:max-w-none/, "the image is capped on a wide phone and fills its columns from a tablet");
});

test("section 5 from 1024px: the picture and the text are one centred group with a 56px gap and equal side margins (Mel, 2026-12-15)", () => {
  const css = read("app/assessments/_components/offer.css");
  const src = read(DF_PAGE);
  assert.match(src, /import "\.\.\/_components\/offer\.css";/);
  assert.match(src, /<section aria-labelledby="included" className="df-offer">/);
  // Below 1024px none of it applies.
  assert.match(css, /^[\s\S]*?@media \(min-width: 1024px\) \{\s*\.df-offer__grid \{/, "everything is inside the 1024px query");
  assert.doesNotMatch(css.replace(/\/\*[\s\S]*?\*\//g, "").slice(0, css.replace(/\/\*[\s\S]*?\*\//g, "").indexOf("@media")), /\S/, "nothing outside the media query");
  // The picture is at most 660px, the text at most 760px, the gap 56px and the side margin 53px; the group is centred above that.
  assert.match(css, /--img: min\(660px, calc\(50% - 28px\)\);/);
  assert.match(css, /grid-template-columns: var\(--img\) minmax\(0, 1fr\);/);
  assert.match(css, /column-gap: 56px;/);
  assert.match(css, /padding-inline: 53px;/);
  assert.match(css, /max-width: calc\(660px \+ 56px \+ 760px \+ 106px\);/);
  assert.match(css, /margin-inline: auto;/);
  // No bleed to the page edge any more: no negative margin, no container query, no square corners, no special caption.
  assert.doesNotMatch(css.replace(/\/\*[\s\S]*?\*\//g, ""), /container-type|cqw|margin-left|rounded|padding-left/);
  const sectionFive = src.slice(src.indexOf('aria-labelledby="included"'), src.indexOf('aria-labelledby="questions"'));
  assert.doesNotMatch(sectionFive, /df-offer__image|df-offer__sample|df-offer__col|rounded-l-none/);
  assert.doesNotMatch(sectionFive, /object-cover|object-\[/, "the 4:5 picture is not cropped");
});

test("the headline names the instrument and sets its registered mark as a superscript, so the name stays on one row", () => {
  const src = read(DF_PAGE);
  // Mel, 2026-12-15 (SEO: "make the headline straightforward"). At full size the mark pushed "12 Driving Forces®" about 30px past the
  // column and the name split over two rows. As a superscript it fits from 1280px, with the box 16px into the gutter so the last
  // pixel does not decide the break (the glyphs stay about 24px from the picture).
  assert.match(src, /text-balance font-medium \$\{STEP\.h1\} lg:-mr-4/);
  assert.match(src, /hero\.headline\.split\(\/\(®\)\/\)/);
  assert.match(src, /<sup key=\{i\} className="align-\[0\.36em\] text-\[0\.45em\] leading-\[0\]">/);
  assert.equal((DRIVING_FORCES.hero.headline.match(/®/g) ?? []).length, 1, "the mark is on the headline once, on first use");
  assert.doesNotMatch(DRIVING_FORCES.hero.proposition, /®/, "the line under the headline does not repeat the mark");
});

