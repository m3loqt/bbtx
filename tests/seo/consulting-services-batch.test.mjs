// The 2026-12-01 SEO batch: the "Consulting Services" label, Charlottesville, a few titles and descriptions, and two
// contextual links. These tests pin what was approved AND what was deliberately left alone.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { OFFERINGS } from "../../lib/offerings/offerings.ts";

const ROOT = new URL("../../", import.meta.url).pathname;
const read = (p) => readFileSync(join(ROOT, p), "utf8");
const lum = (h) => {
  const f = (c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  const [r, g, b] = [1, 3, 5].map((i) => f(parseInt(h.slice(i, i + 2), 16) / 255));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => (Math.max(lum(a), lum(b)) + 0.05) / (Math.min(lum(a), lum(b)) + 0.05);
const offering = (slug) => OFFERINGS.find((o) => o.slug === slug);

test("navigation: the visible label is 'Consulting Services' on desktop and mobile, while the key the menus use, and everything else, stays 'Services'", () => {
  const nav = read("app/components/Nav.tsx");
  // Both lists carry a display label next to the unchanged key.
  assert.equal((nav.match(/\{ label: "Services", display: "Consulting Services", hasDropdown: true \}/g) ?? []).length, 2, "desktop and mobile lists");
  assert.match(nav, /\{display \?\? label\}/, "the desktop trigger shows the display label");
  assert.match(nav, /\{link\.display \?\? link\.label\}/, "the mobile accordion shows the display label");
  // The menus are still looked up by "Services": structure, panels and the "All services" link are untouched.
  assert.match(nav, /^  Services: \[/m, "DROPDOWNS key");
  assert.match(nav, /^  Services: \{\s*\n\s*panelId: "nav-panel-services",\s*\n\s*allLabel: "All services",\s*\n\s*allHref: "\/services",/m, "MENU_META key, panel and link");
  // Taxonomy, URL, H1, breadcrumbs and the label above each H1 do not change.
  assert.match(read("app/services/page.tsx"), /<h1[^>]*>Organizational Consulting Services<\/h1>/);
  assert.match(read("app/services/page.tsx"), /breadcrumbList\(\[\{ name: "Services", path: "\/services" \}\]\)/);
  for (const s of ["ai-integration", "implementation-support", "leadership-development", "organizational-assessment", "strategy-advisory", "executive-recruitment"]) {
    assert.match(read(`app/services/${s}/layout.tsx`), /\{ name: "Services", path: "\/services" \}/, `${s} breadcrumb`);
  }
  assert.match(read("tests/seo/schema.test.mjs"), /\{ name: "Services", path: "\/services" \}/);
});

test("footer: the column heading matches the nav, and the location line is 'Based in Charlottesville, Virginia' in AA-readable text", () => {
  const footer = read("app/components/Footer.tsx");
  assert.match(footer, /<FooterLinkGroup heading="Consulting Services" links=\{SERVICES_LINKS\}/);
  assert.doesNotMatch(footer, /heading="Services"/);
  assert.ok(!footer.includes("Charlottesville, VA, USA"), "the old location line is gone from the footer");
  const line = footer.match(/<span className="([^"]*)">Based in Charlottesville, Virginia<\/span>/);
  assert.ok(line, "the new line is in the footer, in the same span");
  const colour = line[1].match(/text-\[(#[0-9a-fA-F]{6})\]/)[1];
  assert.match(footer, /<footer className="bg-white /, "on a white footer");
  assert.ok(contrast(colour, "#ffffff") >= 4.5, `${colour} on white is ${contrast(colour, "#ffffff").toFixed(2)}:1, below WCAG AA for normal text`);
  assert.match(line[1], /\btext-sm\b/, "same size as before");
});

test("About: a descriptive title, Charlottesville in the description and the hero copy, and no suggestion that BBTx was founded in 1981", () => {
  const layout = read("app/about/layout.tsx");
  assert.match(layout, /title: \{ absolute: "About BBTx Consulting" \}/);
  const desc = layout.match(/description:\s*"([^"]+)"/)[1];
  assert.equal(desc, "BBTx Consulting is a Charlottesville, Virginia consulting practice led by Dr. Grant Tate. Learn about our team and how we help leaders navigate change.");
  assert.ok(desc.length >= 70 && desc.length <= 155, String(desc.length));
  assert.doesNotMatch(desc, /1981|since|founded|AI consulting practice/i);
  const page = read("app/about/page.tsx").replace(/\s+/g, " ");
  assert.ok(page.includes("Based in Charlottesville, Virginia, BBTx Consulting works with leaders and organizations on strategy, leadership, and change."));
  assert.ok(page.includes("Four decades of watching technology change how leaders lead"), "the existing subtitle is kept");
  assert.doesNotMatch(page, /founded (in )?1981|since 1981|BBTx[^.]{0,40}1981/i);
  assert.equal((page.match(/Charlottesville/g) ?? []).length, 1, "mentioned once, not repeated");
});

test("Organization structured data is unchanged: Charlottesville, VA, US, no street address, one node", () => {
  const schema = read("lib/seo/schema.ts");
  assert.match(schema, /addressLocality: "Charlottesville",\s*addressRegion: "VA",\s*addressCountry: "US"/);
  assert.doesNotMatch(schema, /streetAddress|postalCode|telephone/);
  assert.ok(!/Brookwood/.test(read("app/components/Footer.tsx") + read("app/about/page.tsx") + schema), "no street address anywhere");
  assert.doesNotMatch(read("app/about/layout.tsx") + read("app/about/page.tsx"), /"@type":\s*"(Organization|LocalBusiness)"/, "no second Organization node");
  assert.equal((schema.match(/export function organizationNode/g) ?? []).length, 1, "one definition of the Organization node");
  assert.equal((schema.match(/addressLocality/g) ?? []).length, 1);
});

test("titles and descriptions: the approved ones changed, within the metadata conventions; the ones kept (DEC-002) are untouched", () => {
  const impl = read("app/services/implementation-support/layout.tsx");
  const title = "Change Management Consulting & Implementation Support | BBTx";
  assert.ok(impl.includes(`title: "${title}"`) && title.length <= 60);
  assert.match(impl, /description:\s*"Change management and implementation support from BBTx: helping leaders move from planning to sustained execution, with accountability and reinforcement\."/, "its description is unchanged");
  assert.match(read("app/services/implementation-support/page.tsx"), /<h1[^>]*>Implementation & Change Support<\/h1>/, "the H1 keeps the service's name");
  // Kept: DEC-002 titles.
  assert.match(read("app/services/ai-integration/layout.tsx"), /title: "AI Strategy & Adoption Consulting \| BBTx Consulting"/);
  assert.match(read("app/services/strategy-advisory/layout.tsx"), /title: "Strategic Planning & Advisory Consulting \| BBTx Consulting"/);
  assert.match(read("app/services/leadership-development/layout.tsx"), /title: "Leadership Development Consulting \| BBTx Consulting"/);
  assert.match(read("app/services/layout.tsx"), /absolute: "Organizational Consulting Services \| BBTx Consulting"/);
  assert.match(read("app/services/organizational-assessment/layout.tsx"), /title: "Organizational Assessment & Analysis \| BBTx Consulting"/);
  // The two offering descriptions.
  const aw = offering("ai-workflow-design-coaching").metaDescription;
  const dt = offering("digital-twin-assessment").metaDescription;
  // Both were rewritten on 2026-12-02 after Mel's meeting with Grant, because the claims they repeat changed (see docs/offerings/grant-meeting-update-2026-12-02.md).
  assert.equal(aw, "AI workflow design and coaching for professionals. In two private sessions, look at your whole job and where AI can help you use your strengths. $799.");
  assert.equal(dt, "A focused Digital Twin Assessment: two 60-minute sessions to build an initial Digital Twin of your organization and explore one question. $599.");
  for (const d of [aw, dt]) assert.ok(d.length >= 70 && d.length <= 155 && !d.includes("'"), d);
  // Every claim in them is on the current page: two 60-minute sessions, an initial Digital Twin, one question, the whole job and its strengths, the price.
  const text = (o) => JSON.stringify(o).replace(/\\u2019|’/g, "'");
  assert.match(text(offering("digital-twin-assessment")), /Over two 60-minute sessions, we'll work with you to build an initial Digital Twin and use it to explore that question/);
  assert.match(text(offering("ai-workflow-design-coaching")), /we'll look at your responsibilities, identify the strengths you bring to the job, and explore where AI could help you use those strengths/);
  assert.match(text(offering("ai-workflow-design-coaching")), /Two private, 60-minute working sessions/);
  // No promise of automation, software or a full organizational assessment.
  assert.doesNotMatch(aw, /automat|software|build/i);
  assert.doesNotMatch(dt, /organizational assessment|industrial|simulation|engineering/i, "the Digital Twin stays distinct from the Organizational Assessment service and is not an engineering product");
});

test("internal links: exactly the two approved ones, in body copy rather than FAQs; the held ones are not added", () => {
  const orgPage = read("app/services/organizational-assessment/page.tsx").replace(/\s+/g, " ");
  assert.match(orgPage, /For a focused first look, there is also the\{" "\} <Link href="\/offerings\/digital-twin-assessment"[^>]*> Digital Twin Assessment <\/Link>/);
  const aiPage = read("app/services/ai-integration/page.tsx").replace(/\s+/g, " ");
  assert.match(aiPage, /For an individual professional,\{" "\} <Link href="\/offerings\/ai-workflow-design-coaching"[^>]*> AI Workflow Design &amp; Coaching <\/Link>/);
  // Both sit outside FAQ_ITEMS.
  for (const src of [orgPage, aiPage]) {
    const faq = src.slice(src.indexOf("const FAQ_ITEMS"), src.indexOf("const testimonial"));
    assert.ok(!faq.includes("/offerings/"), "no offering link inside an FAQ answer");
  }
  // Held until Grant decides: the leadership page does not link to Personal Assessment & Coaching; the Digital Twin comparison FAQ is not added.
  assert.ok(!read("app/services/leadership-development/page.tsx").includes("/offerings/"));
  assert.ok(!read("lib/offerings/offerings.ts").includes("A broader organizational assessment can examine"));
  // Both targets exist.
  for (const slug of ["digital-twin-assessment", "ai-workflow-design-coaching"]) {
    assert.ok(existsSync("app/offerings/[slug]/page.tsx") && read("lib/offerings/offerings.ts").includes(`slug: "${slug}"`));
  }
});

test("held and unchanged: the Staying Relevant description, the Organizational Assessment description and the unverified claim are left as they were", () => {
  assert.equal(offering("staying-relevant").metaDescription, "A 90-minute workshop for $99 and a private two-session analysis for $599, for experienced professionals weighing how AI affects their work.");
  assert.match(read("app/services/organizational-assessment/layout.tsx"), /description:\s*"BBTx helps leaders see what is actually happening: organizational assessment covering health, leadership alignment, culture, trust, and AI readiness\."/);
  // "100+ organizations served" is NOT edited here (OPEN-001 / H-005): it stays on the Grant checklist.
  assert.match(read("app/page.tsx"), /100\+ organizations served/);
  assert.match(read("docs/seo-aeo/MANUAL_GATES.md"), /H-005[^\n]*100\+ organizations/);
});
