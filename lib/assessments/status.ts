// Which assessment pages the public can see. Kept tiny: the nav and footer load it on every page.
//
// A "draft" page exists only in local development (npm run dev) or in a build made with
// NEXT_PUBLIC_SHOW_DRAFTS=1. Everywhere else it is a 404 with no nav, footer, sitemap, cross-link or
// contact-form entry. Publish by changing the status here, after the checks listed in
// docs/offerings/assessments-handoff.md. The collection page cannot be published before Driving Forces.
//
// 2026-12-15: both pages were PUBLISHED by Mel's decision ("yes, publish both pages and push") while several of those checks
// were still open. The open ones are named in DRIVING_FORCES.publishOverride (lib/assessments/assessments.ts), and
// tests/assessments fails if the list and the real state of the checks ever differ.

export type PublicationStatus = "draft" | "published";

export const ASSESSMENT_STATUS: { collection: PublicationStatus; drivingForces: PublicationStatus } = {
  collection: "published",
  drivingForces: "published",
};

const SHOW_DRAFTS = process.env.NODE_ENV === "development" || process.env.NEXT_PUBLIC_SHOW_DRAFTS === "1";

/** Notes about details nobody has confirmed yet. Local development only, never in a build. */
export const SHOW_PLACEHOLDERS = process.env.NODE_ENV === "development";

export const isVisible = (status: PublicationStatus) => status === "published" || SHOW_DRAFTS;

export const SHOW_ASSESSMENTS = isVisible(ASSESSMENT_STATUS.collection);
export const SHOW_DRIVING_FORCES = isVisible(ASSESSMENT_STATUS.drivingForces);
