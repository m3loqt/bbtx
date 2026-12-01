// The four offering pages (/offerings/<slug>): all of their words, prices and image choices in one place.
// The copy is as supplied, with two typos corrected ("at wk" and "ratherxplore"). Internal editorial
// notes that came with it are not page copy and are not here.
//
// STATUS: live since 2026-11-27, but Grant has not proofread it yet. Three facts still need him:
// 1. Which personal assessments BBTx will include on "Personal Assessment & Coaching".
// 2. Whether the Digital Twin engagement includes a particular model, or only written findings.
// 3. Whether the private Personal Relevance Analysis is available immediately alongside the workshop.
//
// Staying Relevant in an AI-Driven World (not yet live, NOT approved by Grant). Structure: a two-row strip under the hero, the
// About Dr. Grant Tate card right after the opening (so it supports both offers), the workshop, the private analysis and six FAQs.
// Second pass (2026-12-01, Mel's decisions): the workshop date and time are shown (UNCONFIRMED, see WORKSHOP_WHEN) and the
// page says an inquiry does not reserve a place; the workshop's third paragraph says participants examine their own role,
// identify what AI may change and begin deciding where to focus; the Personal Relevance Analysis is reframed as a deeper
// look at the person's OWN ROLE (a new kicker, a new first paragraph, titled lines) and avoids the words and ideas of
// Personal Assessment & Coaching (assessment, behavior, motivation, strengths). The workshop CTA stays an inquiry. No workbook,
// completed assessment or exercise is promised. Still open and NOT on the page: the format and capacity, who leads, whether
// the analysis is available now, and the lead popup graphic (it prints $799 and an outdated headline and must be replaced with
// approved artwork, not patched). docs/offerings/staying-relevant-grant-review.md lists them.
//
// AI Workflow Design & Coaching (this pass, not yet live, NOT approved by Grant): the structure is the reorganised page
// (strip, opening, "What's Included", four steps, About card, closing row, FAQs). A second, copy-only pass (2026-12-01)
// replaced the opening with the editorial direction Mel supplied, gave each "What's Included" line a one-sentence
// description, rewrote the four steps (understand the work, decide where AI belongs, design a practical approach, leave
// with a plan to test) and added one short line each to the FAQs on experience, workflows and what the price includes, so
// the page reads as improving ONE real workflow, not as AI training. All of that is NEW proposed language, not existing site
// copy; the 60-minute sessions are still an unconfirmed assumption. The page says nothing about the BBTx AI Guide, the
// AI Integration Methodology or the Judgment Principles (working materials, not approved), a hands-on test between sessions
// (needs Grant), working software, automation, a pilot, or any measurable improvement. "10X your capability and preserve YOU"
// is Grant's vision, not a claim, and is not on the page. A client-information FAQ is still NOT here until Grant says what
// BBTx actually does. docs/offerings/ai-workflow-grant-review.md lists every new or unconfirmed claim.
//
// Personal Assessment & Coaching (this pass, INTERNAL PREVIEW, not live and not approved by Grant): the package below
// (DISC and 12 Driving Forces, a preparatory workbook, a guided BBTx AI Guide conversation, two private coaching
// sessions, a written development summary) is the WORKING proposal from the implementation brief, not a confirmed
// commitment. The AI Guide is described as intended, never as available. docs/offerings/personal-assessment-grant-review.md
// lists everything Grant must confirm; no approval note is shown on the page.
//
// Digital Twin Assessment (this pass, not yet live): the page text is the EXISTING site copy, reorganised.
// What is new: the "Is This the Right Starting Point?" heading, the outcome-led wording of the "What's Included" items,
// the three-step process (step 2 was supplied by Mel), the button label and its note ("Tell us what you'd like to
// explore..." was also supplied by Mel), the Snapshot sentence, and three FAQs (Snapshot difference, information
// handling, what happens next). NOTHING on this page is verified by
// Grant yet. The Snapshot is NOT called "free" because production still runs it in event mode (see the test).

import type { AltKey } from "../seo/image-alt.ts";
import { ENGAGEMENT_INQUIRY, type EngagementInquiry } from "../promo/inquiry-labels.ts";

export type HeroImage = Extract<AltKey, `/offerings/${string}`>;

export type OfferingCta = {
  /** Button text; the arrow is drawn, not typed. */
  label: string;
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
// UNCONFIRMED: the workshop date and time were supplied by Mel from an earlier discussion (2026-12-01). Confirm them against
// Grant's latest decision before this page is published; if they differ, change this one line. Registration is not
// operational, so the button stays an inquiry and the page says an inquiry does not reserve a place.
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
      "A focused Digital Twin Assessment: two private sessions and a written summary of how your organization’s parts fit together and where to look closer. $599.",
    hero: { image: "/offerings/digital-twin-assessment.webp", position: "50% 42%", og: "/offerings/og/digital-twin-assessment.jpg" },
    // The first two paragraphs of the existing text. The third (the key-customer option) said what the third "When This
    // Helps" item and the third FAQ already say, so it is not repeated here.
    intro: [
      "When something isn’t working in a business, the cause isn’t always where the problem shows up. A customer issue may be connected to an internal process, or a recurring operational problem may have more to do with how decisions are made than with the people doing the work.",
      "We help you look at those connections. Using our Digital Twin approach, we’ll examine how the important parts of your organization fit together, where things may be getting in the way, and what deserves a closer look.",
    ],
    faqs: [
      // The first five are the existing FAQs (reordered so the price question comes second). The last three are new.
      { question: "What is an Organizational Digital Twin?", answer:
        "An Organizational Digital Twin is a way of examining how the different parts of a business work together. Rather than looking at departments, processes, and decisions in isolation, we use available information to understand how they’re connected and where those connections may be affecting performance." },
      { question: "What do we receive from the $599 assessment?", answer:
        "The engagement includes two private, 60-minute sessions and a written summary of our findings and recommended priorities. This is an initial assessment designed to help you understand where to focus, rather than the development of a complete, continuously maintained Digital Twin system." },
      { question: "What can a Digital Twin Assessment help us understand?", answer:
        "It can help us investigate recurring problems, operational bottlenecks, unclear responsibilities, and decisions that seem to produce unexpected results. We’ll look at the evidence available, identify patterns worth examining, and help you determine where further attention could make the most difference." },
      { question: "Can we assess a key customer instead of our own organization?", answer:
        "Yes. We can focus on your organization or a key customer relationship, depending on what you’re trying to understand. For a customer assessment, we’ll work with information you have permission to share and identify where additional knowledge would help complete the picture." },
      { question: "What information do we need to provide?", answer:
        "We’ll start with a conversation about the questions you’re trying to answer. Depending on the situation, we may ask for relevant business documents, process information, or other background materials. You don’t need to have everything perfectly organized before we begin." },
      { question: "How is this different from the Digital Twin Snapshot?", answer:
        "The Snapshot gives you an initial perspective based on publicly available information about your organization. The assessment adds two private working sessions, your own business context, a review of the documents and information you share, and a written summary of findings and recommended next steps." },
      { question: "How is our business information handled?", answer:
        "We’ll discuss what information is needed and how it should be shared before the assessment begins. We focus on information relevant to the agreed scope. Any confidentiality arrangements or handling requirements should be confirmed before sensitive materials are provided." },
      { question: "What happens after I request the assessment?", answer:
        "You tell us what you’d like to explore through the contact form, with this assessment already selected. We’ll get back to you to discuss the next steps, including the questions you want answered and the information we would need." },
    ],
    offerSummary: "Two private, 60-minute working sessions and a written summary of findings.",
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
      "A clearer picture of the situation, built from the business information and documents you share",
      "The important relationships and patterns we found, and where things may be getting in the way",
      "A written summary of our findings, including what the evidence supports and what still needs to be verified",
      "Recommended priorities and next steps",
    ],
    includedNote: "This is an initial assessment designed to help you understand where to focus.",
    steps: [
      { title: "Start with your question", text: "We begin with a conversation about your organization and what you’d most like to understand." },
      { title: "Review the information", text: "We review the information you share through our Digital Twin framework, looking for important patterns and connections. We focus on the areas most relevant to your question." },
      { title: "Talk through what it suggests", text: "We discuss what the patterns suggest and where to focus next, and you receive the written summary." },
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
      "Selected personal assessments, two private coaching sessions and written recommendations to help you see your strengths and next steps. $599.",
    hero: { image: "/offerings/personal-assessment-coaching.webp", position: "55% 55%", og: "/offerings/og/personal-assessment-coaching.jpg" },
    intro: [
      "Most of us have a reasonable idea of what we’re good at. What’s harder to see is how our habits, preferences, and ways of thinking affect the decisions we make and the people we work with.",
      "An outside perspective can help. We use professional assessments and guided reflection to explore your strengths, what motivates you, and where you may want to grow. The real value comes from talking through what those findings mean in the context of your own experience.",
    ],
    faqs: [
      { question: "Who is Personal Assessment & Coaching for?", answer:
        "We work with professionals, managers, consultants, and leaders who want to better understand how they approach their work, make decisions, and interact with others. You don’t need to be facing a particular problem. Sometimes there’s value in understanding what’s already working well and where you could be more effective." },
      { question: "How is this different from taking a personality test?", answer:
        "The assessments are a starting point. What matters is understanding how the findings relate to your work, relationships, and professional goals. We use coaching and reflection to explore the results rather than treating scores or categories as fixed definitions of who you are." },
      { question: "Which assessments are included?", answer:
        "We’re proposing DISC and 12 Driving Forces as the primary assessments for this engagement. DISC explores behavioral tendencies and communication preferences, while 12 Driving Forces explores the motivations that may influence someone’s choices and work. The specific instruments and administration process will be confirmed before the engagement begins." },
      { question: "What role does the BBTx AI Guide play?", answer:
        "The Guide is intended to support your preparation through a guided conversation about your goals, professional experiences, and questions. It is meant to help organize your responses into a preliminary written reflection for discussion during coaching. It does not replace the professional assessments or Grant’s interpretation of their findings." },
      { question: "What happens during the coaching sessions?", answer:
        "We’ll discuss the assessment findings in the context of your experience and what you’re working toward. The goal is to understand which insights are useful, explore questions that arise, and identify practical development priorities. The proposed engagement includes two private sessions, subject to final confirmation." },
      { question: "What will I receive from the engagement?", answer:
        "The proposed engagement includes professional assessments, private coaching, and an individual development summary. The written summary is intended to bring together relevant findings, reflections, and practical recommendations for continued development." },
      { question: "Who sees my assessment results?", answer:
        "We’ll discuss how assessment results and personal information will be collected, shared, and used before the engagement begins. Because the engagement involves personal information and potentially third-party assessment platforms, the exact arrangements will be confirmed as part of the service process." },
      { question: "What happens after I request the engagement?", answer:
        "We’ll review your inquiry and discuss what you’d like to accomplish. Before getting started, we’ll confirm the scope, included assessments, coaching arrangements, and next steps." },
    ],
    offerSummary: "Two private coaching sessions, professional assessments, and a written development summary.",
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
      { title: "DISC and 12 Driving Forces assessments", text: "Professional assessments intended to help explore your behavioral preferences and the motivations influencing your work." },
      { title: "A guided workbook and preparation process", text: "An opportunity to reflect on your goals, professional experiences, and questions before your coaching sessions." },
      { title: "Two private coaching sessions", text: "Time to discuss the findings, connect them with your experience, and consider what deserves attention." },
      { title: "An individual development summary", text: "A written synthesis of relevant assessment insights, reflections, and recommended development priorities." },
    ],
    includedNote: "Our goal isn’t to tell you who you are based on a set of scores. It’s to help you understand yourself better and identify changes that are worth making.",
    steps: [
      { title: "Begin with your goals", text: "We’ll start by understanding what you’re working toward and what you’d like to explore. You’ll receive preparatory materials and information about the assessments selected for the engagement." },
      { title: "Complete your guided preparation", text: "Through the workbook and, once available, the BBTx AI Guide, you’ll reflect on your work, preferences, experiences, and questions. The Guide is intended to help organize those reflections into a preliminary working summary." },
      { title: "Review the findings together", text: "In your first coaching session, we’ll discuss the professional assessment results and your reflections, considering what seems accurate, what surprises you, and what the findings mean in your situation." },
      { title: "Turn insight into action", text: "A follow-up coaching session will help you revisit what you’ve learned, consider your development priorities, and identify practical next steps." },
    ],
    fee: { amount: "$599" },
    closingSummary: "Professional assessments, private coaching, and a written development summary.",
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
      "AI workflow design and coaching for professionals. Examine one existing process, decide where AI helps, and leave with a plan to test. Two sessions, $799.",
    hero: { image: "/offerings/ai-workflow-design-coaching.webp", position: "60% 50%", og: "/offerings/og/ai-workflow-design-coaching.jpg" },
    intro: [
      "Maybe you’ve already tried using AI to prepare reports, organize information, or develop ideas. Some of it helps, but you’re still figuring out how to fit it into the way you actually work.",
      "We’ll focus on one process you already rely on and look at it from start to finish. Together, we’ll see where time and effort are being lost, where AI could make a useful difference, and where your own experience and judgment need to stay involved.",
      "The goal is a practical way of working that you can test and improve.",
    ],
    faqs: [
      { question: "How can AI help improve the way I work?", answer:
        "AI can be useful for organizing information, preparing drafts, reviewing material, and supporting parts of work that take more time than they should. It isn’t useful everywhere, and the important question is where it actually makes sense in your workflow. We’ll examine one piece of work you already do and find a practical place to begin." },
      { question: "Do I need experience using AI tools?", answer:
        "No. We can start with the tools you’ve already tried, or help you understand which ones may be appropriate for your work. You don’t need technical experience or a collection of AI subscriptions to benefit from the engagement. This isn’t a course in AI tools. We work on one workflow, using the tools that suit it." },
      { question: "What kinds of workflows can we work on?", answer:
        "We might look at how you prepare reports, conduct research, organize client information, develop proposals, or handle another recurring responsibility. We’ll focus on one workflow where there’s a reasonable opportunity to save time or improve how the work gets done. We don’t hand over a collection of prompts or take on an organization-wide AI program." },
      { question: "Will AI replace the way I currently work?", answer:
        "That\u2019s not our intention. We want to help you use AI where it\u2019s genuinely useful while keeping you involved in decisions that require your experience and judgment. We\u2019ll also identify where AI-generated work needs to be checked rather than accepted at face value." },
      { question: "What is included in the $799 engagement?", answer:
        "You’ll receive two private, 60-minute working sessions, a review of one existing workflow, and a proposed AI-assisted approach. We’ll also provide a written action plan explaining how to put it into practice, what to review, and where to make adjustments. This is a workflow design and coaching engagement, not a general AI course or a custom software development project." },
      { question: "What happens after I request the engagement?", answer:
        "You tell us what you’d like to explore through the contact form, with this engagement already selected. We’ll get back to you to discuss the next steps, including the workflow you’d like to focus on." },
    ],
    offerSummary: "Two private, 60-minute working sessions and a written action plan.",
    included: [
      { title: "Two private, 60-minute working sessions", text: "We work through one process you already use, examine where it could be improved, and develop an approach suited to your work." },
      { title: "A review of one existing workflow", text: "We look at how the work happens today, where unnecessary effort occurs, and which steps depend on your judgment or expertise." },
      { title: "An AI-assisted approach designed around your work", text: "We identify where AI may help, where human review is necessary, and where introducing AI may not be worthwhile." },
      { title: "A practical written action plan", text: "We bring the recommendations together into a plan covering the proposed process, suggested tools or instructions where appropriate, important checks, and how to evaluate whether the change helps." },
    ],
    includedNote: "This is a workflow design and coaching engagement, not a custom software development project.",
    steps: [
      { title: "Understand the work", text: "We’ll start with the workflow you actually use, the outcome you need from it, and what currently makes it difficult." },
      { title: "Decide where AI belongs", text: "We’ll look at which parts of the work AI could usefully support and where you should remain directly responsible. We’ll also identify where AI-generated work needs to be checked rather than accepted at face value." },
      { title: "Design a practical approach", text: "We’ll work out a manageable change that fits your current tools, your skills, and the way you work." },
      { title: "Leave with a plan to test", text: "We’ll bring the recommendations together in a written plan you can use to try the approach, see whether it helps, and refine it." },
    ],
    fee: { amount: "$799" },
    closingSummary: "One workflow, two working sessions, and a written action plan.",
    cta: {
      label: "Request Workflow Design",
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
    tagline: "Make your experience count in an AI-driven world.",
    metaDescription:
      "A 90-minute workshop for $99 and a private two-session analysis for $599, for experienced professionals weighing how AI affects their work.",
    hero: { image: "/offerings/staying-relevant.webp", position: "70% 55%", og: "/offerings/og/staying-relevant.jpg" },
    intro: [
      "If you’ve spent years developing your skills and becoming good at what you do, it’s reasonable to wonder what happens when AI starts doing work that once depended on your expertise.",
      "Some tasks will change. Others may disappear. But experience involves more than knowing how to complete a task, and understanding that distinction matters.",
      "We created this workshop to help you take a closer look at your own work, understand what is changing, and think through how you can continue contributing in ways that matter.",
    ],
    faqs: [
      { question: "Who is the Staying Relevant workshop designed for?", answer:
        "The workshop is for experienced professionals, consultants, managers, and business leaders who are thinking about how AI may change their work. It\u2019s particularly relevant if you\u2019ve spent years developing your expertise and want to understand how to keep that experience valuable as technology evolves." },
      { question: "Will the workshop help me understand whether AI could replace my job?", answer:
        "We\u2019ll help you examine which parts of your work may be affected by AI and which rely more heavily on human experience, relationships, context, and judgment. We won\u2019t pretend to predict the future of your profession, but we can help you make more informed decisions about how to prepare." },
      { question: "What will we cover during the 90-minute workshop?", answer:
        "We\u2019ll look at how AI is changing professional work, examine where your experience continues to matter, and help you identify areas that deserve your attention. You\u2019ll also begin developing a practical plan for adapting your work and strengthening the value you bring." },
      { question: "Do I need to understand AI before attending?", answer:
        "Not at all. The workshop isn\u2019t a technical course, and you won\u2019t need to know how to program or build AI systems. We\u2019ll focus on what the technology means for the work you do and how you can respond to those changes." },
      { question: "What\u2019s the difference between the $99 workshop and the $599 Personal Relevance Analysis?", answer:
        "The $99 workshop is a 90-minute group experience that introduces the approach and helps you begin examining your own work. The $599 Personal Relevance Analysis goes deeper into your own role, with two private, 90-minute sessions focused on your individual circumstances and a written professional positioning plan with recommended next steps." },
      { question: "What happens after I ask about the workshop or the analysis?", answer:
        "You tell us what you’d like to explore through the contact form, with the option you asked about already selected. We’ll get back to you to discuss the next steps. Asking about the workshop does not register you for it or hold a place." },
    ],
    strip: {
      workshop: { label: "Workshop", summary: `A 90-minute group session on ${WORKSHOP_WHEN}. Sending an inquiry does not reserve a place.` },
      private: { label: "Personal Relevance Analysis", summary: "A deeper look at your own role: two private, 90-minute sessions and a written professional positioning plan." },
      note: REQUEST_NOTE,
    },
    aboutGrant: true,
    workshop: {
      heading: "The Workshop",
      paragraphs: [
        "In this 90-minute group session, we’ll explore how AI is affecting professional work and what those changes might mean for you.",
        "We’ll look at the difference between tasks that technology can increasingly handle and the parts of your contribution that depend on experience, relationships, context, and judgment.",
        "You’ll examine your own role, identify what AI may change in it, and begin deciding where to focus your time and development.",
      ],
      coverHeading: "What We’ll Cover",
      cover: [
        "How AI is changing the work of experienced professionals",
        "Which parts of your current role may be affected",
        "Where your experience and judgment continue to make a difference",
        "Practical steps for adapting and making your value more visible",
      ],
      closing: "You’ll leave with a better sense of what deserves your attention and a starting plan for what to do next.",
      fee: { label: "Workshop Fee", amount: "$99", note: "per person" },
      // The next workshop date is not set, so this asks; it does not register anyone.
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
        { title: "A written professional positioning plan with recommended next steps", text: "A written plan for strengthening your professional position: where to focus, what to develop, and how to communicate the value you bring." },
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
