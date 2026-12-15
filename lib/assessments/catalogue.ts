// The four assessments as the menu and the collection page name them. Kept tiny and apart from
// assessments.ts (all the page words) because the nav loads on every page.
//
// An entry with a `path` has a page. An entry without one is "Coming soon": it has no page and no
// link, and is never described as something a visitor can buy.

export type CatalogueEntry = {
  slug: "driving-forces" | "disc" | "acumen" | "workplace-competencies";
  name: string;
  /** The short line on the collection page. */
  summary: string;
  /** The fuller line in the desktop menu. */
  menuText: string;
  path?: string;
};

export const ASSESSMENT_CATALOGUE: readonly CatalogueEntry[] = [
  { slug: "driving-forces", name: "12 Driving Forces®", summary: "Understand what motivates you.", menuText: "Discover what motivates you at work and explore how to stay engaged in an AI-enabled workplace.", path: "/assessments/driving-forces" },
  { slug: "disc", name: "DISC", summary: "Understand your behavioral tendencies and communication preferences.", menuText: "Understand your behavioral tendencies and communication style to work more effectively with colleagues, clients, and teams." },
  { slug: "acumen", name: "Acumen Capacity Index", summary: "Explore how you evaluate situations and make judgments.", menuText: "Understand how you evaluate people, tasks, and systems, and explore opportunities to strengthen your professional judgment." },
  { slug: "workplace-competencies", name: "Workplace Competencies", summary: "Explore your professional capabilities and development opportunities.", menuText: "Explore your professional strengths and identify development opportunities to build skills that support your career goals." },
];

export const COMING_SOON = "Coming soon";

/** The right-hand panel of the Assessments menu. A test keeps it equal to the Driving Forces page. */
export const ASSESSMENT_MENU_FEATURE = {
  question: "What drives you in an AI-enabled world?",
  title: "12 Driving Forces® Assessment & Coaching",
  href: "/assessments/driving-forces",
  cta: "See the assessment",
} as const;
