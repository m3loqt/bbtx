// The grid and type roles from DESIGN.md, shared by the nav, the footer and the pages built on them.
// Kept to plain class strings: the nav loads on every page.

/** One container for everything: 1096px of content, 20px side margins on a phone, 32px from tablet up. */
export const CONTAINER = "mx-auto w-full max-w-[1160px] px-5 sm:px-8";

/**
 * The Driving Forces page's container (Mel, 2026-12-15): the nav's own edges in its initial state, from the logo's
 * left edge to the Schedule button's right edge. Measured, not assumed: 1238px of content from 1344px up, then the
 * nav's page margin plus its padding and border, which are 53px from 1024px, 41px from 640px and 23px on a phone.
 * The collection page still uses CONTAINER (1096px).
 */
export const WIDE =
  "w-full px-[max(23px,calc((100%_-_1238px)_/_2))] sm:px-[max(41px,calc((100%_-_1238px)_/_2))] lg:px-[max(53px,calc((100%_-_1238px)_/_2))]";

/** 4 columns on a phone, 6 on a tablet, 12 on a desktop, 24px gutter. */
export const GRID = "grid grid-cols-4 gap-x-6 md:grid-cols-6 lg:grid-cols-12";

/** The space between two sections is 128 on a desktop, 96 on a tablet, 64 on a phone. Each section holds half on each side. */
export const SECTION = "py-8 md:py-12 lg:py-16";
/** Every block of the Driving Forces page is at least one screen tall. `svh` is the height with a phone's toolbars showing. */
export const SCREEN = "min-h-svh";

/** Keeps running text under 70 characters a line. The sans has a wide "0", so 66ch would run to about 85. */
export const MEASURE = "max-w-[50ch]";
/** The Driving Forces questions' answers (Mel, 2026-12-15: "increase answer text container width"). About 85 characters a line, past the 70 that DESIGN.md asks for. */
export const MEASURE_WIDE = "max-w-[66ch]";

/** The six sizes. Values are in app/globals.css. */
export const STEP = {
  h1: "text-[length:var(--step-6)] leading-[1.06] tracking-[-0.015em]",
  h2: "text-[length:var(--step-4)] leading-[1.1] tracking-[-0.015em]",
  force: "text-[length:var(--step-3)] leading-[1.1] tracking-[-0.015em]",
  lead: "text-[length:var(--step-1)] leading-[1.35]",
  quote: "text-[length:var(--step-3)] leading-[1.25] tracking-[-0.015em]",
  body: "text-[length:var(--step-0)] leading-normal",
  small: "text-[length:var(--step--1)] leading-normal",
} as const;

export const INK = "text-[#111111]";
export const GREY = "text-[#555555]";

/** Red is for the primary action and this ring, nothing else. */
export const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ca3726]";

/** A text link: underlined, no arrow. */
export const TEXT_LINK = `underline decoration-current/35 underline-offset-4 transition-colors hover:decoration-current ${FOCUS}`;
