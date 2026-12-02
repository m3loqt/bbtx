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
  assert.deepEqual(relevant.workshop.fee, { label: "Workshop Fee", amount: "$99", note: "per participant" });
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
test("each offering has its FAQs (Digital Twin and Personal eight, AI Workflow six, Staying Relevant seven), with no notes about the copy in them", () => {
  for (const o of OFFERINGS) {
    const expected = { "digital-twin-assessment": 8, "personal-assessment-coaching": 8, "ai-workflow-design-coaching": 6, "staying-relevant": 7 }[o.slug] ?? 5;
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
  assert.match(personal.faqs.find((f) => /coaching sessions/.test(f.question)).answer, /two private, 60-minute sessions with a certified assessment specialist/);
  assert.match(ai.faqs[4].answer, /two private, 60-minute working sessions/);
  assert.match(relevant.faqs.find((f) => /difference between the \$99 workshop/.test(f.question)).answer, /two private, 90-minute sessions/);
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
  // The outcome the client takes away sits next to the price: an initial Digital Twin by the end of the second session (Mel, 2026-12-02).
  assert.equal(dt.offerSummary, "Two private, 60-minute sessions. By the end of the second, you can have an initial Digital Twin of your own organization.");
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
  assert.equal(dt.included.length, 7);
  assert.match(dt.included.join("\n"), /Two private, 60-minute working sessions/);
  assert.match(dt.included.join("\n"), /Your own initial Digital Twin, which you can have by the end of the second session/);
  assert.match(dt.included.join("\n"), /Findings that Dr\. Grant Tate personally reviews and finalizes before we share them with you/);
  // EXISTING commitment, preserved pending Grant: the page (and the original page) already promised a written summary. It is kept
  // word for word and is NOT presented as a second, separate deliverable anywhere new.
  assert.match(dt.included.join("\n"), /A written summary of our findings, including what the evidence supports and what still needs to be verified/);
  assert.equal(dt.steps.length, 3);
  assert.ok(!("how" in dt), "the steps replace the paragraphs; no unused copy is left behind");
  // The three headings are unchanged. Step 01 is unchanged. Step 02 keeps Mel's earlier approved wording and adds that the
  // information is used to build the initial Digital Twin; step 03 carries the confirmed outcome and Grant's review (2026-12-02).
  assert.deepEqual(dt.steps.map((x) => x.title), ["Start with your question", "Review the information", "Talk through what it suggests"]);
  assert.equal(
    dt.steps[1].text,
    "We review the information you share through our Digital Twin framework, looking for important patterns and connections, and use it to build your initial Digital Twin. We focus on the areas most relevant to your question.",
  );
  assert.equal(dt.steps[0].text, "We begin with a conversation about your organization and what you’d most like to understand.");
  assert.equal(
    dt.steps[2].text,
    "By the end of the second session, you can have your own initial Digital Twin. We talk through what it suggests and where to focus next. Dr. Grant Tate personally reviews and finalizes the findings before we share them with you, and you receive the written summary.",
  );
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

test("Digital Twin: the opening is Mel's direction joined with the paragraph that said the same thing, then the existing hook; the key-customer option is said once in the body", () => {
  const dt = DT();
  // Two paragraphs, not three: "Over two 60-minute sessions... build an initial Digital Twin" and "Using our Digital Twin approach, we'll examine how the
  // important parts fit together..." both said what the sessions do, so they are one sentence with the strongest detail of each (2026-12-02).
  assert.equal(dt.intro.length, 2);
  assert.equal(
    dt.intro[0],
    "Bring us one question you’ve been trying to answer about your organization. Over two 60-minute sessions, we’ll work with you to build an initial Digital Twin and use it to explore that question, looking at how the important parts of your organization fit together, where things may be getting in the way, and what deserves a closer look.",
  );
  assert.match(dt.intro[1], /the cause isn’t always where the problem shows up/);
  assert.equal((dt.intro.join(" ").match(/60-minute/g) ?? []).length, 1, "the session format is said once in the opening");
  assert.equal((dt.intro.join(" ").match(/fit together/g) ?? []).length, 1, "what the Digital Twin looks at is said once in the opening");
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
  // Dr. Grant Tate is named only for the confirmed review ("personally reviews and finalizes the findings before we share them").
  // Nothing says he leads, runs or attends the sessions.
  for (const m of fresh.matchAll(/Dr\. Grant Tate[^.]*\./g)) assert.match(m[0], /personally reviews and finalizes/, "Grant is named only for the review");
  assert.doesNotMatch(fresh, /Grant (leads|runs|conducts|facilitates|attends|will (lead|run|conduct|join))|led by|your advisor/i);
  // The initial Digital Twin is never presented as a finished or continuously maintained system, and never as a second written deliverable.
  assert.doesNotMatch(fresh, /(final|complete|full|ongoing|live) Digital Twin(?! system)|written (assessment|report|plan)/i);
  assert.ok(!fresh.includes("'") && !fresh.includes("→") && !fresh.includes("->"));
  // Payment wording was retired from the button note.
  assert.doesNotMatch(dt.cta.note, /payment|commitment/i);
  // It repeats the page's own price, and nothing else.
  for (const price of fresh.match(/\$\d+/g) ?? []) assert.equal(price, dt.fee.amount);
  // The Snapshot is compared by its full name, with no price and no "complimentary", until it is clear who qualifies for complimentary access (Mel, 2026-12-02).
  const snapshotFaq = dt.faqs.find((f) => /Digital Twin Snapshot\?$/.test(f.question)).answer;
  assert.match(snapshotFaq, /^The Digital Twin Snapshot gives you an initial perspective/);
  assert.doesNotMatch(allText(dt), /complimentary|no cost|at no charge|\$0\b/i);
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
  assert.equal(pa.offerSummary, "Professional assessments, two private 60-minute coaching sessions with a certified assessment specialist, and a summary of your results with practical next steps.");
  assert.equal(pa.closingSummary, "Professional assessments, two private 60-minute coaching sessions, and a summary of your results with practical next steps.");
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
  // Two paragraphs (2026-12-02): the existing hook now ends with "An outside perspective can help."; the second says what is assessed and what
  // the sessions do. The assessments and the sessions are one paragraph, not two, and the session format is said once.
  assert.equal(pa.intro.length, 2);
  assert.match(pa.intro[0], /^Most of us have a reasonable idea of what we’re good at\./);
  assert.match(pa.intro[0], /An outside perspective can help\.$/);
  assert.match(pa.intro[1], /^We use professional assessments to look at four areas: how you tend to work with others, what motivates you, how you make judgments, and the professional skills you’ve developed\. /);
  assert.match(pa.intro[1], /You’ll have two private coaching sessions with a certified assessment specialist\. In each 60-minute conversation, we’ll connect your results to real situations at work and help you choose what you’d like to develop next\.$/);
  assert.equal((pa.intro.join(" ").match(/60-minute/g) ?? []).length, 1, "the session format is said once in the opening");
  assert.equal(pa.fit.heading, "Is This Right for You?");
  assert.equal(pa.fit.items.length, 4);
  assert.ok(pa.fit.items.every((i) => i.title && i.text), "each situation is a short title with one sentence");
  // Five lines. The written development summary and the personal development plan are ONE buyer-facing line (Mel, 2026-12-02); the optional follow-up
  // outline stays separate, with further sessions booked separately.
  assert.equal(pa.included.length, 5);
  assert.deepEqual(pa.included.map((i) => i.title), [
    "Professional assessments in four areas", "A guided workbook and preparation process",
    "Two private, 60-minute coaching sessions with a certified assessment specialist",
    "A summary of your assessment results and practical next steps you can follow on your own",
    "An outline of what follow-up coaching could look like",
  ]);
  assert.doesNotMatch(allText(pa), /development summary|personal development plan/i, "one name for the deliverable, not two");
  assert.match(pa.included[4].text, /Additional coaching sessions are optional and booked separately\./);
  assert.match(pa.faqs.find((f) => /What will I receive/.test(f.question)).answer, /Additional coaching sessions are optional and booked separately\./);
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
  // The hero and tagline are untouched; the description repeats the confirmed scope (60-minute sessions, a certified specialist, the plan).
  assert.equal(pa.tagline, "A clearer sense of your strengths, focus, and next steps.");
  assert.equal(pa.metaDescription, "Professional assessments, two private 60-minute coaching sessions with a certified assessment specialist, and practical next steps. $599.");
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
  assert.match(guideFaq, /does not replace the professional assessments or your coaching sessions/);
  // Whether the Guide receives the actual assessment results is unconfirmed: it only ever organizes the client's own reflections.
  assert.doesNotMatch(copy, /Guide[^.]*(receives?|reads?|analy[sz]es?|interprets?|sees?)[^.]*(results|scores|profile|findings)/i);
  assert.doesNotMatch(copy, /already available|now available|is available|is live|launched|automatically|integrat|API\b/i);
  // Not an independent psychometric product: no validated, licensed, official, clinical or diagnostic claims. The only use of
  // "certified" is the confirmed one, "a certified assessment specialist".
  assert.doesNotMatch(copy, /validated|licensed|official (report|score)|psychometric|clinical|diagnos|personality-testing/i);
  assert.doesNotMatch(copy.replaceAll("certified assessment specialist", ""), /certified|certification/i);
  // Unapproved specifics stay out: no turnaround, no fee-inclusion or licensing claim, no privacy or data guarantees. (The 60-minute
  // sessions are confirmed as of 2026-12-02.)
  assert.doesNotMatch(copy, /within \d|business days?|turnaround|\bweeks?\b|\bhours?\b|fees? (are|is) included|licen[sc]|encrypt|retention|retain|delet|GDPR|HIPAA|SOC ?2|confidentiality|guarantee/i);
  // The meeting did not say who leads the sessions or signs off on a summary: Grant is not named in the copy, and no four-report promise.
  assert.doesNotMatch(copy, /Grant|Dr\./, "no claim that Grant leads a session or signs off on a summary");
  assert.doesNotMatch(copy, /four (separate )?(reports?|assessments?|profiles?)/i, "four reports are not promised");
  assert.doesNotMatch(copy, /\bTTI\b|\bDNA\b/, "the likely fourth instrument is not named until Grant confirms it");
  // The three instruments Grant identified may be named; the likely fourth (unconfirmed) is not.
  assert.match(copy, /Acumen Capacity Index/);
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
  assert.equal(aw.offerSummary, "Two private, 60-minute working sessions on your whole job, and where AI can help you use your strengths.");
  assert.equal(aw.closingSummary, "Two private, 60-minute working sessions on your responsibilities, your strengths, and where AI can help.");
  assert.equal(aw.cta.label, "Request Workflow Design", "the closing button keeps its label; not the generic 'Get Started'");
  assert.equal(aw.cta.note, "Tell us what you’d like to explore. We’ll get back to you to discuss the next steps.");
  assert.equal(aw.cta.inquiry, "AI Workflow Design & Coaching", "never another service or General Inquiry");
  const text = allText(aw);
  for (const line of [aw.offerSummary, aw.closingSummary, aw.cta.note, aw.includedNote]) assert.ok(text.includes(line), "the page text covers every shown line");
  // A visible "Talk to us" button sits in the strip next to the price and the opening (Mel, 2026-12-02). It is the same inquiry as the
  // closing button, so the contact form opens with this engagement selected, and it reports placement "top".
  assert.equal(aw.cta.topLabel, "Talk to us");
  const page = read(PAGE);
  assert.match(page, /label=\{offering\.cta\.topLabel \?\? offering\.cta\.label\} inquiry=\{offering\.cta\.inquiry\} offeringId=\{offering\.id\} placement="top"/);
  // No other offering renames its top button.
  for (const o of OFFERINGS) if (o.slug !== "ai-workflow-design-coaching" && o.layout === "standard") assert.ok(!("topLabel" in o.cta), `${o.slug} keeps one label`);
});

test("AI Workflow: the page is about the client's whole job; the sections, FAQs and checks follow Mel's 2026-12-02 brief", () => {
  const aw = AW();
  // Opening: Mel's suggested paragraph, then one short paragraph saying nobody has to arrive with a process already chosen.
  assert.equal(aw.intro.length, 2);
  assert.equal(
    aw.intro[0],
    "What do people come to you for at work? In two private, 60-minute working sessions, we’ll look at your responsibilities, identify the strengths you bring to the job, and explore where AI could help you use those strengths more effectively.",
  );
  assert.match(aw.intro[1], /^You don’t need to arrive with a process already picked out for AI\./);
  // What's Included: the four lines from the brief (the third is explicitly about a distinctive human skill), then the previously published
  // written action plan, restored as one short line pending Grant's decision (Mel, 2026-12-02).
  assert.deepEqual(aw.included, [
    "Two private, 60-minute working sessions",
    "A review of your responsibilities, how you spend your time, and where you could use more support",
    "Help identifying the distinctive human skill people rely on you for, such as spotting a risk others miss, earning a client’s trust, or making a difficult judgment",
    "Guidance on where AI could help and which decisions you’ll want to handle personally",
    "A written action plan for applying what we discuss to your work",
  ]);
  assert.match(aw.faqs[4].answer, /and provide a written action plan for applying what we discuss to your work\./, "the FAQ on what is included agrees with the list");
  assert.equal(aw.includedNote, "This is a workflow design and coaching engagement, not a custom software development project.");
  assert.match(aw.faqs[4].answer, /not a general AI course or a custom software development project\.$/, "and the price FAQ says it too");
  // How It Works: three steps, from the brief.
  assert.ok(!("how" in aw));
  assert.deepEqual(aw.steps.map((s) => s.title), ["Walk us through a typical workday", "Talk through one real situation", "Find a practical place to use AI"]);
  assert.equal(aw.steps[0].text, "What are you responsible for? Who depends on you? What gets in the way?");
  assert.equal(aw.steps[1].text, "We’ll talk through one real situation where your knowledge or judgment made a difference.");
  assert.match(aw.steps[2].text, /^We’ll identify a practical place to use AI and what you would want to review yourself\. For example, AI could prepare a first draft of a client update while you decide what the client needs to hear\.$/);
  // Whole-job framing is carried into the FAQs: no FAQ is about "one workflow" any more, and none asks for a process in advance.
  assert.deepEqual(aw.faqs.map((f) => f.question), [
    "How can AI help improve the way I work?", "Do I need experience using AI tools?", "Do I need to arrive with a process in mind?",
    "Will AI replace the way I currently work?", "What is included in the $799 engagement?", "What happens after I request the engagement?",
  ]);
  const everything = allText({ ...aw, hero: undefined });
  assert.doesNotMatch(everything, /one (existing )?(workflow|process)|one piece of work|we work on one|whole workflow|the workflow you/i);
  // The checking line stays in the FAQ on replacing the way you work.
  assert.match(aw.faqs[3].answer, /AI-generated work needs to be checked rather than accepted at face value/);
  // The distinction from AI training sits in the FAQs, not in a new section.
  assert.match(aw.faqs[1].answer, /This isn’t a course in AI tools\./);
  assert.match(aw.faqs[2].answer, /We don’t hand over a collection of prompts or take on an organization-wide AI program\./);
  // No new sections beyond the approved structure.
  assert.equal(aw.aboutGrant, true);
  for (const k of ["fit", "closing", "related"]) assert.ok(!(k in aw), `AI Workflow must not have ${k}`);
  // The hero, tagline, price and closing button label are untouched; the description repeats the new scope.
  assert.equal(aw.tagline, "Put AI to work without losing your judgment.");
  assert.equal(aw.metaDescription, "AI workflow design and coaching for professionals. In two private sessions, look at your whole job and where AI can help you use your strengths. $799.");
  assert.equal(aw.hero.image, "/offerings/ai-workflow-design-coaching.webp");
  assert.equal(aw.fee.amount, "$799");
  assert.equal(aw.cta.label, "Request Workflow Design");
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

test("AI Workflow: it is never AI training, and it promises no live testing (Grant has not confirmed it); a written action plan is allowed", () => {
  const aw = AW();
  const copy = allText({ ...aw, hero: undefined });
  // Not built, deployed or measured: no working software, automation, configured tools, pilot or performance claims.
  assert.doesNotMatch(copy, /working (software|pilot|prototype)|fully configured|deploy|automat|implementation is (delivered|included)|we(’ll| will) (build|implement|configure|install)/i);
  assert.doesNotMatch(copy, /measurable|productivity|10x|tenfold|ten-fold|\d+ ?x\b|faster|save[sd]? (you )?\d/i);
  // The future BBTx AI Guide, the working methodology and the principles are not on the page.
  assert.doesNotMatch(copy, /AI Guide|methodology|judgment principles|workbook|preliminary/i);
  // No hype, and no "mastering" or "unlocking" AI.
  assert.doesNotMatch(copy, /unlock|potential|revolution|transform|master(ing|y)? |game-chang|supercharge|next level|cutting-edge/i);
  // Not confirmed: that we test an AI-assisted task WITH the client during the engagement. The page may say we identify a practical place
  // to use AI and what the client would want to review; it never says we try, pilot or test it together, or between sessions.
  assert.doesNotMatch(copy, /between (the )?sessions|hands-on|pilot/i);
  assert.doesNotMatch(copy, /(we(’ll| will)|together,? we) (test|try|trial|pilot|run)|test (it|this|that|the approach|an? (AI|task))|try (it|this|that|the approach) (out )?together|plan to test|try the approach|AI-assisted|AI-supported|evaluate whether/i);
  // The previously published written action plan is allowed (restored 2026-12-02, pending Grant) but only as a plan for applying what is
  // discussed; it never describes the plan's contents, which Grant has not settled.
  assert.equal((copy.match(/written action plan/g) ?? []).length, 2, "one inclusion and the FAQ that lists the inclusions");
  assert.doesNotMatch(copy, /action plan (covering|including|with recommended|explaining)|recommended tools/i);
  // Step 3 identifies a place to use AI; it does not promise that anyone tests it.
  assert.match(aw.steps[2].text, /^We’ll identify a practical place to use AI and what you would want to review yourself\./);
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

test("Staying Relevant: the headline, opening and workshop follow Mel's 2026-12-02 brief; the private analysis keeps its published terms", () => {
  const sr = SR();
  assert.equal(sr.layout, "workshop");
  // The headline, exactly. "Expertise", not "experience".
  assert.equal(sr.tagline, "Make your expertise count in an AI-driven world.");
  assert.equal(sr.name, "Staying Relevant in an AI-Driven World");
  // Opening: Mel's suggested paragraph, then the "colleagues stop asking" idea. The existing third paragraph ("We created this workshop to help
  // you take a closer look at your own work...") said what the first paragraph's last sentence already says, so it was dropped (2026-12-02).
  assert.equal(sr.intro.length, 2);
  assert.equal(
    sr.intro[0],
    "Think about your last workday. When did someone turn to you because you knew what to look for or what question to ask? Join us for a 90-minute conversation about where your expertise matters today and how you’d like to use it as AI changes your work.",
  );
  assert.match(sr.intro[1], /You can also still have valuable judgment and knowledge while colleagues become less likely to ask for it\./);
  assert.doesNotMatch(sr.intro.join(" "), /We created this workshop/);
  assert.equal((sr.intro.join(" ").match(/90-minute/g) ?? []).length, 1, "the session format is said once in the opening");
  // No invented quotation from Grant, no named or linked article, no link at all.
  const copyAll = allText({ ...sr, hero: undefined });
  assert.doesNotMatch(copyAll, /Are You Invisible|https?:\/\/|Grant (says|wrote|writes|said)/i);
  assert.equal((copyAll.match(/“/g) ?? []).length, 1, "the only quotation is the discussion prompt");
  // Workshop: 90 minutes, online, the discussion prompt, shared examples, the guided exercise, and the personal action plan.
  assert.equal(sr.workshop.heading, "The Workshop");
  assert.equal(sr.workshop.paragraphs.length, 3);
  assert.match(sr.workshop.paragraphs[0], /^In this 90-minute online group session/);
  assert.equal(
    sr.workshop.paragraphs[2],
    "We’ll start with a question: “What does a typical workday look like for you?” You can share examples from your own work, hear how others are handling similar changes, and use a guided exercise to identify what AI may change in your role and choose a practical next step.",
  );
  assert.deepEqual(sr.workshop.cover, [
    "How AI is changing the work of experienced professionals", "Which parts of your current role may be affected",
    "Where your expertise and judgment continue to make a difference", "Practical steps for adapting and making your value more visible",
  ]);
  assert.equal(sr.workshop.closing, "You’ll leave with a better sense of what deserves your attention and a personal action plan you can take back to work.");
  assert.deepEqual(sr.workshop.fee, { label: "Workshop Fee", amount: "$99", note: "per participant" });
  // The private analysis keeps its published terms: two 90-minute sessions and a written professional positioning plan, $599.
  assert.equal(sr.private.heading, "Personal Relevance Analysis");
  assert.deepEqual(sr.private.included.map((i) => i.title), [
    "Two private, 90-minute advisory sessions", "A review of your current role, responsibilities, and professional experience",
    "An analysis of how AI may affect your work", "A written professional positioning plan with recommended next steps",
  ]);
  assert.ok(sr.private.included.every((i) => i.text && i.text.endsWith(".")));
  // The plan's contents are not described: "where to focus, what to develop, and how to communicate the value you bring" was introduced in the
  // 2026-12-01 draft (the page published 2026-11-27 had only the title) and nobody has confirmed it, so it was removed (2026-12-02).
  assert.doesNotMatch(allText(sr), /where to focus, what to develop|how to communicate the value you bring/i);
  assert.equal(sr.private.included[3].text, "A plan written for you, to help strengthen your professional position.");
  assert.equal(sr.private.paragraphs.length, 2);
  assert.deepEqual(sr.private.fee, { label: "Private Engagement", amount: "$599" });
  // FAQs: the five existing questions keep their order, with the new social-media one after "Do I need to understand AI".
  assert.deepEqual(sr.faqs.slice(0, 6).map((f) => f.question), [
    "Who is the Staying Relevant workshop designed for?", "Will the workshop help me understand whether AI could replace my job?",
    "What will we cover during the 90-minute workshop?", "Do I need to understand AI before attending?",
    "Do I need to be active on social media to take part?",
    "What’s the difference between the $99 workshop and the $599 Personal Relevance Analysis?",
  ]);
  assert.equal(
    sr.faqs[4].answer,
    "No. Bring an example from your working life. We’ll talk about where people rely on your expertise, what’s changing in your role, and what you’d like to do next.",
  );
  assert.match(sr.faqs[2].answer, /use a guided exercise to choose a practical next step, and leave with a personal action plan you can take back to work\./);
  // Not established in the meeting, so not answered: what the positioning plan contains in the FAQs, and whether the workshop is a prerequisite.
  assert.doesNotMatch(sr.faqs[5].answer, /prerequisite|must (first )?(attend|take|complete)|before (you can )?(book|request|ask)|after (the|attending the) workshop/i);
  // The description is unchanged: it repeats nothing that changed.
  assert.equal(sr.metaDescription, "A 90-minute workshop for $99 and a private two-session analysis for $599, for experienced professionals weighing how AI affects their work.");
});

test("Staying Relevant: the strip names both options with the page's own prices, the buttons open the right inquiries, and no seat is promised", () => {
  const sr = SR();
  assert.equal(sr.strip.workshop.label, "Workshop");
  assert.equal(plain(sr.strip.workshop.summary), "A 90-minute online group session on February 18, 2027, at 11:00 AM ET. Sending an inquiry does not reserve a place.");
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
  // The last FAQ says asking does not register anyone.
  assert.equal(sr.faqs[6].question, "What happens after I ask about the workshop or the analysis?");
  assert.match(sr.faqs[6].answer, /Asking about the workshop does not register you for it or hold a place\./);
});

test("Staying Relevant: nothing unconfirmed or invented is added, and the prices are only $99 and $599", () => {
  const sr = SR();
  const copy = plain(allText({ ...sr, hero: undefined }));
  for (const price of copy.match(/\$\d+/g) ?? []) assert.ok(price === "$99" || price === "$599", `unexpected price ${price}`);
  // One date and time, from Mel's latest meeting with Grant (see the next test), appears exactly once. The workshop is online
  // (confirmed 2026-12-02). No other date, location, capacity, scarcity, urgency, guarantee, outcome or proof was added.
  const WHEN = "February 18, 2027, at 11:00 AM ET";
  assert.equal(copy.split(WHEN).length - 1, 1, "the date and time appear once, in the strip");
  assert.doesNotMatch(copy.replace(WHEN, ""), /\b(january|february|march|april|may \d|june|july|august|september|october|november|december)\b|\b20\d\d\b|in person|zoom|webinar|capacity|spots? left|only \d+|sold out|act now|guarantee|refund|testimonial|case stud|\d+%/i);
  assert.doesNotMatch(copy, /unlock|transform|revolution|game-chang|10x|master(ing|y)? /i);
  assert.doesNotMatch(copy, /internal note|requires grant|approval|\[NEED|TODO|placeholder/i);
  assert.ok(!copy.includes("—") && !copy.includes("'"));
  assert.ok(copy.includes("online group session"), "the workshop is described as online");
  // The workshop is never said to be led by anyone in particular beyond the existing About card.
  assert.doesNotMatch(copy, /led by|taught by|Grant (will|leads|teaches|runs)/i);
});

test("Staying Relevant: the workshop date is one line, still an inquiry, and the card, popup and menu follow Mel's decisions", () => {
  // The date lives in one constant that says where it came from (Mel's latest meeting with Grant, 2026-12-02).
  const src = read("lib/offerings/offerings.ts");
  assert.doesNotMatch(src, /UNCONFIRMED: the workshop date/);
  assert.match(src, /from Mel's latest meeting with Grant[\s\S]{0,400}const WORKSHOP_WHEN = "February(?:\\u00A0| )18,(?:\\u00A0| )2027, at 11:00(?:\\u00A0| )AM(?:\\u00A0| )ET";/);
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
  // The graphic now prints the page headline (re-set 2026-12-02), so the alt text carries it too. The "stale artwork" flag is gone.
  assert.doesNotMatch(promo, /STALE ARTWORK/);
  assert.match(promo, /alt: "Staying Relevant, From \$99: Make your expertise count in an AI-driven world\. A hiker stands on a rocky peak above mountain clouds\. View details\."/);
  assert.doesNotMatch(promo, /experience count/i, "no trace of the old headline in the popup config");
  assert.ok(promo.includes(SR().tagline.replace(/\.$/, "")), "the alt text says what the page headline says");
  // Both files exist at their established sizes: 679 px and 1358 px wide (the lossy WebP header holds the width and height), and the 2x is under 200 KB.
  for (const [file, w, h] of [["engagement-01-staying-relevant.webp", 679, 568], ["engagement-01-staying-relevant@2x.webp", 1358, 1135]]) {
    const buf = readFileSync(join(ROOT, "public/promo", file));
    assert.equal(buf.toString("ascii", 0, 4), "RIFF"); assert.equal(buf.toString("ascii", 8, 12), "WEBP"); assert.equal(buf.toString("ascii", 12, 16), "VP8 ");
    assert.equal(buf.readUInt16LE(26) & 0x3fff, w, `${file} width`);
    assert.equal(buf.readUInt16LE(28) & 0x3fff, h, `${file} height`);
  }
  assert.ok(statSync(join(ROOT, "public/promo/engagement-01-staying-relevant@2x.webp")).size < 200 * 1024);
});

test("Staying Relevant: the Personal Relevance Analysis is about the person's own role and never sounds like Personal Assessment & Coaching", () => {
  const sr = SR();
  const analysis = allText({ ...sr.private, cta: undefined }) + "\n" + sr.strip.private.summary + "\n" + sr.faqs[5].answer;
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
  // The workshop's guided exercise and personal action plan are confirmed (2026-12-02); a workbook, worksheet or completed assessment is not.
  const workshop = allText(sr.workshop) + "\n" + sr.faqs.slice(0, 5).map((f) => f.answer).join("\n");
  assert.doesNotMatch(workshop, /workbook|worksheet|questionnaire|self-assessment|completed assessment/i);
  assert.match(workshop, /guided exercise/);
  assert.match(workshop, /personal action plan/);
});
