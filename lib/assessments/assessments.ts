// The assessments section (/assessments and /assessments/<slug>): words, images and commercial details.
//
// STATUS: DRAFT, not published. See lib/assessments/status.ts.
//
// Where the words come from:
// - Grant-approved: the Driving Forces question ("What drives you in an AI-enabled world?", now the first words under the
//   headline) and the "As AI changes the nature of work" paragraph.
// - The Driving Forces page follows driving-forces-page.md. Copy marked [Draft] there
//   needs Grant's approval (draftCopyApproved).
// - BBTx source material (TTI's Basic User Guide and the debrief guides in Grant's Drive folder), rewritten
//   in our own words: the twelve driving forces. No questions, scoring or report text is copied.
// - Already on this site: Grant's role, Personal Assessment & Coaching and its price, and the privacy position.
// - Everything else is proposed wording that Grant has not read.
//
// CONFIRMED by Mel on 2026-12-15 (not yet by Grant in writing): Dr. Grant Tate conducts every assessment debrief
// personally, his designation is "Certified Assessment Specialist", and TTI Success Insights developed the assessment.
// NOT CONFIRMED: fee, number and length of sessions, how long the questionnaire takes, anything beyond the report,
// what happens after payment, the licensing arrangement with TTI and TTI's own credential terms. Nothing on the page
// may say "TTI certified", "partner", "authorized" or "accredited". `engagement` holds the confirmed values. Mel's
// proposals of 2026-12-12 are in `PROPOSED`: the local draft shows them with a dotted underline, and publishing needs
// `termsApproved` (see the test) as well as the engagement fields.

import { ASSESSMENT_INQUIRY } from "../promo/inquiry-labels.ts";
import type { AltKey } from "../seo/image-alt.ts";

export type Engagement = {
  /** As shown to a visitor, for example "$450". */
  fee: string | null;
  /** For example "Two 60-minute sessions". */
  sessions: string | null;
  /** Who runs the debrief and coaching. */
  facilitator: string | null;
  /** How long the questionnaire takes, for example "about 15 minutes". */
  duration: string | null;
  /** Confirmed deliverables beyond the questionnaire, the report and the coaching. */
  extras: readonly string[];
};

/** The A3 and A4 assets' data, as the components read it. */
export type ReportPreviewData = (typeof DRIVING_FORCES)["report"]["preview"];
export type WeekMapData = (typeof DRIVING_FORCES)["week"]["map"];

/** A quotation of Grant's. It is shown to the public only once he has approved it for this use. */
export type Quote = { text: string; by: string; approved: boolean };

/** `missing` names a fact the answer still lacks. It shows as a placeholder in local development only. */
type FaqLink = { label: string; href: string; /** Shown only while the assessments collection page can be seen (lib/assessments/status.ts). */ needs?: "collection" };
type Faq = { question: string; answer: string; lead?: readonly Part[]; missing?: string; links?: readonly FaqLink[] };
/** `schemaDescription` is the Service markup's own line: the same facts as the visible page, without the designation. */
type Seo = { title: string; description: string; og: string; schemaDescription?: string };
type Photo = { src: AltKey; position: string };
/** An image shown as a static asset, with its real size so the page can reserve the space. */
type Visual = { src: AltKey; width: number; height: number; approved: boolean };

/** Set to true when the Gumroad checkout is connected (build step 5): the button then says "Buy the assessment". */
export const CHECKOUT_LIVE: boolean = false;
export const CTA_LABEL = CHECKOUT_LIVE ? "Buy the assessment" : "Ask about the assessment";

/**
 * Terms Mel proposed, waiting for Grant's approval (2026-12-12; the last two on 2026-12-14). The page shows each with
 * a dotted underline in local development only, wherever it appears. Not stated as fact anywhere else.
 */
export const PROPOSED = {
  // $299 (Mel, 2026-12-15; it was $599 on 2026-12-12). The live Personal Assessment & Coaching page sells four areas of
  // assessment and two sessions for $599, so this standalone price and one debrief are what set the two engagements apart.
  fee: "$299",
  duration: "about 15 minutes",
  // One 60-minute private debrief with Grant (Mel, 2026-12-15). It replaces "Individual coaching and interpretation".
  debrief: "One 60-minute private debrief with Grant",
  recommendations: "Practical recommendations for your work",
  // Proposed on 2026-12-12 and not shown since the 2026-12-14 redesign of "What you get". Kept on record so Grant still
  // sees them; none may appear as fact until approved. (The earlier "two private sessions" and "Two private 60-minute
  // sessions online" are gone: the proposal is now one debrief.)
  plan: "written plan",
  summary: "written summary",
  reply: "within one business day",
} as const;
export type ProposedKey = keyof typeof PROPOSED;
/** One run of the section 4 statement: plain, or `{ accent }` for the part set in red. */
export type Phrase = string | { accent: string };
/** A run of copy: plain text, or one of the proposed terms. */
export type Part = string | { term: ProposedKey };
export const partsText = (parts: readonly Part[]) => parts.map((p) => (typeof p === "string" ? p : PROPOSED[p.term])).join("");

const PRIVACY_ANSWER =
  "We’ll discuss how assessment results and personal information will be collected, shared, and used before the engagement begins. Because the engagement involves personal information and potentially third-party assessment platforms, the exact arrangements will be confirmed as part of the service process.";

/** Who conducts the debrief (confirmed by Mel, 2026-12-15). The designation is used as given, and nothing more is claimed. */
export const DEBRIEF = { by: "Dr. Grant Tate", designation: "Certified Assessment Specialist" } as const;
/** The official TTI sample report: a 7-page PDF that TTI publishes for prospective clients. Resolves (HTTP 200) as of 2026-12-15. */
export const TTI_SAMPLE_REPORT = "https://images.ttisi.com/wp-content/uploads/2025/06/12110351/MarketingShortenedReport_12DrivingForces.pdf";

export const DRIVING_FORCES = {
  slug: "driving-forces",
  id: "driving-forces-assessment",
  name: "12 Driving Forces® Assessment & Coaching",
  shortName: "12 Driving Forces",
  inquiry: ASSESSMENT_INQUIRY.drivingForces,

  seo: {
    title: "12 Driving Forces Assessment & Coaching",
    // 147 characters. It leads with the instrument and what it is, names the person who runs the debrief (the page's
    // difference from the free quizzes and from the coaches who rank for the name), and ends on the page's own angle.
    // Chosen over two other versions on 2026-12-15 (docs/seo-aeo/DRIVING_FORCES_SEO_REVIEW_2026-12-15.md, section 9).
    description: "The 12 Driving Forces® motivation assessment with a private debrief by Dr. Grant Tate, Certified Assessment Specialist. For when your work changes.",
    schemaDescription: "The 12 Driving Forces® motivation assessment with a private debrief by Dr. Grant Tate.",
    og: "/assessments/og/driving-forces.jpg",
  } satisfies Seo,

  engagement: { fee: null, sessions: null, facilitator: `${DEBRIEF.by}, ${DEBRIEF.designation}`, duration: null, extras: [] } as Engagement,

  // Copy marked [Draft] in the rework plan. Publishing needs Grant's approval of all of it.
  draftCopyApproved: false,
  // Grant's approval of every term in PROPOSED. Publishing needs it.
  termsApproved: false,
  proposed: PROPOSED,

  // Mel published both pages on 2026-12-15 ("yes, publish both pages and push") with these checks still open. The flags above
  // and below stay false because they record Grant's approval, and he has not given it; nothing here sets one to true. The
  // test in tests/assessments compares this list with the checks that are really open, so it cannot go stale: when a check is
  // met, delete its name here; a new open check fails the test until it is met or Mel waives it by name.
  publishOverride: {
    by: "Mel",
    on: "2026-12-15",
    waives: [
      "engagement.fee",
      "engagement.sessions",
      "engagement.duration",
      "draftCopyApproved",
      "termsApproved",
      "hero.imageApproved",
      "hero.photoConfirmed",
      "included.image.approved",
    ] as readonly string[],
  },

  hero: {
    // [Draft] Mel, 2026-12-15 (after an SEO review): the headline names the instrument, as the pages that rank for it do and as
    // this page's title tag does. Grant's approved question is kept word for word and now opens the line under it, so the
    // page's angle (work changing in an AI-enabled world) is still the first thing said after the name.
    headline: "12 Driving Forces® assessment and coaching",
    question: "What drives you in an AI-enabled world?",
    // Non-breaking spaces keep "Dr. Grant Tate" on one row in the narrow column (1024 to 1279px, phones).
    proposition: "What drives you in an AI-enabled world? A private debrief with Dr.\u00a0Grant\u00a0Tate, for when your work changes.",
    // [Draft] Mel, 2026-12-15: an open booklet on a desk (1122x1402, converted from Mel's PNG, "Driving Forces
    // Assessment Booklet"). It is a staged mockup with invented text on its pages ("Chapter 1", "Understanding What
    // Drives You."), not a real deliverable, and it shows a printed book: clients are not promised one. Replace it, or
    // have Grant approve it, before publishing (then set `imageApproved`).
    photo: { src: "/assessments/driving-forces-hero.webp", position: "50% 50%" } satisfies Photo,
    // The crop on a tablet, where the image is a wide band above the headline, and on a phone (4:3): both keep the two
    // page titles whole ("Driving Forces Assessment" on the left, "Understanding What Drives You." on the right).
    smallPosition: "50% 40%",
    phonePosition: "50% 42%",
    imageApproved: false,
    // The man in glasses (/image5.jpg) is no longer on the page but is still the social card (`seo.og`). Nothing in
    // this repository records who he is, so no name appears with it. Confirm it is Grant, or replace the card, before
    // publishing (then set `photoConfirmed`).
    photoConfirmed: false,
  },

  work: {
    // Grant-approved. Shown on the collection page, no longer on this one.
    lede:
      "As AI changes the nature of work, many professionals are experiencing uncertainty about their roles, the value of their expertise, and their future careers. Understanding what motivates us can be a meaningful first step in navigating these changes.",
    // [Draft] heading and closing line, Mel's wording of 2026-12-12 (the three reader questions are gone).
    heading: "When work changes, experience can start to feel like it counts for less.",
    // Three third-party figures, worded as Mel supplied them. Checked against the pages on 2026-12-12: each number
    // matches its source, but the wording of all three is looser than the source's (see the handoff, "Figures to check").
    figures: [
      {
        value: "52%",
        text: "of U.S. workers are worried about how AI will affect the workplace.",
        source: {
          label: "Pew Research Center, 2025",
          href: "https://www.pewresearch.org/social-trends/2025/02/25/u-s-workers-are-more-worried-than-hopeful-about-future-ai-use-in-the-workplace/",
        },
      },
      {
        value: "19%",
        text: "of workers think AI is likely to eliminate their job within five years.",
        source: {
          label: "Gallup, 2026",
          href: "https://www.gallup.com/workplace/713231/ai-not-reassure-workers-managers-do.aspx",
        },
      },
      {
        value: "10%",
        text: "of workers aged 55 to 64 strongly expect AI to help their job. Among younger workers, it is twice that.",
        source: {
          label: "ADP Research, 2026",
          href: "https://fortune.com/2026/03/25/workers-anxious-scared-insecure-ai-adp-global-survey/",
        },
      },
    ],
    close: "The usual answer is to learn the new tools. That helps, but it is not the whole answer.",
  },

  forces: {
    heading: "Start with what drives you",
    // Definition first, and TTI named as the developer (Mel, 2026-12-15). It sits in the section that explains the six
    // areas, so no separate block was added. The motivations are the subject; behavior is what they influence.
    // One sentence, Mel's own wording: the six areas are what the track under it shows, and FAQ 2 names them. A second sentence
    // ("It looks at six areas, each with two sides.") took the first pair's text 10px past the pinned frame at 1100x720.
    intro:
      "Developed by TTI Success Insights, the 12 Driving Forces® assessment explores the underlying motivations that influence your behavior, decisions and engagement at work.",
    pairs: [
      {
        area: "Knowledge",
        sides: [
          { name: "Instinctive", text: "You learn what the task needs, drawing on experience and instinct." },
          { name: "Intellectual", text: "You want to understand a subject fully, whether or not you need it today." },
        ],
      },
      {
        area: "Utility",
        sides: [
          { name: "Selfless", text: "Finishing the work well is reward enough." },
          { name: "Resourceful", text: "You want practical results and a good return on your time." },
        ],
      },
      {
        area: "Surroundings",
        sides: [
          { name: "Objective", text: "Function comes first, and you can work amid disorder." },
          { name: "Harmonious", text: "Balance and the feel of a place or project matter to you." },
        ],
      },
      {
        area: "Others",
        sides: [
          { name: "Intentional", text: "You help for a purpose and choose where to put the effort." },
          { name: "Altruistic", text: "Being useful to someone is satisfaction enough." },
        ],
      },
      {
        area: "Power",
        sides: [
          { name: "Collaborative", text: "You like contributing in support, without needing the credit." },
          { name: "Commanding", text: "You want influence, recognition and a say in the direction." },
        ],
      },
      {
        area: "Methodologies",
        sides: [
          { name: "Receptive", text: "You look for new approaches and borrow what works." },
          { name: "Structured", text: "You value proven methods and a clear system." },
        ],
      },
    ],
    caveat: "Neither side is better. Your report puts all twelve in your order, from what energizes you most to what matters least.",
    skip: "Skip to what you get",
  },

  report: {
    heading: "See what energizes you, and what wears you down",
    text: "Your report puts the twelve forces in your order and describes what each means for you at work. Before you talk it through, you mark it up: what fits, what does not, and which words you would change.",
    // A3. BBTx's own illustrative page, not TTI's design, no scores. Wording as supplied 2026-12-12.
    preview: {
      label:
        "Illustrative report page with five statements about what drives a person at work, marked up in pencil: one sentence highlighted, the word proven circled, one sentence underlined, and a margin note reading More true since we started using AI tools.",
      head: "Your report",
      title: "What drives you at work",
      // `mark` is how it is marked up. The margin note sits beside the statement at `noteBeside`.
      statements: [
        [{ text: "You are energized by learning, and by understanding a subject well before you act.", mark: "highlight" }],
        [
          { text: "You prefer " },
          { text: "proven", mark: "circle" },
          { text: " methods and a clear plan, and you want to know why something is changing before you change it." },
        ],
        [{ text: "Helping other people succeed gives much of your work its meaning." }],
        [{ text: "You may lose energy when work becomes a run of quick fixes with no time to understand them.", mark: "underline" }],
        [{ text: "Under pressure, you may keep researching when a decision is already needed." }],
      ] as readonly (readonly { text: string; mark?: "highlight" | "circle" | "underline" }[])[],
      note: "More true since we started using AI tools.",
      noteBeside: 3,
    },
  },

  week: {
    heading: "Then connect it to the work that is changing",
    text: "Together, we look at which parts of your work feed your strongest forces, which parts AI is likely to change, and one practical step to take next.",
    // A4. Six generic tasks, each joined to the force it feeds. Wording as supplied 2026-12-12.
    map: {
      title: "Your week, mapped (illustrative example)",
      description:
        "Six tasks from a typical week, each linked to the driving force it feeds. Both tasks that feed Structured, the weekly status report and documenting a process, are likely to change with AI, as is analyzing last quarter's numbers, which feeds Intellectual. Coaching a new supervisor and resolving a customer escalation feed Altruistic, and planning next year's budget feeds Intellectual; none of these is marked.",
      mobileLabel:
        "Six tasks from a typical week, grouped by the driving force each one feeds, with the tasks likely to change with AI marked.",
      heads: ["A week of work", "What it feeds"] as readonly [string, string],
      groups: [
        { force: "Structured", tasks: [{ text: "Weekly status report", ai: true }, { text: "Documenting a process", ai: true }] },
        { force: "Altruistic", tasks: [{ text: "Coaching a new supervisor" }, { text: "Resolving a customer escalation" }] },
        { force: "Intellectual", tasks: [{ text: "Analyzing last quarter’s numbers", ai: true }, { text: "Planning next year’s budget" }] },
      ] as readonly { force: string; tasks: readonly [{ text: string; ai?: boolean }, { text: string; ai?: boolean }] }[],
      keys: { ai: "Likely to change with AI", shrink: "A source of energy that may shrink" },
      caption: "Illustrative example, not a real client.",
    },
  },

  // Section 4 of the page: a statement set in large type (Mel, 2026-12-14). [Draft] for Grant.
  // One sentence set as a paragraph that wraps in rows of nearly the same width, the first row indented (Mel,
  // 2026-12-14: "just the first line have indention, don't overcomplicate"). It was three sentences with full stops;
  // Mel asked whether joining them ("..., and make more ...") reads better, and it does when the paragraph flows:
  // a full stop fell part-way along a row. `{ accent }` is the red run: the last clause, the one that matters.
  // It replaced Grant's pull quote on this page; `coach` below stays for the collection page and for later.
  statement: {
    runs: [
      "Understand what drives you, recognize what brings out your best,",
      { accent: "and make more informed choices about your work." },
    ] as readonly Phrase[],
  },
  coach: {
    // No longer shown on the Driving Forces page (the statement replaced the quotation).
    heading: "The person behind BBTx",
    quote: {
      text: "Give advice judiciously, at the right time, the right way and when others are ready to hear it.",
      by: "Dr. R. Grant Tate, founder of BBTx Consulting",
      // From Grant's unpublished essay (January 2018). Ask before it goes public.
      approved: false,
    } satisfies Quote,
    /** Two short lines, once Grant confirms them. */
    credentials: null as readonly string[] | null,
    link: "About Grant",
    // Used on the collection page.
    paragraphs: [
      "Dr. Grant Tate is the founder of BBTx Consulting, a coach, consultant, and author who helps leaders thrive in complex environments. He wrote Hand on the Shoulder, sharing lessons from his life and career on leadership and personal growth. As a Certified Assessment Specialist, he conducts every assessment debrief himself.",
    ],
  },

  // "What you get" (Mel, 2026-12-14). [Draft] The headline, the description and the offering's name (`name`, above) are
  // draft copy for Grant. The first two inclusions are the assessment and its report; the last two are proposed terms
  // (dotted underline on the local draft). No steps, no session lengths, no response time and no facilitator are
  // stated here: they are unconfirmed, and the old steps live elsewhere on the page if at all.
  included: {
    heading: "More than an assessment report",
    // Grant's part in the offer (Mel, 2026-12-15): the person who reviews the results with you, not an automated report.
    // One sentence of about the original's length: a second sentence about applying the insights made the offer column 160px
    // taller than the picture at 1024px, and the fourth inclusion ("Practical recommendations for your work") says it already.
    description: `A personalized understanding of what motivates you, reviewed with you personally by ${DEBRIEF.by}, a ${DEBRIEF.designation}.`,
    items: [
      ["12 Driving Forces assessment"],
      ["Personalized assessment report"],
      [{ term: "debrief" }],
      [{ term: "recommendations" }],
    ] as readonly (readonly Part[])[],
    // The comprehensive alternative under the offer (Mel, 2026-12-15): the live Personal Assessment & Coaching engagement.
    // Its name, price and link are read from that offering (lib/offerings/offerings.ts), never typed here, so they cannot
    // drift from the live page. The lines below use that page's own words: "four areas" and the three instruments it
    // names (DISC, 12 Driving Forces, the Acumen Capacity Index) and "two private 60-minute coaching sessions". "Workplace
    // Competencies" is NOT named: the live page calls the fourth area "the professional skills you've developed" and
    // says the instruments are confirmed before the engagement begins, so naming it would claim more than that page does.
    // "With Grant" follows Mel's brief; the live page says "a certified assessment specialist" (OPEN-012).
    alternative: {
      offeringSlug: "personal-assessment-coaching",
      // One sentence in place of the lead-in, the name and price, the instrument lines and the sessions line (Mel, 2026-12-15).
      // The engagement's name sits between the two halves in the heavier weight and is read from the live offering. The three
      // instruments are the ones the live page names. No price, session count or facilitator is stated here, so nothing in the
      // block waits for Grant. The two names carry no-break spaces so a line never splits them.
      before: "If you\u2019d like to explore beyond your motivations, our ",
      after:
        " engagement combines 12\u00a0Driving\u00a0Forces\u00ae, DISC, and the Acumen\u00a0Capacity\u00a0Index with personalized coaching to help you better understand how you think, work and interact with others.",
      link: "Explore the complete engagement",
    },
    // The picture beside it. This is an illustrative design mockup Mel supplied on 2026-12-14, NOT a real report: it
    // shows TTI Success Insights' logo, invented scores and a printed booklet, none of which BBTx can claim. It is for
    // the local preview only. Before this page is published, replace it with an authorized, accurate visual (or a
    // corrected illustration), set `approved: true` and update its alt text in lib/seo/image-alt.ts. The page shows no
    // note about this (Mel removed it on 2026-12-15); the publish test is what stops it going live.
    image: {
      src: "/assessments/driving-forces-report-mockup.webp",
      width: 1122,
      height: 1402,
      approved: false,
    } satisfies Visual,
    // The official TTI sample, linked under the picture (Mel, 2026-12-15). It is TTI's own seven-page marketing sample, not
    // the report a client receives, and the line says so. The picture above it is still BBTx's mockup.
    sample: { label: "View a sample assessment report", note: "Official TTI sample, PDF", href: TTI_SAMPLE_REPORT },
    // Not shown since the redesign (a response time is not stated until it is confirmed). Kept so the checkout step
    // (build step 5) can decide where the line after payment goes. Which one applies follows the button (CHECKOUT_LIVE).
    note: {
      ask: ["We’ll reply ", { term: "reply" }, "."] as readonly Part[],
      buy: ["After you pay, you’ll get your questionnaire link by email ", { term: "reply" }, "."] as readonly Part[],
    },
  },

  // The heading over the questions: it names the assessment, so the section reads on its own in search results. [Draft]
  // Non-breaking spaces keep "12 Driving Forces®" on one line.
  faqHeading: "Questions about the 12\u00a0Driving\u00a0Forces® assessment",
  // Eight questions (Mel, 2026-12-15; five before). Answers are 50 words or fewer. Facts about the instrument are TTI's own:
  // its assessment page (updated 3 August 2026) and its seven-page sample report. TTI ranks the twelve forces within a person,
  // and the sample report's "Areas for Awareness" page also shows how a score compares with the rest of the population.
  // Nothing here says the assessment measures AI readiness, predicts success or diagnoses anxiety, and nothing says
  // "TTI certified", "partner" or "authorized". [Draft] for Grant.
  faqs: [
    {
      question: "What is the 12 Driving Forces assessment?",
      answer:
        "It is a motivation assessment developed by TTI Success Insights, from Eduard Spranger’s 1928 work on human values. It looks at why you act, not how you behave or how skilled you are. There is nothing to pass or fail.",
    },
    {
      question: "What are the 12 Driving Forces?",
      answer:
        "Six areas of motivation: Knowledge, Utility, Surroundings, Others, Power and Methodologies. Each has two opposing sides, which makes twelve driving forces. Your report puts all twelve in your order, which makes the strength of each relative to your others. It also shows how your scores compare with the wider population.",
    },
    {
      question: "Who will help me understand my assessment results?",
      answer: `${DEBRIEF.by}, a ${DEBRIEF.designation}, reviews your results with you personally. You go through your report together, including anything you disagree with, and connect what you find to the way your work is changing.`,
      links: [
        { label: "About Dr. Grant Tate", href: "/team/grant" },
        { label: "One-to-one coaching with Dr. Grant Tate", href: "/coaching" },
      ],
    },
    {
      question: "How is it different from DISC?",
      answer: "DISC describes how you tend to behave, such as your pace and the way you communicate. The 12 Driving Forces describes what motivates that behavior. They answer different questions and are often used together.",
    },
    {
      question: "How is this different from Personal Assessment & Coaching?",
      answer:
        "Personal Assessment & Coaching is broader. It looks at how you work with others, what motivates you, how you make judgments and the skills you have developed. This one focuses on what motivates you and how that relates to your changing work.",
      links: [
        { label: "Personal Assessment & Coaching", href: "/offerings/personal-assessment-coaching" },
        { label: "All assessments", href: "/assessments", needs: "collection" },
      ],
    },
    {
      question: "Will it tell me whether AI will replace my job?",
      answer:
        "No. It cannot predict that, and neither can we. The assessment measures motivation. It does not measure AI readiness, diagnose anxiety, predict career success or determine job risk. In your debrief, we connect what drives you to the way your work is changing.",
    },
    {
      question: "How long does it take, and how will I receive my results?",
      lead: ["It takes ", { term: "duration" }, ". "] as readonly Part[],
      answer: "You receive a written report, and we go through it with you. Before the engagement begins, we’ll discuss how your results and personal information will be collected, shared and used.",
    },
    {
      question: "Can my organization arrange this for a team?",
      answer: "You can ask us about it. Tell us about your team, and we will discuss what would be appropriate, including who sees individual results.",
      links: [{ label: "Organizational Assessment & Analysis", href: "/services/organizational-assessment" }],
    },
  ] satisfies Faq[],

  close: {
    text: "Start with the questionnaire.",
    duration: ["It takes ", { term: "duration" }, "."] as readonly Part[],
  },
};

export const COLLECTION = {
  seo: {
    title: "Professional Assessments & Coaching",
    description: "Professional assessments with a person to help you understand them. Start with the 12 Driving Forces assessment and coaching from BBTx.",
    og: "/assessments/og/assessments.jpg",
  } satisfies Seo,

  hero: {
    headline: "Professional assessments, with someone to help you read them.",
    text: "Gain a deeper understanding of how you work, what motivates you, and where you can grow in a changing world.",
    cta: "Explore the assessments",
    photo: { src: "/grantt.jpg", position: "60% 28%" } satisfies Photo,
    caption: "Dr. Grant Tate, founder of BBTx Consulting",
  },

  // Why take an assessment at all, said before any one instrument is.
  value: {
    heading: "More than an assessment report",
    lead: "What you do at work comes from your tendencies, your motives, your judgment, your capabilities and the situation you are in.",
    limit: "An assessment can describe part of this. It cannot tell you what you will do in a particular meeting or a difficult week.",
    practice:
      "So we treat the report as a place to start. We go through it together, including anything you disagree with. Then we connect it to your work and help you choose something practical to try.",
  },

  // The names and one-line descriptions are in catalogue.ts, shared with the menu.
  catalogue: {
    heading: "The assessments",
    intro: "We’re starting with the 12 Driving Forces. The other three are not yet offered individually.",
    drivingForces: {
      detail: "It looks at six areas of motivation, each with two sides, and your report puts all twelve in your order.",
      link: "See the assessment and coaching",
    },
  },

  // The question is Driving Forces' approved headline and `why` its approved opening, reused here.
  feature: {
    includes: "The assessment comes with a written report and coaching to apply it to your work.",
    link: "Learn about the 12 Driving Forces",
  },

  // Personal Assessment & Coaching, kept apart from the single assessments. The summary and fee are
  // that offering's published ones (a test keeps them equal to lib/offerings/offerings.ts). Nothing
  // here says it holds all four assessments: its exact scope is Grant's to confirm.
  coaching: {
    name: "Personal Assessment & Coaching",
    lead: "A wider coaching engagement, separate from the single assessments above.",
    summary: "Professional assessments, two private 60-minute coaching sessions with a certified assessment specialist, and a summary of your results with practical next steps.",
    note: "It has its own fee. Its page sets out what it includes.",
    fee: "$599",
    link: "See Personal Assessment & Coaching",
    href: "/offerings/personal-assessment-coaching",
  },

  person: {
    photo: { src: "/grant.jpg", position: "63% 50%" } satisfies Photo,
    heading: "The person behind BBTx",
  },

  faqs: [
    {
      question: "Which assessment is right for me?",
      answer: "If your question is about what motivates you, especially while work is changing, start with the 12 Driving Forces. If you would like several assessments and coaching in one engagement, look at Personal Assessment & Coaching. If you are not sure, tell us what you are working through.",
    },
    {
      question: "Is this a personality test?",
      answer: "Not in the usual sense. We look at specific things, such as what motivates you, and use the results to talk about your work. We do not treat them as fixed definitions of who you are.",
    },
    { question: "Who sees my results?", answer: PRIVACY_ANSWER },
    {
      question: "Do you work with teams and organizations?",
      answer: "Yes. For a whole organization, start with our Organizational Assessment & Analysis service, or tell us about your team.",
    },
  ] satisfies Faq[],

  close: {
    heading: "Still not sure?",
    text: "Tell us what you are working through. We will point you to the right place, even if that is not an assessment.",
    cta: "Send us a message",
  },
};
