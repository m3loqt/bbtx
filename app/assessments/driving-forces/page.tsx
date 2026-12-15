import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Nav } from "@/app/components/Nav";
import { Footer } from "@/app/components/Footer";
import { JsonLd } from "@/app/components/JsonLd";
import { KeepAiEnabled } from "@/app/components/KeepAiEnabled";
import { serif } from "@/app/offerings/fonts";
import { getOffering } from "@/lib/offerings/offerings";
import { altFor } from "@/lib/seo/image-alt";
import { ORGANIZATION_ID, absoluteUrl, breadcrumbList } from "@/lib/seo/schema";
import { GREY, GRID, INK, MEASURE, MEASURE_WIDE, SCREEN, SECTION, STEP, TEXT_LINK, WIDE } from "@/lib/design/grid";
import { CTA_LABEL, DRIVING_FORCES as page, PROPOSED, partsText, type ProposedKey } from "@/lib/assessments/assessments";
import { ASSESSMENT_STATUS, SHOW_ASSESSMENTS, SHOW_DRIVING_FORCES } from "@/lib/assessments/status";
import "../_components/offer.css";
import { CountUp } from "../_components/CountUp";
import { ForceTrack } from "../_components/ForceTrack";
import { InquiryButton } from "../_components/InquiryButton";
import { ReportPreview } from "../_components/ReportPreview";
import { RevealHeading } from "../_components/RevealHeading";
import { Draft, Parts, Questions, faqJsonLd } from "../_components/shared";
import { Statement } from "../_components/Statement";
import { WeekMap } from "../_components/WeekMap";

// Six sections: driving-forces-page.md, within DESIGN.md.

const PATH = `/assessments/${page.slug}`;
const URL = absoluteUrl(PATH);

export const metadata: Metadata = {
  title: page.seo.title,
  description: page.seo.description,
  alternates: { canonical: URL },
  openGraph: {
    type: "website",
    url: URL,
    title: `${page.seo.title} | BBTx`,
    description: page.seo.description,
    images: [{ url: page.seo.og, width: 1200, height: 630, alt: altFor("/assessments/og/driving-forces.jpg") }],
  },
  twitter: { card: "summary_large_image", title: `${page.seo.title} | BBTx`, description: page.seo.description, images: [page.seo.og] },
  robots: ASSESSMENT_STATUS.drivingForces === "published" ? undefined : { index: false, follow: false },
};

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: page.seo.title,
  description: page.seo.schemaDescription,
  url: URL,
  provider: { "@id": ORGANIZATION_ID },
};

// The collection page is a crumb only where it can be visited. Driving Forces may publish first (status.ts allows it), and a
// crumb that points at a 404 is an error in Search Console. Once both are published the trail is Home, Assessments, this page.
const breadcrumbJsonLd = breadcrumbList([
  ...(SHOW_ASSESSMENTS ? [{ name: "Assessments", path: "/assessments" }] : []),
  { name: page.seo.title, path: PATH },
]);

// Columns: a heading in 1 to 4, its content in 6 to 12. Below the desktop grid, both take the width.
const FULL = "col-span-4 md:col-span-6";
const BODY = `${FULL} lg:col-span-7 lg:col-start-6`;
const H2 = `${serif.className} text-balance font-medium ${STEP.h2}`;
// A 44px tap area for the source links, with no change to how they look (mobile plan step 3, 2026-12-15): the link is
// 18px tall, so on a touch screen an invisible box reaches 14px above and below it and 8px either side. A mouse is unchanged.
const TAP = "relative pointer-coarse:after:absolute pointer-coarse:after:-inset-x-2 pointer-coarse:after:-inset-y-3.5 pointer-coarse:after:content-['']";

/** One proposed term, marked on the local draft until Grant approves the terms. */
function Term({ name }: { name: ProposedKey }) {
  return <Draft approved={page.termsApproved}>{PROPOSED[name]}</Draft>;
}

// The inset's ground (Mel, 2026-12-15, "use the grayish white bg here"): the same grayish white as the statement band and the
// assets, #f3f3f3, so the page has one grey. The red link on it keeps 4.5:1 (4.63:1).
const INSET = "bg-[#f3f3f3]";

function Cta({ placement }: { placement: "top" | "bottom" }) {
  return <InquiryButton label={CTA_LABEL} inquiry={page.inquiry} offeringId={page.id} placement={placement} />;
}

export default function DrivingForcesPage() {
  if (!SHOW_DRIVING_FORCES) notFound();

  const { hero, work, forces, report, week, statement, included, faqs, close } = page;
  // The live Personal Assessment & Coaching engagement, shown under the offer. Name, price and address come from it.
  const alt = included.alternative;
  const pac = getOffering(alt.offeringSlug);

  return (
    <div className="min-h-screen text-[#111111] selection:bg-[#111111] selection:text-white">
      <JsonLd data={serviceJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
      <JsonLd data={faqJsonLd(faqs.map((f) => ({ question: f.question, answer: `${"lead" in f && f.lead ? partsText(f.lead) : ""}${f.answer}` })))} />
      <Nav heroTheme="light" alwaysFloat />

      <main>
        {/* 1. Hero: text in columns 1 to 6, the image from column 7 to the edge of the window, and from the very top of the
            window (Mel, 2026-12-15): the floating nav sits over it. The section starts at the top; on a phone, where the
            text comes first, and on a desktop, where the text is centred, 4.5rem of padding keeps the text where it was
            below the bar. On a tablet the image band is first and starts at the top. */}
        <section
          id="hero"
          aria-labelledby="title"
          className="relative flex min-h-svh flex-col pt-[4.5rem] sm:pt-0 lg:flex-row lg:items-center lg:pt-[4.5rem]"
        >
          <div className={`${WIDE} ${GRID}`}>
            <div className={`${FULL} py-12 sm:pb-16 sm:pt-6 md:py-24 lg:py-12`}>
              {/* The registered mark is set as a superscript, as trademark marks are in display type: at full size it pushed
                  "12 Driving Forces®" about 30px past the column and the name split over two rows. From 1024px the box also
                  reaches 16px into the gutter, so the row's last pixel never decides where the line breaks; the glyphs stay
                  where they were (about 24px from the picture). */}
              <h1 id="title" className={`${serif.className} text-balance font-medium ${STEP.h1} lg:-mr-4`}>
                {hero.headline.split(/(®)/).map((part, i) =>
                  part === "®" ? (
                    <sup key={i} className="align-[0.36em] text-[0.45em] leading-[0]">
                      {part}
                    </sup>
                  ) : (
                    part
                  ),
                )}
              </h1>
              <p className={`mt-6 text-balance ${STEP.lead}`}>
                <KeepAiEnabled>{hero.proposition}</KeepAiEnabled>
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                <Cta placement="top" />
                <p className={`lining-nums tabular-nums ${STEP.lead}`}>
                  <Term name="fee" />
                </p>
              </div>
            </div>
          </div>
          {/* After the button on a phone, above the text on a tablet, beside it from 1024px. */}
          <div className="relative order-last aspect-[4/3] sm:order-first sm:aspect-auto sm:h-[32rem] lg:absolute lg:inset-y-0 lg:left-[calc(50%+12px)] lg:right-0 lg:h-auto lg:overflow-hidden">
            <Image
              src={hero.photo.src}
              alt={altFor(hero.photo.src)}
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover [object-position:var(--phone)] sm:[object-position:var(--small)] lg:[object-position:var(--wide)]"
              style={{ "--phone": hero.phonePosition, "--small": hero.smallPosition, "--wide": hero.photo.position } as CSSProperties}
            />
          </div>
        </section>

        {/* 2. The problem, in three figures from named sources. Heading in columns 1 to 9, one figure per four columns. */}
        <section aria-labelledby="work">
          <div className={`${WIDE} ${GRID} content-center ${SCREEN} ${SECTION}`}>
            <RevealHeading id="work" className={`${FULL} lg:col-span-9 ${H2}`}>
              {work.heading}
            </RevealHeading>
            <ul className="col-span-full mt-20 grid grid-cols-subgrid gap-y-12">
              {work.figures.map(({ value, text, source }, n) => (
                <li key={value} className="col-span-4 border-t border-[#111111] pt-5 md:col-span-2 lg:col-span-4">
                  <p>
                    <CountUp value={value} delay={n * 220} className={`block lining-nums tabular-nums font-normal ${STEP.h1}`} />
                    <span className={`mt-4 block max-w-[19em] text-pretty ${STEP.body}`}>{text}</span>
                  </p>
                  <p className="mt-4">
                    <a href={source.href} target="_blank" rel="noopener noreferrer" className={`${TEXT_LINK} ${TAP} ${STEP.small} ${GREY}`}>
                      {source.label}
                    </a>
                  </p>
                </li>
              ))}
            </ul>
            {/* From column 9 on a desktop (column 5 on a tablet): its left edge is the third figure's rule (Mel, 2026-12-14). */}
            <p className={`col-span-4 mt-24 text-balance md:col-span-2 md:col-start-5 lg:col-span-4 lg:col-start-9 ${STEP.lead}`}>{work.close}</p>
          </div>
        </section>

        {/* 3. One section: the framework on the page's one dark band, then what the reader does with it. */}
        <section aria-labelledby="forces">
          {/* 3a. The track: pinned while scrolling from 1100px, a swipe row below that, stacked with reduced motion.
              On the page's own ground, in ink: no band (Mel, 2026-12-12). */}
          <div>
            <ForceTrack
              pairs={forces.pairs}
              skip={{ href: "#included", label: forces.skip }}
              intro={
                <div className={`${GRID} gap-y-6`}>
                  <RevealHeading id="forces" className={`${FULL} max-w-[9em] lg:col-span-6 ${H2}`}>
                    {forces.heading}
                  </RevealHeading>
                  <div className={`${FULL} lg:col-span-5 lg:col-start-8`}>
                    <p className={`${MEASURE} text-pretty ${STEP.lead}`}>{forces.intro}</p>
                    <p className={`mt-6 ${MEASURE} text-pretty ${STEP.lead} ${GREY}`}>{forces.caveat}</p>
                  </div>
                </div>
              }
            />
          </div>

          <div className={`${WIDE} flex flex-col justify-center ${SCREEN} ${SECTION}`}>
            {/* 3b. Asset in columns 1 to 7, text in 8 to 12 (it was 9 to 12; Mel, 2026-12-15: too narrow), its top level with
                the top of the page (Mel, 2026-12-12). The text keeps 24px of its own on the asset's side, so the gap to the
                grey page is 48px. Heading and description are set as in 3a: serif at step-4, then the lead at step-1. */}
            <div className={`${GRID} gap-y-6`}>
              <div className={`${FULL} lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:self-start lg:pl-6`}>
                <RevealHeading as="h3" className={H2}>
                  {report.heading}
                </RevealHeading>
                <p className={`mt-6 text-pretty ${STEP.lead}`}>{report.text}</p>
              </div>
              <div className={`${FULL} lg:col-span-7 lg:col-start-1 lg:row-start-1`}>
                <div className="max-w-xl lg:max-w-none">
                  <ReportPreview preview={report.preview} />
                </div>
              </div>
            </div>
          </div>

          <div className={`${WIDE} flex flex-col justify-center ${SCREEN} ${SECTION}`}>
            {/* 3c. Text in columns 1 to 5 and high (it was 1 to 4; Mel, 2026-12-15: too narrow), asset in 6 to 12. The text keeps
                24px of its own on the asset's side, so the gap to the map is 48px. Same heading and description style as 3a. */}
            <div className={`${GRID} gap-y-6`}>
              <div className={`${FULL} lg:col-span-5 lg:pr-6`}>
                <RevealHeading as="h3" className={H2}>
                  {week.heading}
                </RevealHeading>
                <p className={`mt-6 text-pretty ${STEP.lead}`}>{week.text}</p>
              </div>
              <div className={BODY}>
                <div className="max-w-[50rem]">
                  <WeekMap map={week.map} />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. An editorial statement: one sentence set as a paragraph in large serif, wrapping in rows of nearly the same
            width, only the first row indented, the last clause in red. Step-6 from 1024px up (the largest size there is), step-4 below.
            On a light grey ground (Mel, 2026-12-14; DESIGN.md allows no other ground, so this is a trial), as tall as its
            text plus the space between sections inside the grey (128, 96, 64): it was a screen tall, then reduced.
            The one reveal after the track: Statement.tsx. */}
        <section className="bg-[#f3f3f3]">
          <div className={`${WIDE} ${GRID} py-16 md:py-24 lg:py-32`}>
            <Statement
              runs={statement.runs}
              className={`${FULL} lg:col-span-12 ${serif.className} font-medium ${INK} ${STEP.h2} lg:text-[length:var(--step-6)] lg:leading-[1.06]`}
            />
          </div>
        </section>

        {/* 5. What you get (Mel, 2026-12-14; reworked 2026-12-15). Desktop: the report image in columns 1 to 6; in columns 8
            to 12 one stack, top to bottom: the headline and description (level with the image's top), the standalone
            offer (name, four inclusions, price and button), and under it a compact inset for Personal Assessment &
            Coaching. The image keeps its 4:5 shape and the stack sets the height of the section. Tablet: the headline
            across the top, then the image and the offer side by side, then the inset across the full width. Phone: one
            column in reading order (headline, image, offer, inset). A screen tall with the content centred, like the
            sections around it. The spans are written out here because FULL's tablet span would override them. */}
        {/* From 1024px the grid has four rows: the headline, the offer, an empty row that takes whatever height the image has
            beyond them (so the extra space lands under the offer, not between the headline and the offer), and the inset. From
            1280px the inset joins the stack, so the image spans the three rows. */}
        <section aria-labelledby="included" className="df-offer">
          <div className={`${WIDE} df-offer__grid grid grid-cols-4 gap-x-6 md:grid-cols-6 lg:grid-rows-[auto_auto_1fr_auto] xl:grid-rows-none content-center gap-y-10 ${SCREEN} ${SECTION}`}>
            <div className="col-span-4 md:col-span-6 md:row-start-1 lg:col-span-1 lg:col-start-2 lg:self-start">
              <RevealHeading id="included" className={`${H2} scroll-mt-28`}>
                {included.heading}
              </RevealHeading>
              <p className={`mt-6 max-w-[40rem] text-pretty ${STEP.lead}`}>{included.description}</p>
            </div>

            <div className="col-span-4 max-w-[26rem] self-start md:col-span-3 md:col-start-1 md:max-w-none md:row-start-2 lg:col-span-1 lg:col-start-1 lg:row-span-3 lg:row-start-1">
              <Image
                src={included.image.src}
                alt={altFor(included.image.src)}
                width={included.image.width}
                height={included.image.height}
                sizes="(min-width: 1024px) 660px, (min-width: 768px) 34vw, 100vw"
                className="block h-auto w-full rounded-lg"
              />
              {/* TTI's own sample report, under the picture (Mel, 2026-12-15). The note says whose it is: the picture above is
                  BBTx's mockup, and neither is the report a client receives. */}
              <p className={`mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1 ${STEP.small}`}>
                <a href={included.sample.href} target="_blank" rel="noopener noreferrer" className={`${TEXT_LINK} ${TAP}`}>
                  {included.sample.label}
                </a>
                <span className={GREY}>{included.sample.note}</span>
              </p>
            </div>

            <div className="col-span-4 md:col-span-3 md:col-start-4 md:row-start-2 md:self-center lg:col-span-1 lg:col-start-2 lg:row-start-2 lg:self-start">
              <h3 className={`text-balance font-medium ${STEP.lead}`}>{page.name}</h3>
              <ul role="list" className={`mt-4 flex flex-col gap-2 ${STEP.body}`}>
                {included.items.map((parts, i) => (
                  <li key={i}>
                    <Parts parts={parts} approved={page.termsApproved} />
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                <p className={`font-normal lining-nums tabular-nums ${STEP.force}`}>
                  <Term name="fee" />
                </p>
                <Cta placement="bottom" />
              </div>
            </div>

            {pac ? (
              <div className="col-span-4 md:col-span-6 md:row-start-3 lg:col-span-2 lg:col-start-1 lg:row-start-4 xl:col-span-1 xl:col-start-2 xl:row-start-3 xl:self-start">
                {/* Flat, with no frame, depth or rule. The red link is the second action; the button above stays the only filled one. */}
                <div className={`${INSET} px-6 py-6 md:px-8 md:py-7`}>
                  {/* Phone, tablet, and again from 1280px: the sentence and then the link. From 1024 to 1279px the inset runs under both
                      columns, so the link moves to the right of the sentence. */}
                  <div className="lg:grid lg:grid-cols-12 lg:items-end lg:gap-x-6 xl:block">
                    <p className={`text-pretty ${STEP.body} ${MEASURE_WIDE} lg:col-span-8`}>
                      {alt.before}
                      <strong className="font-medium sm:whitespace-nowrap">{pac.name}</strong>
                      {alt.after}
                    </p>
                    <p className={`mt-4 ${STEP.body} lg:col-span-4 lg:col-start-9 lg:mt-0 xl:mt-5`}>
                      <a href={`/offerings/${pac.slug}`} className={`${TEXT_LINK} ${TAP} text-[#ca3726]`}>
                        {alt.link.slice(0, alt.link.lastIndexOf(" ") + 1)}
                        {/* The last word and the arrow never part. */}
                        <span className="whitespace-nowrap">
                          {alt.link.slice(alt.link.lastIndexOf(" ") + 1)}
                          <svg
                            aria-hidden="true"
                            viewBox="0 0 12 12"
                            className="ml-1.5 inline-block h-[0.6em] w-[0.6em]"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                          >
                            <path d="M2.5 9.5 9.5 2.5M3.5 2.5h6v6" />
                          </svg>
                        </span>
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        </section>

        {/* 6. Arranged like the homepage FAQ: the heading on top, the questions under it, then one line and the button.
            The block is columns 2 to 11 (909px, about the homepage's 56rem column), so it is centred on the page and
            its edges sit on grid columns; the text inside stays flush left, as DESIGN.md asks. */}
        <section aria-labelledby="questions">
          <div className={`${WIDE} ${GRID} content-center gap-y-12 ${SCREEN} ${SECTION}`}>
            <RevealHeading id="questions" className={`${FULL} lg:col-span-10 lg:col-start-2 ${H2}`}>
              {page.faqHeading}
            </RevealHeading>
            <div className={`${FULL} lg:col-span-10 lg:col-start-2`}>
              <Questions
                measure={MEASURE_WIDE}
                items={faqs.map((f) => ({
                  ...f,
                  lead: "lead" in f && f.lead ? <Parts parts={f.lead} approved={page.termsApproved} /> : undefined,
                  // A link to the collection page is shown only where that page can be visited.
                  links: "links" in f && f.links ? f.links.filter((l) => !("needs" in l) || SHOW_ASSESSMENTS) : undefined,
                }))}
              />
              <p className={`mt-24 ${MEASURE} text-pretty ${STEP.lead}`}>
                {close.text} <Parts parts={close.duration} approved={page.termsApproved} />
              </p>
              <div className="mt-8">
                <Cta placement="bottom" />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
