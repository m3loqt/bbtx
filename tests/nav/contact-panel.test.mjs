import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = new URL("../../", import.meta.url).pathname;
const read = (p) => readFileSync(join(ROOT, p), "utf8");
const FORM = "app/components/ContactModal.tsx";
const NAV = "app/components/Nav.tsx";
const CALENDAR = "https://www.calendly.com/granttate";

test("the form offers a way to schedule a conversation: Grant's calendar, in a new tab, with a safe rel", () => {
  const form = read(FORM);
  assert.ok(form.includes(`const SCHEDULE_URL = "${CALENDAR}"`));
  assert.match(form, /href=\{SCHEDULE_URL\}\s+target="_blank"\s+rel="noopener noreferrer"/);
  assert.match(form, /schedule a conversation with us/);
  assert.match(form, /opens in a new tab/, "the new-tab behaviour is announced to screen readers");
  // the same calendar the bar's own button uses
  assert.ok(read(NAV).includes(`href="${CALENDAR}"`));
});

test("the form hangs from the bar: the nav hosts it under the bar, and it is no longer a free-floating overlay", () => {
  const nav = read(NAV);
  assert.equal((nav.match(/<ContactModal\b/g) ?? []).length, 1);
  assert.doesNotMatch(nav, /z-\[250\]/, "the bar no longer needs lifting above a separate overlay");
  // hosted inside the wrapper the mega menus live in, before it closes
  assert.ok(nav.indexOf("<ContactModal") < nav.indexOf("</motion.div>"), "rendered inside the nav's wrapper");
  assert.ok(nav.indexOf("<ContactModal") > nav.indexOf("<MegaPanel"), "after the menus, in the same wrapper");
  const form = read(FORM);
  assert.match(form, /absolute inset-x-0 top-\[calc\(100%-1px\)\]/, "laid 1px over the bar's edge, the bar's full width, like the menus");
  assert.doesNotMatch(form, /fixed inset-0/, "no separate full-screen overlay inside the form itself");
  // the bar treats the open form like an open menu
  assert.match(nav, /const panelOpen = menuOpen \|\| contactOpen/);
  // While a panel is open the card becomes part of a full-width, square bar (Mel, 2026-12-15), so all four corners go.
  assert.match(nav, /borderRadius: panelOpen \? 0 : 8/);
});

test("only one panel is open at a time", () => {
  const nav = read(NAV);
  assert.match(nav, /const openContact = [\s\S]{0,200}setOpenMenu\(null\)/, "opening the form closes a menu");
  assert.match(nav, /loadExplore\(\);[\s\S]{0,200}setContactOpen\(false\)/, "opening a menu closes the form");
  assert.match(nav, /setContactOpen\(false\); setMobileOpen/, "opening the phone menu closes the form");
});

test("keyboard and focus: Escape closes, focus moves in and comes back, Tab stays inside, a dropdown keeps its own Escape", () => {
  const form = read(FORM);
  assert.match(form, /e\.key !== "Escape"/);
  assert.match(form, /\[role="combobox"\]\[aria-expanded="true"\]/, "asks the trigger, not the list element that stays in the page");
  assert.match(form, /input\[name="full_name"\][\s\S]{0,80}\.focus\(/);
  assert.match(form, /returnFocus\.current\?\.focus/);
  assert.match(form, /e\.key !== "Tab"/);
  assert.match(form, /aria-describedby="contact-modal-intro"/);
  assert.match(form, /role="dialog"\s+aria-modal="true"\s+aria-labelledby="contact-modal-title"/);
});

test("every field has a label tied to it", () => {
  const form = read(FORM);
  for (const id of ["contact-name", "contact-inquiry", "contact-email", "contact-message"]) {
    assert.ok(form.includes(`htmlFor="${id}"`), `label for ${id}`);
    assert.ok(form.includes(`id="${id}"`), `field ${id}`);
  }
});

test("what the form does with a message is unchanged: same endpoint, honeypot, and no personal data in analytics", () => {
  const form = read(FORM);
  assert.match(form, /fetch\("\/api\/contact"/);
  assert.match(form, /name="website"[\s\S]{0,200}tabIndex=\{-1\}/);
  const call = form.match(/trackEvent\("generate_lead", \{([\s\S]*?)\}\)/);
  assert.ok(call, "lead event is still sent");
  assert.deepEqual([...call[1].matchAll(/(\w+):/g)].map((m) => m[1]).sort(), ["inquiry_type", "lead_source"]);
  assert.ok(form.indexOf("setIsSuccess(true)") < form.indexOf('trackEvent("generate_lead"'), "only after the server accepted it");
});

test("small text in the bar's panels is dark enough to read (no #888 labels)", () => {
  assert.doesNotMatch(read(NAV), /text-\[#888888?\]/);
  assert.doesNotMatch(read(FORM), /text-\[#888888?\]/);
});

test("layout: as wide as the bar, two columns on a desktop (introduction and contact left, form right), one column below", () => {
  const form = read(FORM);
  assert.doesNotMatch(form, /max-w-\[(640|920)px\]/, "not narrowed: the panel is the bar's width");
  assert.match(form, /lg:grid lg:grid-cols-\[minmax\(0,1fr\)_minmax\(0,2fr\)\]/, "two columns from desktop width");
  // left column: heading, a short introduction, then email and phone; right column: the form
  const order = ["Send us a message", 'id="contact-modal-intro"', "CONTACT_EMAIL}", "CONTACT_PHONE}", "<form"].map((s) => form.indexOf(s));
  assert.ok(order.every((n) => n > 0) && order.every((n, i) => i === 0 || n > order[i - 1]), `in order: ${order}`);
  assert.match(form, /Tell us a little about what you&apos;re working on, and Grant will be in touch shortly\./);
});

test("the form is arranged name + email, then the topic, then the message", () => {
  const form = read(FORM);
  assert.match(form, /<form onSubmit=\{onSubmit\} className="grid gap-4 sm:grid-cols-2">/);
  const at = ["contact-name", "contact-email", "contact-inquiry", "contact-message"].map((id) => form.indexOf(`htmlFor="${id}"`));
  assert.ok(at.every((n, i) => n > 0 && (i === 0 || n > at[i - 1])), `source order ${at}`);
  // the topic and the message take the full width; name and email share a row
  assert.equal((form.match(/space-y-1\.5 sm:col-span-2/g) ?? []).length, 2);
});

test("every control looks the same: 56px, one padding, radius and fill, dropdown included; message about 150px", () => {
  const form = read(FORM);
  const look = form.match(/const FIELD_LOOK =\s*"([^"]+)"/)[1];
  assert.match(look, /rounded-lg/);
  assert.match(look, /bg-\[#f6f6f6\]/);
  assert.match(look, /px-4/);
  assert.match(form, /const INPUT = `\$\{FIELD_LOOK\} h-14`/, "56px = h-14");
  // the dropdown's own data-[size=default]:h-8 beats a plain height class, so it is overridden at the same specificity
  assert.match(form, /const SELECT = `\$\{FIELD_LOOK\} h-14 w-full min-w-0 data-\[size=default\]:h-14`/);
  assert.match(read("components/ui/select.tsx"), /data-\[size=default\]:h-8/, "(this is what the override is for)");
  assert.equal((form.match(/className=\{INPUT\}/g) ?? []).length, 2, "name and email");
  assert.match(form, /className=\{SELECT\}/);
  assert.match(form, /const TEXTAREA = `\$\{FIELD_LOOK\} field-sizing-fixed h-\[150px\] min-h-\[150px\] resize-none/, "140–160px, fixed");
  assert.match(form, /text-base md:text-\[15px\]/, "16px on a phone so iOS does not zoom in");
});

test("Close is an X at the top right, not a text button", () => {
  const form = read(FORM);
  assert.match(form, /aria-label="Close contact form"/);
  assert.match(form, /absolute right-2 top-2/);
  assert.match(form, /<X className=/);
  assert.doesNotMatch(form, />\s*Close\s*</, "no text Close button");
});

test("opening the phone menu while scrolled down does not slide the bar up from the bottom of the page (Mel, 2026-12-15)", () => {
  const nav = read(NAV);
  // The menu freezes the body, which sets the scroll position back to 0. Framer Motion adds the page scroll to every
  // `layout` box, so the bar's page position seemed to change by the whole scroll distance and it animated up from the
  // bottom of the page. A fixed motion element with `layoutScroll` is a scroll root, so the bar is measured in the window.
  assert.match(nav, /className=\{`fixed left-0 right-0 top-0 z-50 w-full /);
  assert.equal((nav.match(/<motion\.div\s+layoutScroll\b/g) ?? []).length, 1);
  // The wrapper is closed by a matching tag, and the bar inside it still uses `layout` for its own morph.
  assert.match(nav, /<\/motion\.div>\s*\);\s*\}\s*$/);
  assert.match(nav, /<motion\.header\s+layout\b/);
});

// Closed, the bar is the floating card it always was. While a menu or the contact form is open it becomes a full-width bar flush
// with the top of the window (Mel, 2026-12-15: "initial is still floating style like before, only expanded if a dropdown was
// clicked"). The menus carry no icons ("remove the icons").
test("closed, the bar is the floating card: a gap above it and at the sides, rounded, its own width", () => {
  const nav = read(NAV);
  assert.match(nav, /fixed left-0 right-0 top-0 z-50 w-full px-3 sm:px-6 lg:px-8 /, "the side gaps are always there");
  assert.match(nav, /panelOpen \? "pt-0" : "pt-2\.5 sm:pt-\[18px\]"/, "the gap above closes only while a panel is open");
  // One width at every scroll position (Mel, 2026-12-15: remove the shrink on scroll): the 1280px the bar has over a hero.
  assert.doesNotMatch(nav, /maxWidth: overHero|1160/, "the bar does not change width when the page scrolls");
  assert.match(nav, /className="mx-auto max-w-\[1280px\]"/);
  assert.match(nav, /xl:absolute xl:left-1\/2 xl:-translate-x-1\/2 xl:gap-8/, "the links are in one place at every scroll position, not only over a hero");
  assert.doesNotMatch(nav, /overHero \? "absolute/);
  assert.match(nav, /className=\{`flex items-center justify-between gap-3 rounded-lg border px-2\.5 py-2 sm:gap-6 sm:px-4 sm:py-3\.5 lg:gap-8 lg:px-5 /);
});

test("open, a full-width white bar with a rule under it appears behind the card, from the very top, and the card loses its corners and border", () => {
  const nav = read(NAV);
  assert.match(nav, /animate=\{\{ opacity: panelOpen \? 1 : 0 \}\}/);
  assert.match(nav, /pointer-events-none absolute inset-0 z-\[-5\] border-b border-black\/\[0\.06\] bg-white/);
  assert.match(nav, /borderColor: navTransparent \|\| panelOpen \? "rgba\(255,255,255,0\)" : "rgba\(0,0,0,0\.06\)"/);
  assert.match(nav, /\{ "--navw": "1280px" \} as CSSProperties/, "the card's width is handed to the panels");
  assert.match(nav, /motion-reduce:transition-none/);
});

test("the menus and the contact panel are as wide as the window, square, with their content kept to the card's width and side gaps", () => {
  const nav = read(NAV);
  const form = read(FORM);
  const column = /mx-auto w-\[calc\(100%-1\.5rem\)\] max-w-\[var\(--navw,1280px\)\] sm:w-\[calc\(100%-3rem\)\] lg:w-\[calc\(100%-4rem\)\]/;
  for (const [name, src] of [["menus", nav], ["contact panel", form]]) {
    assert.match(src, /absolute inset-x-0 top-\[calc\(100%-1px\)\]/, name);
    assert.doesNotMatch(src, /rounded-b-lg border border-t-0/, `${name}: no corners and no side borders`);
    assert.match(src, /border-b border-black\/\[0\.06\] bg-white shadow-\[0_22px_44px_rgba\(0,0,0,0\.10\)\]/, name);
    assert.match(src, column, `${name}: content in the card's column`);
  }
  assert.match(form, /relative mx-auto w-\[calc\(100%-1\.5rem\)\]/, "the close button is placed against that column, not the window edge");
  // The panels are placed against the full-width wrapper, so neither wrapper between is `relative`.
  assert.doesNotMatch(nav, /ref=\{navRef\}[\s\S]{0,400}className="relative/);
});

test("the menu items have no icons: a title and a description", () => {
  const nav = read(NAV);
  assert.doesNotMatch(nav, /type LucideIcon|ASSESSMENT_ICONS/);
  assert.match(nav, /type DropdownItem = \{ title: string; description: string; href\?: string \};/);
  assert.match(nav, /^import \{ ArrowRight \} from "lucide-react";/m);
  assert.doesNotMatch(nav, /^\s+Icon: [A-Za-z]+,$/m, "no menu item is given an icon");
  const item = nav.slice(nav.indexOf("function MenuItem"), nav.indexOf("\n}\n", nav.indexOf("function MenuItem")));
  assert.doesNotMatch(item, /Icon/, "no menu item draws one (the phone menu's social glyphs are a separate thing)");
});

// Larger type in the bar and its menus (Mel, 2026-12-15: "increase the font size a bit, especially of the navs").
test("the bar's type is larger: links 17px (15px between 1024 and 1279px), the button 16px, the wordmark 20px from 1280px", () => {
  const nav = read(NAV);
  assert.match(nav, /rounded-sm text-\[17px\] font-normal \$\{TIGHT \? "lg:max-xl:text-\[15px\]" : ""\}/);
  assert.match(nav, /px-4 py-2\.5 text-\[16px\] font-medium hover:opacity-95 lg:flex/);
  assert.match(nav, /text-sm font-bold tracking-normal sm:text-base lg:text-lg xl:text-xl/);
});

test("the menus' type is larger: titles 17px and descriptions 15px from 1280px, one step smaller below that", () => {
  const nav = read(NAV);
  assert.match(nav, /text-\[16px\] font-medium leading-snug text-\[#111111\] xl:text-\[17px\]">\{item\.title\}/);
  assert.equal((nav.match(/text-balance text-\[14px\] leading-relaxed text-\[#666666\] xl:text-\[15px\]/g) ?? []).length, 2);
  assert.match(nav, /rounded-sm text-\[14px\] text-\[#333333\] underline-offset-4 .*focus-visible:outline-\[#ca3726\] xl:text-\[15px\]"/, "the footer links");
  assert.doesNotMatch(nav, /text-\[13\.5px\]/, "no menu text is left at the old size");
});

test("the footer row of each menu has room at the sides and between its links from 1280px, and its links keep their focus ring", () => {
  const nav = read(NAV);
  // Mel, 2026-12-15: "this part feels cramped, increase padding x". The row and the grid above it get the same extra, so the
  // "All services" link lines up with the item titles and the last link with the card's right edge.
  assert.match(nav, /border-t border-black\/\[0\.07\] px-4 py-3 xl:px-7">/);
  assert.match(nav, /gap-x-9 px-9 pb-6 pt-4 xl:px-12 /);
  assert.match(nav, /className="flex flex-wrap items-center gap-x-5 gap-y-1\.5 xl:gap-x-8"/);
  // A size class once landed in the middle of "focus-visible:outline-2", which silently dropped the red focus ring.
  assert.doesNotMatch(nav, /focus-visible [a-z:]+\[[^\]]*\]:outline/);
  assert.match(nav, /text-\[#111111\] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-\[#ca3726\] xl:text-\[15px\]"/, "the All services link");
});

test('"Coming soon" is a pill by the assessment name, in the menu and in the phone menu', () => {
  const nav = read(NAV);
  // Mel, 2026-12-15: "put the coming soon in a pill placed on the right of the name". It was a line under the description.
  // In the one-row Assessments menu (2026-12-16) the columns are too narrow for both, so the pill sits under the name.
  assert.match(nav, /<span className=\{stacked \? "flex flex-col items-start gap-y-1\.5" : "flex flex-wrap items-center gap-x-3 gap-y-1\.5"\}>\s*<span className="text-\[16px\] font-medium leading-snug text-\[#666666\] xl:text-\[17px\]">\{item\.title\}<\/span>\s*<span className="rounded-full bg-\[#f0f0f0\] px-2\.5 py-0\.5 text-\[13px\] font-medium leading-4 text-\[#666666\]">\{COMING_SOON\}<\/span>/);
  assert.doesNotMatch(nav, /mt-2 block font-medium">\{COMING_SOON\}/, "no longer a line under the description");
  assert.match(nav, /shrink-0 rounded-full bg-white\/10 px-2\.5 py-0\.5 text-xs font-medium text-white\/60">\{COMING_SOON\}/, "the phone menu's label is a pill too");
  assert.equal((nav.match(/\{COMING_SOON\}/g) ?? []).length, 2, "it appears in the menu and in the phone menu only");
});

