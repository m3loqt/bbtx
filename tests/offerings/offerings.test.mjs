import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { OFFERINGS, getOffering, offeringUrl } from "../../lib/offerings/offerings.ts";
import { ENGAGEMENT_INQUIRY_OPTIONS } from "../../lib/promo/inquiry-labels.ts";
import { SLIDES } from "../../lib/promo/engagements.ts";
import { EXCLUDED_PATHS, isExcludedPath } from "../../lib/promo/popup-logic.ts";
import { IMAGE_ALT } from "../../lib/seo/image-alt.ts";
import { MENU_ENGAGEMENT_LINKS, MENU_FEATURE } from "../../lib/offerings/menu-links.ts";

const ROOT = new URL("../../", import.meta.url).pathname;
const read = (p) => readFileSync(join(ROOT, p), "utf8");
const PAGE = "app/offerings/[slug]/page.tsx";

/** Every string in an offering, flattened, for copy checks. */
function allText(o) {
  const out = [];
  (function walk(v) {
    if (typeof v === "string") out.push(v);
    else if (Array.isArray(v)) v.forEach(walk);
    else if (v && typeof v === "object") Object.values(v).forEach(walk);
  })(o);
  return out.join("\n");
}

test("four offerings, at the briefed addresses and in the briefed order", () => {
  assert.deepEqual(
    OFFERINGS.map((o) => o.slug),
    ["digital-twin-assessment", "personal-assessment-coaching", "ai-workflow-design-coaching", "staying-relevant"],
  );
  assert.deepEqual(
    OFFERINGS.map((o) => o.name),
    ["Digital Twin Assessment", "Personal Assessment & Coaching", "AI Workflow Design & Coaching", "Staying Relevant in an AI-Driven World"],
  );
  assert.equal(getOffering("nope"), undefined);
  assert.equal(offeringUrl("staying-relevant"), "https://www.bbtx.ai/offerings/staying-relevant");
});

test("prices are the ones in the copy", () => {
  const [dt, personal, ai, relevant] = OFFERINGS;
  assert.equal(dt.fee.amount, "$599");
  assert.equal(personal.fee.amount, "$599");
  assert.equal(ai.fee.amount, "$799");
  assert.deepEqual(relevant.workshop.fee, { label: "Workshop Fee", amount: "$99", note: "per person" });
  assert.deepEqual(relevant.private.fee, { label: "Private Engagement", amount: "$599" });
  assert.equal(relevant.layout, "workshop");
});

test("the supplied copy is used, typos are fixed, and internal editorial notes are not published", () => {
  const everything = OFFERINGS.map(allText).join("\n");
  // Typos in the supplied copy.
  assert.ok(!/at wk or/.test(everything) && !/ratherxplore/.test(everything), "typos must be corrected");
  assert.ok(everything.includes("The purpose isn’t to predict exactly what the future will look like"));
  // Notes written about the copy, not for visitors.
  for (const note of ["I particularly like", "I deliberately", "I’d keep", "I’d present", "I’d verify", "My recommendation", "editorial decisions", "verify with Grant", "should feel personal", "without sounding like therapy"]) {
    assert.ok(!everything.includes(note), `must not publish the note "${note}"`);
  }
  assert.ok(!everything.includes("→") && !everything.includes("->"), "arrows are drawn, not typed");
});

test("the staying-relevant page offers the workshop first, then the private analysis, with a CTA each", () => {
  const r = OFFERINGS[3];
  assert.equal(r.workshop.cta.label, "Ask About the Next Workshop");
  assert.equal(r.private.cta.label, "Ask About a Personal Relevance Analysis");
  assert.notEqual(r.workshop.cta.inquiry, r.private.cta.inquiry);
  assert.equal(r.private.kicker, "Want a Deeper Look at Your Own Role?");
  assert.equal(r.eyebrow, "BBTx CONSULTING / WORKSHOP & PERSONAL ADVISORY");
  // Registration is not operational: nothing promises a seat, a registration or a sold-out state. (The sentences that say an
  // inquiry does NOT reserve or register anything are allowed.)
  const copyWithoutDenials = allText(r).replace("Sending an inquiry does not reserve a place.", "").replace("Asking about the workshop does not register you for it or hold a place.", "");
  assert.ok(!/register|registration|reserve|seats?\b|sold out|limited/i.test(copyWithoutDenials));
});

test("every button opens the contact form with a real inquiry type, and the form lists it", () => {
  const form = read("app/components/ContactModal.tsx");
  assert.match(form, /\.\.\.ENGAGEMENT_INQUIRY_OPTIONS/);
  const ctas = OFFERINGS.flatMap((o) => (o.layout === "standard" ? [o.cta] : [o.workshop.cta, o.private.cta]));
  assert.equal(ctas.length, 5);
  for (const c of ctas) assert.ok(ENGAGEMENT_INQUIRY_OPTIONS.includes(c.inquiry), `${c.label}: ${c.inquiry}`);
  assert.equal(new Set(ctas.map((c) => c.inquiry)).size, 5);
  assert.match(read("app/offerings/[slug]/OfferingCta.tsx"), /new CustomEvent\("openContact", \{ detail: \{ inquiry \} \}\)/);
});

test("each page has a compressed full-bleed hero, a share image, and alt text in the site's list", () => {
  for (const o of OFFERINGS) {
    const hero = join(ROOT, "public", o.hero.image);
    const og = join(ROOT, "public", o.hero.og);
    assert.ok(existsSync(hero), o.hero.image);
    assert.ok(existsSync(og), o.hero.og);
    const heroKb = statSync(hero).size / 1024;
    const ogKb = statSync(og).size / 1024;
    assert.ok(heroKb < 200, `${o.hero.image} is ${heroKb.toFixed(0)} KB; the PNG it came from was about 2,000 KB`);
    assert.ok(ogKb < 150, `${o.hero.og} is ${ogKb.toFixed(0)} KB`);
    assert.ok(o.hero.image in IMAGE_ALT, `${o.hero.image} needs alt text in lib/seo/image-alt.ts`);
  }
});

test("search and sharing text: unique, sized for results, and the canonical points at the page", () => {
  const descriptions = new Set();
  for (const o of OFFERINGS) {
    assert.ok(o.metaDescription.length >= 70 && o.metaDescription.length <= 155, `${o.slug}: description is ${o.metaDescription.length} characters`);
    assert.ok(!descriptions.has(o.metaDescription), "descriptions must be unique");
    descriptions.add(o.metaDescription);
    assert.ok((o.name + " | BBTx").length <= 60, `${o.slug}: title too long`);
  }
  const page = read(PAGE);
  assert.match(page, /alternates: \{ canonical: url \}/);
  assert.match(page, /summary_large_image/);
  assert.match(page, /dynamicParams = false/, "anything else under /offerings is a 404");
  assert.match(page, /generateStaticParams/);
  assert.match(page, /notFound\(\)/);
});

test("the page uses the existing nav and footer, one h1, and a hero the nav can sit over", () => {
  const page = read(PAGE);
  assert.match(page, /import \{ Nav \} from "@\/app\/components\/Nav"/);
  assert.match(page, /import \{ Footer \} from "@\/app\/components\/Footer"/);
  assert.match(page, /<Nav \/>/);
  assert.match(page, /<Footer \/>/);
  assert.match(page, /<section[^>]*\bid="hero"/);
  assert.equal((page.match(/<h1\b/g) ?? []).length, 1);
  assert.doesNotMatch(page, /<h4\b/);
  assert.match(page, /priority/, "the hero image is loaded first");
});

test("the headline block sits on the hero, in white, on the same 720 px column as the text below", () => {
  const page = read(PAGE);
  const heroStart = page.search(/<section[^>]*\bid="hero"/);
  const heroEnd = page.indexOf("</section>", heroStart);
  assert.ok(heroStart > 0 && heroEnd > heroStart);
  // The hero is 20% shorter than the first version (64svh / 68svh), at every size.
  assert.match(page, /h-\[54\.4svh\] max-h-\[576px\] min-h-\[432px\]/);
  assert.match(page, /md:h-\[51\.2svh\] md:min-h-\[384px\] md:max-h-\[560px\]/);
  const hero = page.slice(heroStart, heroEnd);
  assert.match(hero, /<Header /, "the name, eyebrow and tagline are inside the hero");
  assert.match(hero, /mx-auto w-full max-w-\[720px\] px-6/, "same column width and gutter as the article");
  assert.match(page.slice(page.indexOf("<article")), /max-w-\[720px\] px-6/);
  assert.doesNotMatch(page.slice(heroEnd), /<Header /, "the header is not repeated below");
  // White type, and a gradient behind it so it stays readable on every image.
  const header = page.slice(page.indexOf("function Header"), page.indexOf("function NoBreakHyphens"));
  assert.match(header, /text-white/);
  assert.doesNotMatch(header, /text-\[#(111111|555555|666666)\]/, "no dark type on the dark hero");
  assert.match(hero, /linear-gradient\(to top, rgba\(0,0,0,\.9/);
});

test("brand: the pages use #C8102E and not the site's brick red, and every colour is red or neutral", () => {
  for (const f of [PAGE, "app/offerings/[slug]/OfferingCta.tsx"]) {
    const src = read(f);
    assert.doesNotMatch(src, /ca3726/i);
    for (const m of src.matchAll(/#[0-9a-fA-F]{6}\b/g)) {
      const c = m[0].toLowerCase();
      const [r, g, b] = [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
      const gray = Math.abs(r - g) < 3 && Math.abs(g - b) < 3;
      assert.ok(gray || c === "#c8102e" || c === "#a60d26", `${f}: ${c} is neither a neutral nor the brand red`);
    }
  }
});

test("the sitemap lists the four pages", () => {
  const sitemap = read("app/sitemap.ts");
  for (const o of OFFERINGS) assert.ok(sitemap.includes("${BASE_URL}/offerings/" + o.slug + "`"), o.slug);
});

test("the engagements popup links to these pages and stays off them", () => {
  // The carousel opens on Staying Relevant, so its order differs from the page list; each slide still maps to one page.
  const bySlug = (slug) => OFFERINGS.find((o) => o.slug === slug);
  const linked = SLIDES.map((s) => (s.destination.kind === "link" ? s.destination.href.replace("/offerings/", "") : ""));
  assert.deepEqual([...linked].sort(), OFFERINGS.map((o) => o.slug).sort());
  for (const slug of linked) assert.ok(bySlug(slug), slug);
  assert.ok(EXCLUDED_PATHS.includes("/offerings"));
  for (const o of OFFERINGS) assert.equal(isExcludedPath(`/offerings/${o.slug}`), true);
});

// --- FAQs -------------------------------------------------------------------------------------------
test("each offering has its FAQs (Digital Twin and Personal have eight; AI Workflow and Staying Relevant their five existing ones plus one), with no notes about the copy in them", () => {
  for (const o of OFFERINGS) {
    const expected = { "digital-twin-assessment": 8, "personal-assessment-coaching": 8, "ai-workflow-design-coaching": 6, "staying-relevant": 6 }[o.slug] ?? 5;
    assert.equal(o.faqs.length, expected, o.slug);
    assert.equal(new Set(o.faqs.map((f) => f.question)).size, expected, `${o.slug}: duplicate question`);
    for (const f of o.faqs) {
      assert.match(f.question, /\?$/, `${o.slug}: "${f.question}" should be a question`);
      assert.ok(f.answer.length >= 120 && f.answer.length <= 520, `${o.slug}: answer length ${f.answer.length}`);
      assert.ok(!f.question.includes("'") && !f.answer.includes("'"), "typographic apostrophes only");
    }
  }
  const all = OFFERINGS.flatMap((o) => o.faqs.map((f) => f.question + "\n" + f.answer)).join("\n");
  for (const note of ["I’d add", "I’ve kept", "conversational", "Grant still needs", "keyword", "AI assistant"]) {
    assert.ok(!all.includes(note), `must not publish the note "${note}"`);
  }
  assert.deepEqual(
    OFFERINGS.map((o) => o.faqs[0].question),
    [
      "What is an Organizational Digital Twin?",
      "Who is Personal Assessment & Coaching for?",
      "How can AI help improve the way I work?",
      "Who is the Staying Relevant workshop designed for?",
    ],
  );
});

test("a price named in an FAQ is one of the prices on that page", () => {
  for (const o of OFFERINGS) {
    const pagePrices = new Set(o.layout === "standard" ? [o.fee.amount] : [o.workshop.fee.amount, o.private.fee.amount]);
    const faqPrices = new Set(o.faqs.flatMap((f) => f.answer.match(/\$\d+/g) ?? []).concat(o.faqs.flatMap((f) => f.question.match(/\$\d+/g) ?? [])));
    for (const price of faqPrices) assert.ok(pagePrices.has(price), `${o.slug}: FAQ says ${price}, the page says ${[...pagePrices].join(" / ")}`);
  }
  // The scope the FAQs describe matches the page: two sessions, and the lengths on the copy.
  const [dt, personal, ai, relevant] = OFFERINGS;
  assert.match(dt.faqs.find((f) => /What do we receive/.test(f.question)).answer, /two private, 60-minute sessions/);
  assert.match(personal.faqs.find((f) => /coaching sessions/.test(f.question)).answer, /two private sessions/);
  assert.match(ai.faqs[4].answer, /two private, 60-minute working sessions/);
  assert.match(relevant.faqs[4].answer, /two private, 90-minute sessions/);
});

test("the homepage FAQ component is reused and is the last section of the page body (only the optional closing call-to-action may follow it), with matching structured data", () => {
  const page = read(PAGE);
  assert.match(page, /import \{ FAQ \} from "@\/app\/sections\/FAQ"/);
  assert.match(page, /<FAQ items=\{offering\.faqs\}/);
  const article = page.indexOf("</article>");
  const priv = page.indexOf("<PrivateSection");
  const faq = page.indexOf("<FAQ ");
  const mainEnd = page.indexOf("</main>");
  const footer = page.indexOf("<Footer />");
  assert.ok(article > 0 && faq > article, "the FAQ follows the body of the page");
  assert.ok(priv > 0 && faq > priv, "the FAQ follows the private option on the workshop page");
  // Nothing sits between the FAQ and the footer except the optional closing call-to-action (no page uses it now),
  // which closes <main>; <Footer /> comes right after.
  assert.match(
    page.slice(faq, footer + "<Footer />".length),
    /^<FAQ [^>]*\/>\s*(\{offering\.layout === "standard" && offering\.closing && <CTA [^>]*\/>\}\s*)?<\/main>\s*<Footer \/>$/,
    "only the optional closing CTA sits between the FAQ and the footer",
  );
  assert.ok(faq < mainEnd && mainEnd < footer);
  // The prices and buttons stay with their text, above the FAQ.
  assert.doesNotMatch(page, /FinalCta/);
  // (The body components are defined below the page in the file; the browser checks confirm the rendered order.)
  const standardBody = page.slice(page.indexOf("function StandardBody"), page.indexOf("function WorkshopBody"));
  const privateSection = page.slice(page.indexOf("function PrivateSection"), page.indexOf("function faqJsonLd"));
  assert.match(standardBody, /<PriceBar fee=\{offering\.fee\}/, "the standard price and button end the body, above the FAQ");
  assert.match(privateSection, /<PriceBar fee=\{p\.fee\}>/, "the private price and button end the private option, above the FAQ");
  // Structured data is built from the same array that is shown, so the two cannot disagree.
  assert.match(page, /faqJsonLd\(offering\.faqs\)/);
  assert.match(page, /"@type": "FAQPage"/);
  // The shared component's defaults are unchanged, so the homepage, courses and coaching look as they did.
  const faqSrc = read("app/sections/FAQ.tsx");
  assert.match(faqSrc, /accent = "#ca3726"/);
  assert.match(faqSrc, /compact = false/);
});

test("the Services menu features the Staying Relevant workshop, using that page's own name, image and wording", () => {
  const o = getOffering("staying-relevant");
  assert.equal(MENU_FEATURE.title, o.name);
  assert.equal(MENU_FEATURE.href, new URL(offeringUrl(o.slug)).pathname);
  assert.equal(MENU_FEATURE.image, o.hero.image, "the card shows the page's own text-free hero");
  assert.ok(IMAGE_ALT[MENU_FEATURE.image], "the image has alt text in the site's list");
  // The excerpt is a part of the page's description, and names no price (prices live on the page).
  assert.ok(o.metaDescription.includes("A 90-minute workshop"), "page still describes a 90-minute workshop");
  assert.ok(o.metaDescription.includes("for experienced professionals weighing how AI affects their work"));
  assert.ok(!/\$\d/.test(MENU_FEATURE.excerpt), "no price in the menu card");
  assert.ok(existsSync(join(ROOT, "public", MENU_FEATURE.image)));
});

test("the Services menu links all four engagements, in order, each to its real page", () => {
  assert.equal(MENU_ENGAGEMENT_LINKS.length, OFFERINGS.length);
  OFFERINGS.forEach((o, i) => {
    const link = MENU_ENGAGEMENT_LINKS[i];
    assert.equal(link.href, `/offerings/${o.slug}`);
    assert.ok(o.name.startsWith(link.label), `${link.label} is how "${o.name}" is named`);
  });
});

test("the nav takes the menu's engagement text from the small module, not from the offering pages' copy", () => {
  const nav = read("app/components/Nav.tsx");
  assert.match(nav, /@\/lib\/offerings\/menu-links/);
  assert.doesNotMatch(nav, /lib\/offerings\/offerings/, "the nav loads on every page and must not pull in the page copy");
});

// --- Digital Twin Assessment: the existing copy, reorganised ----------------------------------------
const DT = () => getOffering("digital-twin-assessment");

test("Digital Twin: price, scope and the request button sit in a strip right under the hero, with the agreed note", () => {
  const dt = DT();
  assert.equal(dt.layout, "standard");
  assert.equal(dt.offerSummary, "Two private, 60-minute working sessions and a written summary of findings.");
  assert.equal(dt.cta.label, "Request the Assessment");
  assert.equal(dt.cta.note, "Tell us what you’d like to explore. We’ll get back to you to discuss the next steps.");
  assert.equal(dt.cta.inquiry, "Digital Twin Assessment", "never Organizational Assessment & Analysis or General Inquiry");
  const page = read(PAGE);
  const strip = page.indexOf("<OfferStrip");
  const article = page.indexOf("<article");
  const hero = page.indexOf('id="hero"');
  assert.ok(hero > 0 && strip > hero && strip < article, "the strip is after the hero and before the article");
  assert.match(page, /placement="top"/, "the strip's button reports where it was pressed");
  assert.match(read("app/offerings/[slug]/OfferingCta.tsx"), /placement/);
  // Staying Relevant has its own two-option strip instead, and none of the one-option fields.
  for (const o of OFFERINGS.filter((x) => x.slug === "staying-relevant")) {
    for (const k of ["offerSummary", "steps", "fit", "related", "includedNote", "closing"]) assert.ok(!(k in o), `${o.slug} must not have ${k}`);
  }
});

test("Digital Twin: who it helps, what is included, a three-step process, the price, then a softer next step", () => {
  const dt = DT();
  assert.equal(dt.fit.heading, "Is This the Right Starting Point?");
  assert.equal(dt.fit.items.length, 3);
  assert.ok(!("includedHeading" in dt), "the section uses the page's own \"What's Included\" heading, like the other pages");
  assert.equal(dt.included.length, 5);
  assert.match(dt.included.join("\n"), /Two private, 60-minute working sessions/);
  assert.match(dt.included.join("\n"), /written summary of our findings/);
  assert.equal(dt.steps.length, 3);
  assert.ok(!("how" in dt), "the steps replace the paragraphs; no unused copy is left behind");
  // Step 02 keeps its heading and has the approved description; the other two steps are unchanged.
  assert.deepEqual(dt.steps.map((x) => x.title), ["Start with your question", "Review the information", "Talk through what it suggests"]);
  assert.equal(
    dt.steps[1].text,
    "We review the information you share through our Digital Twin framework, looking for important patterns and connections. We focus on the areas most relevant to your question.",
  );
  assert.equal(dt.steps[0].text, "We begin with a conversation about your organization and what you’d most like to understand.");
  assert.equal(dt.steps[2].text, "We discuss what the patterns suggest and where to focus next, and you receive the written summary.");
  assert.doesNotMatch(read(PAGE), /function Approach|id="approach/, "no standalone approach section");
  const page = read(PAGE);
  const body = page.slice(page.indexOf("function StandardBody"), page.indexOf("function WorkshopBody"));
  const order = ["offering.fit", "What&apos;s Included", "How It Works", "<PriceBar", "offering.related"].map((x) => body.indexOf(x));
  assert.ok(order.every((i) => i > 0) && order.every((v, i) => i === 0 || v > order[i - 1]), `order: ${order}`);
  // The softer next step goes to a real page of this site.
  assert.equal(dt.related.href, "/digital-twin-snapshot");
  assert.ok(existsSync(join(ROOT, "app/digital-twin-snapshot/page.tsx")));
  // Spacing, not ruled lines, separates the process steps and the Snapshot sentence.
  const steps = page.slice(page.indexOf("function Steps"), page.indexOf("function AboutGrant"));
  assert.doesNotMatch(steps, /border-(t|b)\b|border-black/);
  assert.doesNotMatch(body, /<aside className="[^"]*border/);
});

test("Digital Twin: the opening is the first two existing paragraphs, and the key-customer option is said once in the body", () => {
  const dt = DT();
  assert.equal(dt.intro.length, 2);
  assert.match(dt.intro[0], /the cause isn’t always where the problem shows up/);
  assert.match(dt.intro[1], /Using our Digital Twin approach, we’ll examine how the important parts of your organization fit together/);
  assert.ok(!/key customer/i.test(dt.intro.join(" ")), "the key-customer option is a situation below and an FAQ, not a third opening paragraph");
  assert.equal(dt.fit.items.filter((i) => /key customer/i.test(i)).length, 1);
});

test("Digital Twin: new wording promises nothing that is not established, and does not call the Snapshot free yet", () => {
  const dt = DT();
  const fresh = [
    dt.offerSummary, dt.cta.note, dt.related.text, dt.related.label, dt.fit.heading, ...dt.fit.items,
    dt.includedHeading, ...dt.included, dt.includedNote, ...dt.steps.flatMap((s) => [s.title, s.text]),
    ...dt.faqs.slice(5).flatMap((f) => [f.question, f.answer]),
  ].join("\n");
  // No response time, turnaround, guarantee, refund, location, certification, testimonial or case study: none is established.
  assert.doesNotMatch(fresh, /within \d|business days?|turnaround|\bweeks?\b|\bhours?\b|guarantee|refund|money-back|zoom|in person|virtual\b|\bNDA\b|certified|SOC ?2|ISO ?27001|HIPAA|GDPR|encrypt|testimonial|case stud|\d+\+? (years|organizations)/i);
  assert.ok(!/Grant|Dr\./.test(fresh), "no claim about who leads the sessions");
  assert.ok(!fresh.includes("'") && !fresh.includes("→") && !fresh.includes("->"));
  // Payment wording was retired from the button note.
  assert.doesNotMatch(dt.cta.note, /payment|commitment/i);
  // It repeats the page's own price, and nothing else.
  for (const price of fresh.match(/\$\d+/g) ?? []) assert.equal(price, dt.fee.amount);
  // "free" waits. Checked 2026-12-01: production still shows the Snapshot in event mode ("a complimentary resource for
  // participants in today's event", a 30-analysis cap, one run per browser). Turn NEXT_PUBLIC_EVENT_MODE off and
  // redeploy, re-check the live page, and only then may this page say "free".
  assert.doesNotMatch(allText(dt), /\bfree\b/i);
});

// --- Digital Twin: About Grant; no closing red band any more ---------------------------------------
test("Digital Twin: the About Grant card is one sentence the site already publishes, with a link to his full profile, and claims nothing new", () => {
  const [dt, ...others] = OFFERINGS;
  assert.equal(dt.aboutGrant, true);
  for (const o of others) assert.ok(!("closing" in o), `${o.slug} shows no red band`);
  const page = read(PAGE);
  const card = page.slice(page.indexOf("function AboutGrant"), page.indexOf("function StandardBody"));
  // The photo, its alt text and the role come from the sources the profile page uses.
  assert.match(card, /TEAM\.grant/);
  assert.match(card, /altFor\("\/grantt\.jpg"\)/);
  assert.ok("/grantt.jpg" in IMAGE_ALT && existsSync(join(ROOT, "public/grantt.jpg")));
  assert.match(card, /grant\.role/);
  // One sentence, and it is word for word the one the homepage testimonials panel already publishes.
  assert.match(card, /grant\.summary/);
  assert.doesNotMatch(card, /grant\.bio/, "the full bio is not repeated here");
  const summary = read("app/team/team-data.ts").match(/summary: "([^"]+)"/)?.[1];
  assert.ok(summary && summary.length < 140, "short");
  assert.ok(read("app/sections/Testimonials.tsx").includes(summary), "same wording as the live homepage sentence");
  // A link on to the full profile, which is a real page.
  assert.match(card, /href=\{`\/team\/\$\{grant\.slug\}`\}/);
  assert.match(card, /View Grant&apos;s full profile/);
  assert.ok(existsSync(join(ROOT, "app/team/grant/page.tsx")));
  // No sentence of its own: it does not say Grant leads these sessions (not confirmed), and no years or client counts.
  assert.doesNotMatch(card, /leads? (these|your|the) sessions|your advisor|\d+\+? (years|organizations)/i);
  // It sits before the price, with no ruled lines (a soft panel instead).
  const body = page.slice(page.indexOf("function StandardBody"), page.indexOf("function WorkshopBody"));
  assert.ok(body.indexOf("<AboutGrant") > body.indexOf("How It Works") && body.indexOf("<AboutGrant") < body.indexOf("<PriceBar"));
  assert.doesNotMatch(card, /border-(t|b)\b|border-black/);
});

test("no offering page shows the sitewide red CTA band (removed from Digital Twin at Mel's request); each ends with its own price row, button and note", () => {
  for (const o of OFFERINGS) assert.ok(!("closing" in o), `${o.slug} must not show the red CTA band`);
  const dt = OFFERINGS[0];
  assert.equal(dt.cta.label, "Request the Assessment");
  assert.equal(dt.cta.note, "Tell us what you’d like to explore. We’ll get back to you to discuss the next steps.");
  const page = read(PAGE);
  assert.doesNotMatch(page, /<CTA [^>]*(headline|body)=/, "the page never rewrites the shared section's wording");
  // The shared section itself is for the homepage and is untouched: its wording and behaviour are what the homepage has always shown.
  const cta = read("app/sections/CTA.tsx");
  assert.match(cta, /Ready to thrive in a <span className="italic">complex world<\/span>/);
  assert.match(cta, /Talk to us about your goals\. We&apos;ll help you assess readiness, choose the right path, and deliver measurable results\./);
  assert.match(cta, /Schedule a Consultation/);
  assert.match(cta, /Send us a Message/);
  assert.match(cta, /new Event\("openContact"\)/, "no inquiry type: the same plain event as before");
  assert.match(cta, /https:\/\/www\.calendly\.com\/granttate/);
});

// --- Personal Assessment & Coaching: INTERNAL PREVIEW. The package is a working proposal, pending Grant. ---------
const PA = () => getOffering("personal-assessment-coaching");

test("Personal: the strip, the closing row and both buttons use the agreed words and open the Personal inquiry", () => {
  const pa = PA();
  assert.equal(pa.layout, "standard");
  assert.equal(pa.fee.amount, "$599");
  assert.equal(pa.offerSummary, "Two private coaching sessions, professional assessments, and a written development summary.");
  assert.equal(pa.closingSummary, "Professional assessments, private coaching, and a written development summary.");
  assert.equal(pa.cta.label, "Request Assessment & Coaching");
  assert.equal(pa.cta.note, "Tell us what you’d like to explore. We’ll get back to you to discuss the next steps.");
  assert.equal(pa.cta.inquiry, "Personal Assessment & Coaching", "never Digital Twin Assessment or another service");
  // The same strip and closing pattern as Digital Twin; no checkout, no payment flow.
  const page = read(PAGE);
  assert.match(page, /<PriceBar fee=\{offering\.fee\} summary=\{offering\.closingSummary\}>/);
  assert.doesNotMatch(page + read("app/offerings/[slug]/OfferingCta.tsx"), /stripe|checkout|paypal|payment-link/i);
});

test("Personal: the sections follow the brief, in order, on the same page template as Digital Twin", () => {
  const pa = PA();
  assert.equal(pa.intro.length, 2);
  assert.match(pa.intro[0], /^Most of us have a reasonable idea of what we’re good at\./);
  assert.equal(pa.fit.heading, "Is This Right for You?");
  assert.equal(pa.fit.items.length, 4);
  assert.ok(pa.fit.items.every((i) => i.title && i.text), "each situation is a short title with one sentence");
  assert.equal(pa.included.length, 4);
  assert.deepEqual(pa.included.map((i) => i.title), [
    "DISC and 12 Driving Forces assessments", "A guided workbook and preparation process", "Two private coaching sessions", "An individual development summary",
  ]);
  assert.match(pa.includedNote, /^Our goal isn’t to tell you who you are based on a set of scores\./);
  assert.equal(pa.steps.length, 4);
  assert.deepEqual(pa.steps.map((s) => s.title), ["Begin with your goals", "Complete your guided preparation", "Review the findings together", "Turn insight into action"]);
  assert.ok(!("how" in pa), "the steps replace the paragraphs");
  assert.equal(pa.aboutGrant, true);
  assert.ok(!("closing" in pa), "no red CTA band on this page");
  assert.ok(!("related" in pa), "no upsell to 1:1 coaching until Grant clarifies how the two relate");
  assert.deepEqual(pa.faqs.map((f) => f.question), [
    "Who is Personal Assessment & Coaching for?", "How is this different from taking a personality test?", "Which assessments are included?",
    "What role does the BBTx AI Guide play?", "What happens during the coaching sessions?", "What will I receive from the engagement?",
    "Who sees my assessment results?", "What happens after I request the engagement?",
  ]);
  // hero, tagline and metadata are untouched
  assert.equal(pa.tagline, "A clearer sense of your strengths, focus, and next steps.");
  assert.match(pa.metaDescription, /^Selected personal assessments, two private coaching sessions and written recommendations/);
  assert.equal(pa.hero.image, "/offerings/personal-assessment-coaching.webp");
});

test("Personal: the AI Guide is only ever described as intended, and nothing unapproved is stated as fact or promised", () => {
  const pa = PA();
  const copy = allText(pa);
  // The Guide: always "intended", "meant" or "once available"; never available, automatic, validated or integrated.
  assert.match(pa.steps[1].text, /once available/);
  assert.match(pa.steps[1].text, /is intended to help organize/);
  const guideFaq = pa.faqs.find((f) => /AI Guide/.test(f.question)).answer;
  assert.match(guideFaq, /is intended to support/);
  assert.match(guideFaq, /is meant to help organize/);
  assert.match(guideFaq, /does not replace the professional assessments/);
  assert.doesNotMatch(copy, /already available|now available|is available|is live|launched|automatically|integrat|API\b/i);
  // Not an independent psychometric product: no validated, licensed, official, clinical or diagnostic claims.
  assert.doesNotMatch(copy, /validated|licensed|certified|official (report|score)|psychometric|clinical|diagnos|personality-testing/i);
  // Unapproved specifics stay out: no session length, no fee-inclusion, no turnaround, no privacy or data guarantees.
  assert.doesNotMatch(copy, /60[- ]minute|within \d|business days?|turnaround|\bweeks?\b|\bhours?\b|fees? (are|is) included|encrypt|retention|retain|delet|GDPR|HIPAA|SOC ?2|confidentiality|guarantee/i);
  // The brief's wording rules: no motivational or AI-hype phrases.
  assert.doesNotMatch(copy, /unlock|full potential|transform|discover the leader|revolution|harness|data-driven|game-chang/i);
  // No approval notes or editor flags on the client-facing page.
  assert.doesNotMatch(copy, /internal note|requires grant|approval|\[NEED|TODO|placeholder/i);
  // Typographic apostrophes, one price.
  assert.ok(!copy.includes("'"));
  for (const price of copy.match(/\$\d+/g) ?? []) assert.equal(price, "$599");
});

test("Personal: the two assessments are named in the copy for search without being repeated for density", () => {
  const copy = allText(PA());
  const count = (re) => (copy.match(re) ?? []).length;
  assert.ok(count(/\bDISC\b/g) >= 1 && count(/\bDISC\b/g) <= 4, `DISC appears ${count(/\bDISC\b/g)} times`);
  assert.ok(count(/12 Driving Forces/g) >= 1 && count(/12 Driving Forces/g) <= 4, `12 Driving Forces appears ${count(/12 Driving Forces/g)} times`);
});

// --- AI Workflow Design & Coaching: not yet live, NOT approved by Grant. The existing copy, reorganised. ------------
const AW = () => getOffering("ai-workflow-design-coaching");

test("AI Workflow: the strip, the closing row and both buttons use the agreed words and open the AI Workflow inquiry", () => {
  const aw = AW();
  assert.equal(aw.layout, "standard");
  assert.equal(aw.fee.amount, "$799");
  assert.equal(aw.offerSummary, "Two private, 60-minute working sessions and a written action plan.");
  assert.equal(aw.closingSummary, "One workflow, two working sessions, and a written action plan.");
  assert.equal(aw.cta.label, "Request Workflow Design", "not the generic 'Get Started'");
  assert.equal(aw.cta.note, "Tell us what you’d like to explore. We’ll get back to you to discuss the next steps.");
  assert.equal(aw.cta.inquiry, "AI Workflow Design & Coaching", "never another service or General Inquiry");
  const text = allText(aw);
  for (const line of [aw.offerSummary, aw.closingSummary, aw.cta.note, aw.includedNote]) assert.ok(text.includes(line), "the page text covers every shown line");
});

test("AI Workflow: the sections follow the plan; no fit list, no red band, no upsell, and the structure is unchanged", () => {
  const aw = AW();
  // Opening: three short paragraphs, from the editorial direction (one process, start to finish, judgment stays involved).
  assert.equal(aw.intro.length, 3, "no more paragraphs than the direction");
  assert.match(aw.intro[0], /^Maybe you’ve already tried using AI to prepare reports, organize information, or develop ideas\. Some of it helps, but you’re still figuring out how to fit it into the way you actually work\.$/);
  assert.match(aw.intro[1], /^We’ll focus on one process you already rely on and look at it from start to finish\./);
  assert.match(aw.intro[1], /where your own experience and judgment need to stay involved\.$/);
  assert.equal(aw.intro[2], "The goal is a practical way of working that you can test and improve.");
  // What's Included: the four established parts, each with one sentence on what it contributes.
  assert.deepEqual(aw.included.map((i) => i.title), [
    "Two private, 60-minute working sessions",
    "A review of one existing workflow",
    "An AI-assisted approach designed around your work",
    "A practical written action plan",
  ]);
  assert.ok(aw.included.every((i) => i.text.startsWith("We ") && i.text.endsWith(".")), "each line is one 'We ...' sentence");
  assert.match(aw.included[1].text, /which steps depend on your judgment or expertise/);
  assert.match(aw.included[2].text, /where introducing AI may not be worthwhile/);
  assert.match(aw.included[3].text, /how to evaluate whether the change helps/);
  assert.equal(aw.includedNote, "This is a workflow design and coaching engagement, not a custom software development project.");
  assert.match(aw.faqs[4].answer, /not a general AI course or a custom software development project\.$/, "and the price FAQ says it too");
  // Steps: the same four numerals, in the agreed logic.
  assert.ok(!("how" in aw));
  assert.deepEqual(aw.steps.map((s) => s.title), ["Understand the work", "Decide where AI belongs", "Design a practical approach", "Leave with a plan to test"]);
  assert.match(aw.steps[0].text, /^We’ll start with the workflow you actually use, the outcome you need from it, and what currently makes it difficult\.$/);
  assert.match(aw.steps[3].text, /^We’ll bring the recommendations together in a written plan you can use to try the approach, see whether it helps, and refine it\.$/);
  // The checking line is in step 2 and still in its FAQ.
  const checking = /AI-generated work needs to be checked rather than accepted at face value/;
  assert.match(aw.steps[1].text, checking);
  assert.match(aw.faqs[3].answer, checking);
  // The distinction from AI training sits in the FAQs on experience, workflows and what the price includes, not in a new section.
  assert.match(aw.faqs[1].answer, /This isn’t a course in AI tools\. We work on one workflow, using the tools that suit it\./);
  assert.match(aw.faqs[2].answer, /We don’t hand over a collection of prompts or take on an organization-wide AI program\./);
  // No new sections beyond the approved structure.
  assert.equal(aw.aboutGrant, true);
  for (const k of ["fit", "closing", "related"]) assert.ok(!(k in aw), `AI Workflow must not have ${k}`);
  // Hero, tagline, price, button and metadata are untouched.
  assert.equal(aw.tagline, "Put AI to work without losing your judgment.");
  assert.equal(aw.metaDescription, "AI workflow design and coaching for professionals. Examine one existing process, decide where AI helps, and leave with a plan to test. Two sessions, $799.");
  assert.equal(aw.hero.image, "/offerings/ai-workflow-design-coaching.webp");
  assert.equal(aw.fee.amount, "$799");
  assert.equal(aw.cta.label, "Request Workflow Design");
  assert.equal(aw.offerSummary, "Two private, 60-minute working sessions and a written action plan.");
  assert.equal(aw.closingSummary, "One workflow, two working sessions, and a written action plan.");
  assert.deepEqual(aw.faqs.map((f) => f.question), [
    "How can AI help improve the way I work?", "Do I need experience using AI tools?", "What kinds of workflows can we work on?",
    "Will AI replace the way I currently work?", "What is included in the $799 engagement?", "What happens after I request the engagement?",
  ]);
});

test("AI Workflow: nothing unconfirmed is added (no client-information promise, no timing, no guarantee, no proof), and one price throughout", () => {
  const aw = AW();
  const copy = allText({ ...aw, hero: undefined }); // the hero's image path and position are not page copy
  for (const price of copy.match(/\$\d+/g) ?? []) assert.equal(price, "$799");
  // Held until Grant says what BBTx actually does with client information.
  assert.ok(!aw.faqs.some((f) => /confidential|privacy|client information|sensitive/i.test(f.question)), "no confidentiality FAQ until Grant confirms");
  assert.doesNotMatch(copy, /confidential|encrypt|GDPR|HIPAA|SOC ?2|\bNDA\b|data (protection|privacy)|privacy/i);
  // No timing, turnaround, guarantee, outcome or social-proof claims.
  assert.doesNotMatch(copy, /within \d|business days?|turnaround|\bweeks?\b|\bhours?\b|guarantee|money-back|refund|testimonial|case stud|clients? (say|have saved)|saved? \d|\d+%|results? in \d/i);
  // No urgency, no hype, no editor notes, typographic apostrophes, no em dashes.
  assert.doesNotMatch(copy, /limited (time|spots)|only \d+ (spots|places)|act now|unlock|transform|revolution|game-chang|10x|supercharge/i);
  assert.doesNotMatch(copy, /internal note|requires grant|approval|\[NEED|TODO|placeholder/i);
  assert.ok(!copy.includes("'") && !copy.includes("—"));
  // The engagement is still presented as design and coaching, never as built software or an AI product.
  assert.doesNotMatch(copy, /we(’ll| will) build|custom (app|software) (for you|we build)|our platform|our AI (tool|product)/i);
});

test("AI Workflow: it is one real workflow, never AI training, and never promises what is not established", () => {
  const aw = AW();
  const copy = allText({ ...aw, hero: undefined });
  // Not built, deployed or measured: no working software, automation, configured tools, pilot or performance claims.
  assert.doesNotMatch(copy, /working (software|pilot|prototype)|fully configured|deploy|automat|implementation is (delivered|included)|we(’ll| will) (build|implement|configure|install)/i);
  assert.doesNotMatch(copy, /measurable|productivity|10x|tenfold|ten-fold|\d+ ?x\b|faster|save[sd]? (you )?\d/i);
  // The future BBTx AI Guide, the working methodology and the principles are not on the page.
  assert.doesNotMatch(copy, /AI Guide|methodology|judgment principles|workbook|preliminary/i);
  // No hype, and no "mastering" or "unlocking" AI.
  assert.doesNotMatch(copy, /unlock|potential|revolution|transform|master(ing|y)? |game-chang|supercharge|next level|cutting-edge/i);
  // A hands-on test between sessions is not offered on the page (it needs Grant); testing is something the client does with the plan.
  assert.doesNotMatch(copy, /between (the )?sessions|hands-on test|pilot/i);
  assert.match(aw.steps[3].text, /a written plan you can use to try the approach/);
  // The five things it is not are each said once, in the FAQs or the scope note, and in plain words.
  const faqText = aw.faqs.map((f) => f.answer).join("\n");
  for (const re of [/isn’t a course in AI tools/, /collection of prompts/, /organization-wide AI program/, /general AI course/, /custom software development project/]) assert.match(faqText, re);
  // Wording hygiene: no em dashes, no colon reveals, typographic apostrophes only, one price.
  assert.ok(!copy.includes("—") && !copy.includes("'"));
  assert.doesNotMatch(copy, /\?\s[A-Z][^.]{0,25}:/);
  for (const price of copy.match(/\$\d+/g) ?? []) assert.equal(price, "$799");
});

// --- Staying Relevant in an AI-Driven World: the existing copy, plus a two-option strip, the About card and one FAQ ---
const SR = () => getOffering("staying-relevant");
const plain = (s) => s.replace(/\u00A0/g, " "); // the date uses non-breaking spaces so it never splits across lines

test("Staying Relevant: the existing copy is kept except the parts Mel's decisions affect (the workshop takeaway and the private analysis)", () => {
  const sr = SR();
  assert.equal(sr.layout, "workshop");
  // Existing wording, word for word.
  assert.equal(sr.intro.length, 3);
  assert.match(sr.intro[0], /^If you’ve spent years developing your skills and becoming good at what you do/);
  assert.match(sr.intro[2], /^We created this workshop to help you take a closer look at your own work/);
  assert.equal(sr.workshop.heading, "The Workshop");
  assert.equal(sr.workshop.paragraphs.length, 3);
  // The takeaway now says participants examine their own role, identify what AI may change and begin deciding where to focus.
  assert.equal(sr.workshop.paragraphs[2], "You’ll examine your own role, identify what AI may change in it, and begin deciding where to focus your time and development.");
  assert.deepEqual(sr.workshop.cover, [
    "How AI is changing the work of experienced professionals", "Which parts of your current role may be affected",
    "Where your experience and judgment continue to make a difference", "Practical steps for adapting and making your value more visible",
  ]);
  assert.equal(sr.workshop.closing, "You’ll leave with a better sense of what deserves your attention and a starting plan for what to do next.");
  assert.deepEqual(sr.workshop.fee, { label: "Workshop Fee", amount: "$99", note: "per person" });
  assert.equal(sr.private.heading, "Personal Relevance Analysis");
  // The four deliverables keep their established scope; only the third title changes (an "analysis", not an "assessment"), and each gets one sentence.
  assert.deepEqual(sr.private.included.map((i) => i.title), [
    "Two private, 90-minute advisory sessions", "A review of your current role, responsibilities, and professional experience",
    "An analysis of how AI may affect your work", "A written professional positioning plan with recommended next steps",
  ]);
  assert.ok(sr.private.included.every((i) => i.text && i.text.endsWith(".")));
  assert.equal(sr.private.paragraphs.length, 2);
  assert.deepEqual(sr.private.fee, { label: "Private Engagement", amount: "$599" });
  assert.deepEqual(sr.faqs.slice(0, 5).map((f) => f.question), [
    "Who is the Staying Relevant workshop designed for?", "Will the workshop help me understand whether AI could replace my job?",
    "What will we cover during the 90-minute workshop?", "Do I need to understand AI before attending?",
    "What’s the difference between the $99 workshop and the $599 Personal Relevance Analysis?",
  ]);
  // Title, tagline and metadata are untouched.
  assert.equal(sr.tagline, "Make your experience count in an AI-driven world.");
  assert.equal(sr.metaDescription, "A 90-minute workshop for $99 and a private two-session analysis for $599, for experienced professionals weighing how AI affects their work.");
});

test("Staying Relevant: the strip names both options with the page's own prices, the buttons open the right inquiries, and no seat is promised", () => {
  const sr = SR();
  assert.equal(sr.strip.workshop.label, "Workshop");
  assert.equal(plain(sr.strip.workshop.summary), "A 90-minute group session on February 18, 2027, at 11:00 AM ET. Sending an inquiry does not reserve a place.");
  assert.ok(sr.strip.workshop.summary.includes("February\u00A018,\u00A02027,"), "the date does not split across lines");
  assert.deepEqual(sr.strip.private, { label: "Personal Relevance Analysis", summary: "A deeper look at your own role: two private, 90-minute sessions and a written professional positioning plan." });
  assert.equal(sr.strip.note, "Tell us what you’d like to explore. We’ll get back to you to discuss the next steps.");
  assert.equal(sr.private.cta.note, sr.strip.note);
  assert.equal(sr.aboutGrant, true);
  // The buttons stay "Ask About ...": registration is not operational and the analysis's availability is unconfirmed.
  assert.equal(sr.workshop.cta.label, "Ask About the Next Workshop");
  assert.equal(sr.private.cta.label, "Ask About a Personal Relevance Analysis");
  assert.equal(sr.workshop.cta.inquiry, "Staying Relevant: Workshop");
  assert.equal(sr.private.cta.inquiry, "Staying Relevant: Personal Relevance Analysis");
  // The page component renders the strip after the hero, passes each option to its button and reports where it was pressed.
  const page = read(PAGE);
  assert.ok(page.indexOf("<OptionsStrip") > page.indexOf('id="hero"') && page.indexOf("<OptionsStrip") < page.indexOf("<article"), "the strip is after the hero and before the article");
  const strip = page.slice(page.indexOf("function OptionsStrip"), page.indexOf("/** The process as a numbered list"));
  assert.match(strip, /option: "workshop"/);
  assert.match(strip, /option: "private_analysis"/);
  assert.match(strip, /placement="top"/);
  // The last FAQ is new and says asking does not register anyone.
  assert.equal(sr.faqs[5].question, "What happens after I ask about the workshop or the analysis?");
  assert.match(sr.faqs[5].answer, /Asking about the workshop does not register you for it or hold a place\./);
});

test("Staying Relevant: nothing unconfirmed or invented is added, and the prices are only $99 and $599", () => {
  const sr = SR();
  const copy = plain(allText({ ...sr, hero: undefined }));
  for (const price of copy.match(/\$\d+/g) ?? []) assert.ok(price === "$99" || price === "$599", `unexpected price ${price}`);
  // One date and time, supplied by Mel and still UNCONFIRMED (see the next test), appears exactly once. No other date, location,
  // format, capacity, scarcity, urgency, guarantee, outcome or proof was added.
  const WHEN = "February 18, 2027, at 11:00 AM ET";
  assert.equal(copy.split(WHEN).length - 1, 1, "the date and time appear once, in the strip");
  assert.doesNotMatch(copy.replace(WHEN, ""), /\b(january|february|march|april|may \d|june|july|august|september|october|november|december)\b|\b20\d\d\b|online|in person|zoom|webinar|capacity|spots? left|only \d+|sold out|act now|guarantee|refund|testimonial|case stud|\d+%/i);
  assert.doesNotMatch(copy, /unlock|transform|revolution|game-chang|10x|master(ing|y)? /i);
  assert.doesNotMatch(copy, /internal note|requires grant|approval|\[NEED|TODO|placeholder/i);
  assert.ok(!copy.includes("—") && !copy.includes("'"));
  // The workshop is never said to be led by anyone in particular beyond the existing About card.
  assert.doesNotMatch(copy, /led by|taught by|Grant (will|leads|teaches|runs)/i);
});

test("Staying Relevant: the workshop date is one flagged line, still an inquiry, and the card, popup and menu follow Mel's decisions", () => {
  // The date lives in one constant that says it is unconfirmed and where it came from.
  const src = read("lib/offerings/offerings.ts");
  assert.match(src, /UNCONFIRMED: the workshop date and time were supplied by Mel[\s\S]{0,400}const WORKSHOP_WHEN = "February(?:\\u00A0| )18,(?:\\u00A0| )2027, at 11:00(?:\\u00A0| )AM(?:\\u00A0| )ET";/);
  assert.equal((src.match(/WORKSHOP_WHEN/g) ?? []).length >= 2, true);
  // Registration is not operational: the workshop button is still "Ask About ..." and the page never says a seat is held.
  assert.equal(SR().workshop.cta.label, "Ask About the Next Workshop");
  // The About card: one card per page, placed after the opening on this page so it supports both offers, never duplicated.
  const page = read(PAGE);
  assert.equal((page.match(/<AboutGrant \/>/g) ?? []).length, 2, "one use for each layout, never both in one page");
  const workshopBody = page.slice(page.indexOf("function WorkshopBody"), page.indexOf("/** The private option"));
  const privateSection = page.slice(page.indexOf("function PrivateSection"), page.indexOf("/** FAQPage data"));
  assert.ok(!workshopBody.includes("<AboutGrant") && !privateSection.includes("<AboutGrant"), "not inside either offer's section");
  assert.ok(page.indexOf('offering.layout === "workshop" && offering.aboutGrant && <AboutGrant />') > page.indexOf("<Paragraphs items={offering.intro} />"), "after the opening");
  assert.ok(page.indexOf('offering.layout === "workshop" && offering.aboutGrant && <AboutGrant />') < page.indexOf("<WorkshopBody"), "before the workshop");
  // The lead popup graphic was replaced with Mel's regenerated artwork (2026-12-01): it prints "From $99", no date, and nothing is patched.
  const promo = read("lib/promo/engagements.ts");
  assert.match(promo, /id: "staying-relevant",\s+name: "Staying Relevant",\s+price: "From \$99"/);
  assert.doesNotMatch(promo, /\$799",\s+image: "\/promo\/engagement-01/);
  assert.doesNotMatch(promo, /February|2027|11:00/, "no date is baked into the popup config");
});

test("Staying Relevant: the Personal Relevance Analysis is about the person's own role and never sounds like Personal Assessment & Coaching", () => {
  const sr = SR();
  const analysis = allText({ ...sr.private, cta: undefined }) + "\n" + sr.strip.private.summary + "\n" + sr.faqs[4].answer;
  // The role, the effect of changing technology, where experience remains valuable, and future positioning.
  assert.match(analysis, /your own role/i);
  assert.match(analysis, /changing technology may affect/i);
  assert.match(analysis, /experience remains valuable/i);
  assert.match(analysis, /professional (position|positioning)/i);
  // None of the other offer's vocabulary: behavior, motivation, personality, strengths, DISC, assessment, coaching, development summary.
  assert.doesNotMatch(analysis, /assessment|behavio|motivat|personality|strengths|DISC\b|driving forces|coaching|development summary|work style/i);
  // It is a deeper engagement, not just the private option: the old "prefer to work privately" framing is gone.
  assert.doesNotMatch(allText(sr), /Prefer to Work Through It Privately|If you’d rather explore them/);
  assert.match(sr.private.kicker, /Deeper Look/);
  // Working assumptions are unchanged: two 90-minute sessions and $599.
  assert.deepEqual(sr.private.fee, { label: "Private Engagement", amount: "$599" });
  assert.match(sr.private.included[0].title, /^Two private, 90-minute advisory sessions$/);
  // The workshop promises no workbook, completed assessment or exercise.
  const workshop = allText(sr.workshop) + "\n" + sr.faqs.slice(0, 4).map((f) => f.answer).join("\n");
  assert.doesNotMatch(workshop, /workbook|worksheet|exercise|questionnaire|self-assessment|completed assessment/i);
});
