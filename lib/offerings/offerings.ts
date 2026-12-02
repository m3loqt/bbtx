// The four offering pages (/offerings/<slug>): all of their words, prices and image choices in one place.
// The copy is as supplied, with two typos corrected ("at wk" and "ratherxplore"). Internal editorial
// notes that came with it are not page copy and are not here.
//
// STATUS: all four pages are live (the 2026-12-01 conversion pass, main at 85e7d07), and Grant has not proofread them. This
// file also carries the 2026-12-02 revisions from Mel's brief after his latest meeting with Grant, released on 2026-12-02 (the
// release commit is in git log). Anything not listed below is still existing site copy or proposed
// wording, NOT Grant-verified. docs/offerings/grant-meeting-update-2026-12-02.md lists every change, the promises that still
// need Grant's decision, and the open questions. None of that is on the pages.
//
// Confirmed in the meeting, and now on the pages (released 2026-12-02):
// - Digital Twin Assessment: two 60-minute sessions; by the end of the second the client can have their own INITIAL Digital
//   Twin; Dr. Grant Tate personally reviews and finalizes the findings before they are shared. The page already promised "a
//   written summary of our findings" (the original page did too). That commitment is PRESERVED, not extended, and flagged:
//   Grant still has to say whether the findings arrive separately or as part of the initial Twin. The Digital Twin Snapshot is
//   named in full when compared, and carries NO price and is NOT called "free": who gets complimentary access is unclear
//   (production runs it in event mode; see the test).
// - Personal Assessment & Coaching: two private, 60-minute coaching sessions with a certified assessment specialist; four
//   assessment areas in plain language; ONE buyer-facing line for the summary of results and the practical next steps; an
//   outline of follow-up coaching is included in the $599, and further sessions are optional and booked separately. NOT
//   confirmed, so NOT stated: that Grant leads either session or signs off on a summary, the name of the fourth instrument,
//   that four separate reports are delivered, that all assessment fees are covered, or how the AI Guide uses the results. The
//   AI Guide stays "intended", never available.
// - AI Workflow Design & Coaching: rewritten around the client's whole job, responsibilities and the strengths people rely on
//   them for; two private, 60-minute working sessions; the top button reads "Talk to us" (`topLabel`). The previously published
//   "written action plan" is RESTORED as one short inclusion, pending Grant's decision on what it contains. NOT confirmed, so
//   NOT promised: that the client tests an AI-assisted task with us during the engagement. The page can say we identify
//   a place to use AI; it never says we test it together. The earlier "plan to test" wording stays out.
// - Staying Relevant in an AI-Driven World: headline "Make your expertise count in an AI-driven world."; the $99 workshop is
//   per participant, 90 minutes, online, on WORKSHOP_WHEN, with a guided exercise and a personal action plan to take back to
//   work. The $599 Personal Relevance Analysis keeps its published terms (two 90-minute sessions and a written professional
//   positioning plan). The line describing what that plan contains ("where to focus, what to develop, how to communicate the
//   value you bring") was introduced in the 2026-12-01 draft, not the page published on 2026-11-27, so it was REMOVED. NOT
//   established, so NOT added: what the plan contains, and whether the analysis can be booked without the workshop.
//   Registration is still not operational: both buttons are inquiries and the page says an inquiry does not reserve a place.
//   The lead popup graphic was re-set to the same headline on 2026-12-02 (see lib/promo/engagements.ts).
//
// Openings were tightened on 2026-12-02: where two paragraphs said the same thing (the session format, or what you get), they
// were combined, keeping the strongest concrete detail of each.
//
// Earlier passes: the About Dr. Grant Tate card (one approved sentence, not a statement that he leads the sessions), the strips
// under the hero, and the removal of the red closing band from every offering.

import type { AltKey } from "../seo/image-alt.ts";
import { ENGAGEMENT_INQUIRY, type EngagementInquiry } from "../promo/inquiry-labels.ts";

export type HeroImage = Extract<AltKey, `/offerings/${string}`>;

export type OfferingCta = {
  /** Button text; the arrow is drawn, not typed. */
  label: string;
  /** Optional different text for the button in the strip under the hero (standard layout). The closing button uses `label`. */
  topLabel?: string;
  /** Opens the contact form with this inquiry type pre-selected. An inquiry, not a booking or payment. */
  inquiry: EngagementInquiry;
  /** A short line shown under the button: what sending it does and does not do. */
  note?: string;
};

export type Step = { title: string; text: string };

/** A list line: plain text, or a short title with one sentence under it. */
export type ListItem = string | { title: string; text: string };

export type Fee = { label?: string; amount: string; note?: string };

export type Faq = { question: string; answer: string };

type Common = {
  slug: string;
  /** Stable id used in analytics. Never shown. */
  id: string;
  name: string;
  eyebrow: string;
  tagline: string;
  /** 70 to 155 characters, used for search results and link previews. */
  metaDescription: string;
  hero: { image: HeroImage; position: string; og: string };
  intro: readonly string[];
  /** Five questions shown near the bottom of the page, before the final button. Copy still needs Grant's approval. */
  faqs: readonly Faq[];
};

export type StandardOffering = Common & {
  layout: "standard";
  /** Situations where this helps, shown before "What's Included". Optional. */
  fit?: { heading: string; items: readonly ListItem[] };
  /**
   * When set, the price, this line and the button also appear in a strip right under the hero, so a
   * visitor sees what it costs and how to start without scrolling. The closing price and button stay.
   */
  offerSummary?: string;
  included: readonly ListItem[];
  /** One plain sentence under the included list. */
  includedNote?: string;
  /** The process, as paragraphs. Use `steps` instead for a numbered list; one of the two is shown. */
  how?: readonly string[];
  steps?: readonly Step[];
  fee: Fee;
  /** A short scope line under the closing price. */
  closingSummary?: string;
  cta: OfferingCta;
  /** A lower-commitment next step, shown under the closing button. */
  related?: { text: string; label: string; href: string };
  /**
   * Shows the "About Dr. Grant Tate" card (his published photo and bio from app/team/team-data.ts) before the
   * price. It says who is behind BBTx; it does not say he leads these sessions, which Grant has not confirmed.
   */
  aboutGrant?: true;
  /**
   * Shows the site's closing call-to-action section (the homepage one, word for word) after the FAQ and above
   * the footer. Its message button opens the contact form on this engagement. No offering uses it at present: it was
   * removed from Digital Twin (at Mel's request, 2026-12-01), so every page ends with its own price row, button and note.
   */
  closing?: true;
};

export type WorkshopOffering = Common & {
  layout: "workshop";
  /**
   * The two options, named in a strip right under the hero, each with its price and its own button, so a visitor
   * sees both before scrolling. The closing price and button of each part stay.
   */
  strip: {
    workshop: { label: string; summary: string };
    private: { label: string; summary: string };
    /** One line under the strip: what sending a request does. */
    note: string;
  };
  /** Shows the "About Dr. Grant Tate" card above the workshop price (same card as the other pages). */
  aboutGrant?: true;
  workshop: {
    heading: string;
    paragraphs: readonly string[];
    coverHeading: string;
    cover: readonly string[];
    closing: string;
    fee: Fee;
    cta: OfferingCta;
  };
  private: {
    kicker: string;
    heading: string;
    paragraphs: readonly string[];
    included: readonly ListItem[];
    closing: string;
    fee: Fee;
    cta: OfferingCta;
  };
};

export type Offering = StandardOffering | WorkshopOffering;

const EYEBROW = "BBTx CONSULTING / FOCUSED ENGAGEMENT";
// The note under the buttons on the pages built in this program (supplied by Mel).
const REQUEST_NOTE = "Tell us what you’d like to explore. We’ll get back to you to discuss the next steps.";
// The workshop date and time, from Mel's latest meeting with Grant (his brief of 2026-12-02). If either changes, change this one
// line. Registration is not operational, so the button stays an inquiry and the page says an inquiry does not reserve a place.
// Non-breaking spaces keep the date and time from splitting across two lines.
const WORKSHOP_WHEN = "February\u00A018,\u00A02027, at 11:00\u00A0AM\u00A0ET";

export const OFFERINGS: readonly [StandardOffering, StandardOffering, StandardOffering, WorkshopOffering] = [
  {
    layout: "standard",
    slug: "digital-twin-assessment",
    id: "digital-twin-assessment",
    name: "Digital Twin Assessment",
    eyebrow: EYEBROW,
    tagline: "See your organization more clearly.",
    metaDescription:
      "A focused Digital Twin Assessment: two 60-minute sessions to build an initial Digital Twin of your organization and explore one question. $599.",
    hero: { image: "/offerings/digital-twin-assessment.webp", position: "50% 42%", og: "/offerings/og/digital-twin-assessment.jpg" },
    // Mel's opening direction (2026-12-02) is combined with the existing "We help you look at those connections..." paragraph, because
    // both said what the two sessions do. The existing hook paragraph follows. The existing third paragraph (the key-customer option)
    // said what the third "When This Helps" item and the third FAQ already say, so it is not repeated here.
    intro: [
      "Bring us one question you’ve been trying to answer about your organization. Over two 60-minute sessions, we’ll work with you to build an initial Digital Twin and use it to explore that question, looking at how the important parts of your organization fit together, where things may be getting in the way, and what deserves a closer look.",
      "When something isn’t working in a business, the cause isn’t always where the problem shows up. A customer issue may be connected to an internal process, or a recurring operational problem may have more to do with how decisions are made than with the people doing the work.",
    ],
    faqs: [
      // The first five are the existing FAQs (reordered so the price question comes second). The last three are new.
      { question: "What is an Organizational Digital Twin?", answer:
        "An Organizational Digital Twin is a way of examining how the different parts of a business work together. Rather than looking at departments, processes, and decisions in isolation, we use available information to understand how they’re connected and where those connections may be affecting performance." },
      { question: "What do we receive from the $599 assessment?", answer:
        "The engagement includes two private, 60-minute sessions. By the end of the second, you can have your own initial Digital Twin. Dr. Grant Tate personally reviews and finalizes the findings before we share them with you, and we provide a written summary of our findings and recommended priorities. This is an initial Digital Twin, designed to help you understand where to focus, rather than a complete, continuously maintained system." },
      { question: "What can a Digital Twin Assessment help us understand?", answer:
        "It can help us investigate recurring problems, operational bottlenecks, unclear responsibilities, and decisions that seem to produce unexpected results. We’ll look at the evidence available, identify patterns worth examining, and help you determine where further attention could make the most difference." },
      { question: "Can we assess a key customer instead of our own organization?", answer:
        "Yes. We can focus on your organization or a key customer relationship, depending on what you’re trying to understand. For a customer assessment, we’ll work with information you have permission to share and identify where additional knowledge would help complete the picture." },
      { question: "What information do we need to provide?", answer:
        "We’ll start with a conversation about the questions you’re trying to answer. Depending on the situation, we may ask for relevant business documents, process information, or other background materials. You don’t need to have everything perfectly organized before we begin." },
      { question: "How is this different from the Digital Twin Snapshot?", answer:
        "The Digital Twin Snapshot gives you an initial perspective based on publicly available information about your organization. The assessment adds two private working sessions, your own business context, a review of the documents and information you share, and an initial Digital Twin of your own, with findings that Dr. Grant Tate personally reviews and finalizes. We also provide a written summary of findings and recommended next steps." },
      { question: "How is our business information handled?", answer:
        "We’ll discuss what information is needed and how it should be shared before the assessment begins. We focus on information relevant to the agreed scope. Any confidentiality arrangements or handling requirements should be confirmed before sensitive materials are provided." },
      { question: "What happens after I request the assessment?", answer:
        "You tell us what you’d like to explore through the contact form, with this assessment already selected. We’ll get back to you to discuss the next steps, including the questions you want answered and the information we would need." },
    ],
    // The outcome sits next to the price: what the client can have by the end of the second session (confirmed 2026-12-02).
    offerSummary: "Two private, 60-minute sessions. By the end of the second, you can have an initial Digital Twin of your own organization.",
    fit: {
      heading: "Is This the Right Starting Point?",
      items: [
        "A recurring problem or bottleneck whose real cause isn’t clear",
        "Responsibilities or decisions that seem unclear, or that keep producing unexpected results",
        "A key customer relationship you want to understand better",
      ],
    },
    included: [
      "Two private, 60-minute working sessions",
      "Your own initial Digital Twin, which you can have by the end of the second session",
      "A clearer picture of the situation, built from the business information and documents you share",
      "The important relationships and patterns we found, and where things may be getting in the way",
      "Findings that Dr. Grant Tate personally reviews and finalizes before we share them with you",
      // EXISTING commitment, preserved pending Grant: the written summary was promised before this pass (see the status note above).
      "A written summary of our findings, including what the evidence supports and what still needs to be verified",
      "Recommended priorities and next steps",
    ],
    includedNote: "This is an initial assessment designed to help you understand where to focus. The Digital Twin is an initial one, not a complete, continuously maintained system.",
    steps: [
      { title: "Start with your question", text: "We begin with a conversation about your organization and what you’d most like to understand." },
      { title: "Review the information", text: "We review the information you share through our Digital Twin framework, looking for important patterns and connections, and use it to build your initial Digital Twin. We focus on the areas most relevant to your question." },
      { title: "Talk through what it suggests", text: "By the end of the second session, you can have your own initial Digital Twin. We talk through what it suggests and where to focus next. Dr. Grant Tate personally reviews and finalizes the findings before we share them with you, and you receive the written summary." },
    ],
    fee: { amount: "$599" },
    cta: {
      label: "Request the Assessment",
      inquiry: ENGAGEMENT_INQUIRY.digitalTwin,
      note: "Tell us what you’d like to explore. We’ll get back to you to discuss the next steps.",
    },
    aboutGrant: true,
    // Not called "free": production still shows the Snapshot in event mode (see tests/offerings).
    related: {
      text: "Want a first look before you decide? Enter your website address and the Digital Twin Snapshot shows what your public information suggests about your positioning, visible strengths and possible blind spots.",
      label: "Try the Digital Twin Snapshot",
      href: "/digital-twin-snapshot",
    },
  },
  {
    layout: "standard",
    slug: "personal-assessment-coaching",
    id: "personal-assessment-coaching",
    name: "Personal Assessment & Coaching",
    eyebrow: EYEBROW,
    tagline: "A clearer sense of your strengths, focus, and next steps.",
    metaDescription:
      "Professional assessments, two private 60-minute coaching sessions with a certified assessment specialist, and practical next steps. $599.",
    hero: { image: "/offerings/personal-assessment-coaching.webp", position: "55% 55%", og: "/offerings/og/personal-assessment-coaching.jpg" },
    intro: [
      "Most of us have a reasonable idea of what we’re good at. What’s harder to see is how our habits, preferences, and ways of thinking affect the decisions we make and the people we work with. An outside perspective can help.",
      "We use professional assessments to look at four areas: how you tend to work with others, what motivates you, how you make judgments, and the professional skills you’ve developed. You’ll have two private coaching sessions with a certified assessment specialist. In each 60-minute conversation, we’ll connect your results to real situations at work and help you choose what you’d like to develop next.",
    ],
    faqs: [
      { question: "Who is Personal Assessment & Coaching for?", answer:
        "We work with professionals, managers, consultants, and leaders who want to better understand how they approach their work, make decisions, and interact with others. You don’t need to be facing a particular problem. Sometimes there’s value in understanding what’s already working well and where you could be more effective." },
      { question: "How is this different from taking a personality test?", answer:
        "The assessments are a starting point. What matters is understanding how the findings relate to your work, relationships, and professional goals. We use coaching and reflection to explore the results rather than treating scores or categories as fixed definitions of who you are." },
      { question: "Which assessments are included?", answer:
        "The assessments cover four areas: how you tend to work with others, what motivates you, how you make judgments, and the professional skills you’ve developed. They include DISC, which explores behavioral tendencies and communication preferences, and 12 Driving Forces, which explores motivations, along with the Acumen Capacity Index. The specific instruments and how they’re administered will be confirmed before the engagement begins." },
      { question: "What role does the BBTx AI Guide play?", answer:
        // "Grant’s interpretation of their findings" was removed: the meeting only established that he can contribute when needed.
        "The Guide is intended to support your preparation through a guided conversation about your goals, professional experiences, and questions. It is meant to help organize your responses into a preliminary written reflection for discussion during coaching. It does not replace the professional assessments or your coaching sessions." },
      { question: "What happens during the coaching sessions?", answer:
        "You’ll have two private, 60-minute sessions with a certified assessment specialist. We’ll connect your results to real situations at work, explore which insights are useful and what questions arise, and help you choose what you’d like to develop next." },
      { question: "What will I receive from the engagement?", answer:
        "The $599 engagement includes the professional assessments, two private 60-minute coaching sessions, a summary of your assessment results and practical next steps you can follow on your own, and an outline of what follow-up coaching could look like. Additional coaching sessions are optional and booked separately." },
      { question: "Who sees my assessment results?", answer:
        "We’ll discuss how assessment results and personal information will be collected, shared, and used before the engagement begins. Because the engagement involves personal information and potentially third-party assessment platforms, the exact arrangements will be confirmed as part of the service process." },
      { question: "What happens after I request the engagement?", answer:
        "We’ll review your inquiry and discuss what you’d like to accomplish. Before getting started, we’ll confirm the scope, included assessments, coaching arrangements, and next steps." },
    ],
    offerSummary: "Professional assessments, two private 60-minute coaching sessions with a certified assessment specialist, and a summary of your results with practical next steps.",
    fit: {
      heading: "Is This Right for You?",
      items: [
        { title: "You’re taking on new responsibilities.", text: "You want to understand how your working style may affect your effectiveness in a changing role." },
        { title: "You want to understand your strengths more clearly.", text: "You’d value a better understanding of your preferences, motivations, and opportunities for development." },
        { title: "You’re finding some working relationships challenging.", text: "You want to explore how your approach to communication and collaboration may be affecting your experience." },
        { title: "You’re thinking about what comes next.", text: "You want to make more deliberate choices about your professional development." },
      ],
    },
    included: [
      { title: "Professional assessments in four areas", text: "How you tend to work with others, what motivates you, how you make judgments, and the professional skills you’ve developed." },
      { title: "A guided workbook and preparation process", text: "An opportunity to reflect on your goals, professional experiences, and questions before your coaching sessions." },
      { title: "Two private, 60-minute coaching sessions with a certified assessment specialist", text: "Time to connect your results to real situations at work and choose what you’d like to develop next." },
      // ONE line, at Mel's direction (2026-12-02), for what used to be two: the existing written development summary and the new personal
      // development plan. Whether Grant means one document or two is an open question in the handoff.
      { title: "A summary of your assessment results and practical next steps you can follow on your own", text: "A written synthesis of your results and reflections, with steps based on the priorities we discuss." },
      { title: "An outline of what follow-up coaching could look like", text: "So you can decide whether you’d like more support. Additional coaching sessions are optional and booked separately." },
    ],
    includedNote: "Our goal isn’t to tell you who you are based on a set of scores. It’s to help you understand yourself better and identify changes that are worth making.",
    steps: [
      { title: "Begin with your goals", text: "We’ll start by understanding what you’re working toward and what you’d like to explore. You’ll receive preparatory materials and information about the assessments selected for the engagement." },
      { title: "Complete your guided preparation", text: "Through the workbook and, once available, the BBTx AI Guide, you’ll reflect on your work, preferences, experiences, and questions. The Guide is intended to help organize those reflections into a preliminary working summary." },
      { title: "Review the findings together", text: "In your first 60-minute coaching session, we’ll discuss your assessment results and your reflections. We’ll connect them to real situations at work, considering what seems accurate, what surprises you, and what the findings mean in your situation." },
      { title: "Turn insight into action", text: "In your second 60-minute session, we’ll help you choose what you’d like to develop next. You’ll receive a summary of your assessment results and practical next steps you can follow on your own, and an outline of what follow-up coaching could look like if you’d like more support." },
    ],
    fee: { amount: "$599" },
    closingSummary: "Professional assessments, two private 60-minute coaching sessions, and a summary of your results with practical next steps.",
    cta: {
      label: "Request Assessment & Coaching",
      inquiry: ENGAGEMENT_INQUIRY.personal,
      note: "Tell us what you’d like to explore. We’ll get back to you to discuss the next steps.",
    },
    aboutGrant: true,
  },
  {
    layout: "standard",
    slug: "ai-workflow-design-coaching",
    id: "ai-workflow-design-coaching",
    name: "AI Workflow Design & Coaching",
    eyebrow: EYEBROW,
    tagline: "Put AI to work without losing your judgment.",
    metaDescription:
      "AI workflow design and coaching for professionals. In two private sessions, look at your whole job and where AI can help you use your strengths. $799.",
    hero: { image: "/offerings/ai-workflow-design-coaching.webp", position: "60% 50%", og: "/offerings/og/ai-workflow-design-coaching.jpg" },
    // The first paragraph is Mel's suggested opening (2026-12-02). The page is about the client's whole job; one task may
    // illustrate it, but nobody has to arrive with a process already chosen.
    intro: [
      "What do people come to you for at work? In two private, 60-minute working sessions, we’ll look at your responsibilities, identify the strengths you bring to the job, and explore where AI could help you use those strengths more effectively.",
      "You don’t need to arrive with a process already picked out for AI. We start with your whole job, and a particular task, such as preparing a report, can help make the discussion concrete. Throughout, you stay in charge of the decisions that depend on your judgment.",
    ],
    faqs: [
      { question: "How can AI help improve the way I work?", answer:
        "AI can be useful for organizing information, preparing drafts, reviewing material, and supporting parts of work that take more time than they should. It isn’t useful everywhere, and the important question is where it actually makes sense in your job. We start with your responsibilities and the strengths people rely on you for, then look for a practical place for AI to help." },
      { question: "Do I need experience using AI tools?", answer:
        "No. We can start with the tools you’ve already tried, or help you understand which ones may be appropriate for your work. You don’t need technical experience or a collection of AI subscriptions to benefit from the engagement. This isn’t a course in AI tools. We start from your own job and use the tools that suit it." },
      { question: "Do I need to arrive with a process in mind?", answer:
        "No. We start with your responsibilities and how you spend your time, not with a process you’ve already chosen. A particular task, such as preparing a report, conducting research, developing a proposal, or writing a client update, can help illustrate the discussion. We don’t hand over a collection of prompts or take on an organization-wide AI program." },
      { question: "Will AI replace the way I currently work?", answer:
        "That\u2019s not our intention. We want to help you use AI where it\u2019s genuinely useful while keeping you involved in the decisions that depend on your experience and judgment. We’ll talk through which of those decisions you’ll want to handle personally, and where AI-generated work needs to be checked rather than accepted at face value." },
      { question: "What is included in the $799 engagement?", answer:
        "You’ll receive two private, 60-minute working sessions. We’ll review your responsibilities and how you spend your time, help you identify the skill people rely on you for, and give you guidance on where AI could help and which decisions you’ll want to handle personally, and provide a written action plan for applying what we discuss to your work. This is a workflow design and coaching engagement, not a general AI course or a custom software development project." },
      { question: "What happens after I request the engagement?", answer:
        "You tell us what you’d like to explore through the contact form, with this engagement already selected. We’ll get back to you to discuss the next steps, including what you do and where you’d like AI to help." },
    ],
    offerSummary: "Two private, 60-minute working sessions on your whole job, and where AI can help you use your strengths.",
    // Reworked from Mel's brief (2026-12-02). The last line restores the previously published "written action plan", as one short
    // line and pending Grant's decision on what it contains. The earlier "plan to test" wording stays out, and nothing says we test
    // anything together: the meeting did not confirm live testing. Flagged for Grant.
    included: [
      "Two private, 60-minute working sessions",
      "A review of your responsibilities, how you spend your time, and where you could use more support",
      "Help identifying the distinctive human skill people rely on you for, such as spotting a risk others miss, earning a client’s trust, or making a difficult judgment",
      "Guidance on where AI could help and which decisions you’ll want to handle personally",
      "A written action plan for applying what we discuss to your work",
    ],
    includedNote: "This is a workflow design and coaching engagement, not a custom software development project.",
    steps: [
      { title: "Walk us through a typical workday", text: "What are you responsible for? Who depends on you? What gets in the way?" },
      { title: "Talk through one real situation", text: "We’ll talk through one real situation where your knowledge or judgment made a difference." },
      { title: "Find a practical place to use AI", text: "We’ll identify a practical place to use AI and what you would want to review yourself. For example, AI could prepare a first draft of a client update while you decide what the client needs to hear." },
    ],
    fee: { amount: "$799" },
    closingSummary: "Two private, 60-minute working sessions on your responsibilities, your strengths, and where AI can help.",
    cta: {
      label: "Request Workflow Design",
      // The button in the strip under the hero reads "Talk to us" (Mel's brief). Same inquiry, so the contact form opens with this engagement selected.
      topLabel: "Talk to us",
      inquiry: ENGAGEMENT_INQUIRY.aiWorkflow,
      note: "Tell us what you’d like to explore. We’ll get back to you to discuss the next steps.",
    },
    aboutGrant: true,
  },
  {
    layout: "workshop",
    slug: "staying-relevant",
    id: "staying-relevant",
    name: "Staying Relevant in an AI-Driven World",
    eyebrow: "BBTx CONSULTING / WORKSHOP & PERSONAL ADVISORY",
    tagline: "Make your expertise count in an AI-driven world.",
    metaDescription:
      "A 90-minute workshop for $99 and a private two-session analysis for $599, for experienced professionals weighing how AI affects their work.",
    hero: { image: "/offerings/staying-relevant.webp", position: "70% 55%", og: "/offerings/og/staying-relevant.jpg" },
    intro: [
      "Think about your last workday. When did someone turn to you because you knew what to look for or what question to ask? Join us for a 90-minute conversation about where your expertise matters today and how you’d like to use it as AI changes your work.",
      "Some tasks will change, and others may disappear. You can also still have valuable judgment and knowledge while colleagues become less likely to ask for it. That is easy to miss, and worth noticing.",
    ],
    faqs: [
      { question: "Who is the Staying Relevant workshop designed for?", answer:
        "The workshop is for experienced professionals, consultants, managers, and business leaders who are thinking about how AI may change their work. It\u2019s particularly relevant if you\u2019ve spent years developing your expertise and want to understand how to keep that experience valuable as technology evolves." },
      { question: "Will the workshop help me understand whether AI could replace my job?", answer:
        "We\u2019ll help you examine which parts of your work may be affected by AI and which rely more heavily on human experience, relationships, context, and judgment. We won\u2019t pretend to predict the future of your profession, but we can help you make more informed decisions about how to prepare." },
      { question: "What will we cover during the 90-minute workshop?", answer:
        "We\u2019ll look at how AI is changing professional work, examine where your expertise continues to matter, and help you identify areas that deserve your attention. You\u2019ll also use a guided exercise to choose a practical next step, and leave with a personal action plan you can take back to work." },
      { question: "Do I need to understand AI before attending?", answer:
        "Not at all. The workshop isn\u2019t a technical course, and you won\u2019t need to know how to program or build AI systems. We\u2019ll focus on what the technology means for the work you do and how you can respond to those changes." },
      { question: "Do I need to be active on social media to take part?", answer:
        "No. Bring an example from your working life. We\u2019ll talk about where people rely on your expertise, what\u2019s changing in your role, and what you\u2019d like to do next." },
      { question: "What\u2019s the difference between the $99 workshop and the $599 Personal Relevance Analysis?", answer:
        "The $99 workshop is a 90-minute group experience that introduces the approach and helps you begin examining your own work. The $599 Personal Relevance Analysis goes deeper into your own role, with two private, 90-minute sessions focused on your individual circumstances and a written professional positioning plan with recommended next steps." },
      { question: "What happens after I ask about the workshop or the analysis?", answer:
        "You tell us what you’d like to explore through the contact form, with the option you asked about already selected. We’ll get back to you to discuss the next steps. Asking about the workshop does not register you for it or hold a place." },
    ],
    strip: {
      workshop: { label: "Workshop", summary: `A 90-minute online group session on ${WORKSHOP_WHEN}. Sending an inquiry does not reserve a place.` },
      private: { label: "Personal Relevance Analysis", summary: "A deeper look at your own role: two private, 90-minute sessions and a written professional positioning plan." },
      note: REQUEST_NOTE,
    },
    aboutGrant: true,
    workshop: {
      heading: "The Workshop",
      paragraphs: [
        "In this 90-minute online group session, we’ll explore how AI is affecting professional work and what those changes might mean for you.",
        "We’ll look at the difference between tasks that technology can increasingly handle and the parts of your contribution that depend on experience, relationships, context, and judgment.",
        "We’ll start with a question: “What does a typical workday look like for you?” You can share examples from your own work, hear how others are handling similar changes, and use a guided exercise to identify what AI may change in your role and choose a practical next step.",
      ],
      coverHeading: "What We’ll Cover",
      cover: [
        "How AI is changing the work of experienced professionals",
        "Which parts of your current role may be affected",
        "Where your expertise and judgment continue to make a difference",
        "Practical steps for adapting and making your value more visible",
      ],
      closing: "You’ll leave with a better sense of what deserves your attention and a personal action plan you can take back to work.",
      fee: { label: "Workshop Fee", amount: "$99", note: "per participant" },
      // The date is set, but registration is not operational, so this asks; it does not register anyone or hold a place.
      cta: { label: "Ask About the Next Workshop", inquiry: ENGAGEMENT_INQUIRY.relevanceWorkshop },
    },
    private: {
      kicker: "Want a Deeper Look at Your Own Role?",
      heading: "Personal Relevance Analysis",
      paragraphs: [
        "The workshop looks at how AI is changing professional work. The analysis looks at yours: the role you hold, the experience you’ve built, and how changing technology may affect both.",
        "Across two 90-minute sessions, we’ll take a closer look at the work you do today, how AI may affect different parts of it, and where your experience remains valuable.",
      ],
      included: [
        { title: "Two private, 90-minute advisory sessions", text: "Sessions built around your own role, career, and circumstances." },
        { title: "A review of your current role, responsibilities, and professional experience", text: "We look at the role as a whole: what you do, what you’ve built, and where your experience carries weight." },
        { title: "An analysis of how AI may affect your work", text: "We identify which parts of your role AI may change and which rely more on your experience, relationships, and judgment." },
        // The published 2026-11-27 line was just this title. "Where to focus, what to develop, and how to communicate the value you bring" was
        // added in the 2026-12-01 draft and described what the plan contains, which nobody has confirmed, so it was removed (2026-12-02).
        { title: "A written professional positioning plan with recommended next steps", text: "A plan written for you, to help strengthen your professional position." },
      ],
      closing: "The purpose isn’t to predict exactly what the future will look like. It’s to help you make better decisions about how to prepare for it.",
      fee: { label: "Private Engagement", amount: "$599" },
      cta: { label: "Ask About a Personal Relevance Analysis", inquiry: ENGAGEMENT_INQUIRY.relevanceAnalysis, note: REQUEST_NOTE },
    },
  },
] as const;

export function getOffering(slug: string): Offering | undefined {
  return OFFERINGS.find((o) => o.slug === slug);
}

export const BASE_URL = "https://www.bbtx.ai";
export const offeringUrl = (slug: string) => `${BASE_URL}/offerings/${slug}`;
