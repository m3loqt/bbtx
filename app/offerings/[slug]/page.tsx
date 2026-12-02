import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { notFound } from "next/navigation";
import { Nav } from "@/app/components/Nav";
import { Footer } from "@/app/components/Footer";
import { JsonLd } from "@/app/components/JsonLd";
import { FAQ } from "@/app/sections/FAQ";
import { CTA } from "@/app/sections/CTA";
import { TEAM } from "@/app/team/team-data";
import { altFor } from "@/lib/seo/image-alt";
import {
  OFFERINGS,
  getOffering,
  offeringUrl,
  type Fee,
  type ListItem,
  type StandardOffering,
  type Step,
  type WorkshopOffering,
} from "@/lib/offerings/offerings";
import { serif } from "../fonts";
import { OfferingCta } from "./OfferingCta";

type Params = { slug: string };

// Only the four offerings exist; anything else under /offerings is a 404.
export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return OFFERINGS.map((o) => ({ slug: o.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const offering = getOffering(slug);
  if (!offering) return {};
  const url = offeringUrl(offering.slug);
  return {
    title: offering.name,
    description: offering.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      title: `${offering.name} | BBTx`,
      description: offering.metaDescription,
      images: [{ url: offering.hero.og, width: 1200, height: 630, alt: altFor(offering.hero.image) }],
    },
    twitter: { card: "summary_large_image", title: `${offering.name} | BBTx`, description: offering.metaDescription, images: [offering.hero.og] },
  };
}

export default async function OfferingPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const offering = getOffering(slug);
  if (!offering) notFound();

  return (
    <div className="min-h-screen bg-white text-[#111111]">
      <Nav />

      {/* Full-bleed hero. id="hero" lets the site nav stay transparent over it until you scroll past. */}
      <section
        id="hero"
        className="relative h-[54.4svh] max-h-[576px] min-h-[432px] w-full overflow-hidden bg-black md:h-[51.2svh] md:min-h-[384px] md:max-h-[560px]"
      >
        <Image
          src={offering.hero.image}
          alt={altFor(offering.hero.image)}
          fill
          priority
          sizes="(min-width: 1920px) 1920px, 100vw"
          quality={80}
          className="object-cover"
          style={{ objectPosition: offering.hero.position }}
        />
        {/* Two soft shades: the top keeps the nav readable, the bottom keeps the headline readable on every image. */}
        <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-black/60 to-transparent" aria-hidden="true" />
        <div
          className="absolute inset-x-0 bottom-0 h-[94%]"
          style={{ background: "linear-gradient(to top, rgba(0,0,0,.92) 0%, rgba(0,0,0,.78) 42%, rgba(0,0,0,.44) 74%, rgba(0,0,0,0) 100%)" }}
          aria-hidden="true"
        />

        {/* The headline sits at the bottom left, on the same left edge and width as the text column below. */}
        <div className="absolute inset-x-0 bottom-0">
          <div className="mx-auto w-full max-w-[720px] px-6 pb-10">
            <Header name={offering.name} eyebrow={offering.eyebrow} tagline={offering.tagline} />
          </div>
        </div>
      </section>

      <main>
        {offering.layout === "standard" && offering.offerSummary && <OfferStrip offering={offering} />}
        {offering.layout === "workshop" && <OptionsStrip offering={offering} />}
        <article className="mx-auto w-full max-w-[720px] px-6 pb-20 pt-12 md:pt-16">
          <Paragraphs items={offering.intro} />
          {/* On the two-option page the card follows the opening, so it supports both the workshop and the analysis. */}
          {offering.layout === "workshop" && offering.aboutGrant && <AboutGrant />}
          {offering.layout === "standard" ? (
            <StandardBody offering={offering} />
          ) : (
            <WorkshopBody offering={offering} />
          )}
        </article>
        {offering.layout === "workshop" && <PrivateSection offering={offering} />}

        {/* The homepage FAQ with this offering's five questions: the last section, directly above the footer. */}
        <JsonLd data={faqJsonLd(offering.faqs)} />
        <FAQ items={offering.faqs} eyebrow={offering.name} accent="#C8102E" compact />
        {offering.layout === "standard" && offering.closing && <CTA inquiry={offering.cta.inquiry} />}
      </main>

      <Footer />
    </div>
  );
}

function Header({ name, eyebrow, tagline }: { name: string; eyebrow: string; tagline: string }) {
  return (
    <header>
      <div className="flex items-center gap-4">
        <span className="h-[2px] w-10 shrink-0 bg-[#C8102E]" aria-hidden="true" />
        <p className="text-xs font-medium tracking-[0.14em] text-white">{eyebrow}</p>
      </div>
      <h1
        className={`${serif.className} mt-5 text-balance text-[clamp(2.375rem,6.4vw,4.25rem)] font-medium leading-[1.02] tracking-[-0.02em] text-white`}
      >
        <NoBreakHyphens text={name} />
      </h1>
      <p className="mt-4 text-balance text-[clamp(1.125rem,2.4vw,1.625rem)] leading-snug text-white/85">{tagline}</p>
    </header>
  );
}

/** Keeps a hyphenated word such as "AI-Driven" on one line, so a headline never breaks as "AI-" / "Driven". */
function NoBreakHyphens({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((word, i) => (
        <span key={i}>
          {word.includes("-") ? <span className="whitespace-nowrap">{word}</span> : word}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </>
  );
}

function Paragraphs({ items, className = "" }: { items: readonly string[]; className?: string }) {
  return (
    <div className={`space-y-6 text-[1.1875rem] leading-[1.7] text-[#333333] ${className}`}>
      {items.map((text) => (
        <p key={text}>{text}</p>
      ))}
    </div>
  );
}

/** A section heading. Serif, with generous space above it. */
function SectionHeading({ children, level = 2 }: { children: React.ReactNode; level?: 2 | 3 }) {
  const Tag = level === 2 ? "h2" : "h3";
  return (
    <Tag className={`${serif.className} mt-16 text-[1.75rem] font-medium leading-tight tracking-[-0.01em] text-[#111111] md:text-[2rem]`}>
      {children}
    </Tag>
  );
}

/**
 * A list of short items: one per row, no dividers, a small red dot to lead each. An item is plain text, or a short
 * title with one sentence under it (the list then gets a little more room between rows).
 */
function Checklist({ items }: { items: readonly ListItem[] }) {
  const titled = items.some((item) => typeof item !== "string");
  return (
    <ul className={`mt-6 ${titled ? "space-y-6" : "space-y-4"}`}>
      {items.map((item) => {
        const title = typeof item === "string" ? null : item.title;
        const text = typeof item === "string" ? item : item.text;
        return (
          <li key={title ?? text} className="flex items-start gap-4 text-[1.125rem] leading-snug text-[#222222]">
            <span className="mt-[0.5em] h-1.5 w-1.5 shrink-0 rounded-full bg-[#C8102E]" aria-hidden="true" />
            {title ? (
              <div>
                <p className="font-medium text-[#111111]">{title}</p>
                <p className="mt-1 text-[1.0625rem] leading-[1.65] text-[#444444]">{text}</p>
              </div>
            ) : (
              <span>{text}</span>
            )}
          </li>
        );
      })}
    </ul>
  );
}

/** The price, large, with its button beside it (below on a phone). No rule above it: the space does the separating. */
function PriceBar({ fee, summary, children }: { fee: Fee; summary?: string; children: React.ReactNode }) {
  return (
    <div className="mt-16 flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
      <div>
        {fee.label && <p className="text-sm font-medium tracking-[0.04em] text-[#555555]">{fee.label}</p>}
        <p className="flex items-baseline gap-3">
          <span className={`${serif.className} text-[3.5rem] font-medium leading-none tracking-[-0.02em] text-[#111111] md:text-[4rem]`}>
            {fee.amount}
          </span>
          {fee.note && <span className="text-base text-[#555555]">{fee.note}</span>}
        </p>
        {summary && <p className="mt-3 max-w-[22rem] text-balance text-base leading-snug text-[#444444]">{summary}</p>}
      </div>
      {children}
    </div>
  );
}

/**
 * Price, one line about what it is, and the button, in a strip directly under the hero, so nobody has to
 * scroll to learn the cost or how to start. The closing price and button further down stay.
 */
function OfferStrip({ offering }: { offering: StandardOffering }) {
  return (
    <section aria-label="Price and how to start" className="border-b border-black/10 bg-white">
      <div className="mx-auto w-full max-w-[720px] px-6 py-7">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className={`${serif.className} text-[2.75rem] font-medium leading-none tracking-[-0.02em] text-[#111111]`}>
              {offering.fee.amount}
            </p>
            <p className="mt-3 text-balance text-base leading-snug text-[#444444]">{offering.offerSummary}</p>
          </div>
          {/* The wrapper keeps the button at its natural width beside the text; on a phone it spans the row. */}
          <div className="sm:shrink-0">
            <OfferingCta label={offering.cta.topLabel ?? offering.cta.label} inquiry={offering.cta.inquiry} offeringId={offering.id} placement="top" />
          </div>
        </div>
        {offering.cta.note && <p className="mt-4 text-sm leading-snug text-[#555555]">{offering.cta.note}</p>}
      </div>
    </section>
  );
}

/**
 * The two options of a two-option page, each with its price, one line and its own button, directly under the hero, so
 * a visitor sees both before scrolling. Same type and spacing as the one-option strip; the first is the primary button.
 */
function OptionsStrip({ offering }: { offering: WorkshopOffering }) {
  const rows = [
    { key: "workshop", ...offering.strip.workshop, fee: offering.workshop.fee, cta: offering.workshop.cta, option: "workshop", variant: "primary" },
    { key: "private", ...offering.strip.private, fee: offering.private.fee, cta: offering.private.cta, option: "private_analysis", variant: "secondary" },
  ] as const;
  return (
    <section aria-label="Prices and how to start" className="border-b border-black/10 bg-white">
      <div className="mx-auto w-full max-w-[720px] px-6 py-7">
        <div className="space-y-9">
          {rows.map((row) => (
            <div key={row.key} className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-medium tracking-[0.04em] text-[#555555]">{row.label}</p>
                <p className="mt-1 flex items-baseline gap-3">
                  <span className={`${serif.className} text-[2.75rem] font-medium leading-none tracking-[-0.02em] text-[#111111]`}>
                    {row.fee.amount}
                  </span>
                  {row.fee.note && <span className="text-base text-[#555555]">{row.fee.note}</span>}
                </p>
                <p className="mt-3 max-w-[22rem] text-balance text-base leading-snug text-[#444444]">{row.summary}</p>
              </div>
              <div className="sm:shrink-0">
                <OfferingCta
                  label={row.cta.label}
                  inquiry={row.cta.inquiry}
                  offeringId={offering.id}
                  option={row.option}
                  variant={row.variant}
                  placement="top"
                />
              </div>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm leading-snug text-[#555555]">{offering.strip.note}</p>
      </div>
    </section>
  );
}

/** The process as a numbered list: a red numeral, a short title, one or two sentences. */
function Steps({ items }: { items: readonly Step[] }) {
  return (
    <ol className="mt-8 space-y-8">
      {items.map((step, i) => (
        <li key={step.title} className="grid grid-cols-[3rem_1fr]">
          <span className={`${serif.className} pt-0.5 text-[1.5rem] font-medium leading-none text-[#C8102E]`} aria-hidden="true">
            {String(i + 1).padStart(2, "0")}
          </span>
          <div>
            <h3 className="text-[1.1875rem] font-medium leading-snug text-[#111111]">{step.title}</h3>
            <p className="mt-2 text-[1.0625rem] leading-[1.65] text-[#444444]">{step.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/**
 * Who is behind BBTx, before the price: his published photo and role, one sentence the site already uses (the
 * homepage testimonials panel), and a link to the full profile. Short on purpose: repeating the whole bio here
 * would make the link pointless. Tight padding so the photo can be large. A soft panel, not a ruled box.
 */
function AboutGrant() {
  const grant = TEAM.grant;
  return (
    <section aria-labelledby="about-grant" className="mt-16 rounded-2xl bg-[#F6F6F6] p-4 sm:p-5">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-6">
        <div className="relative aspect-[4/5] w-44 shrink-0 overflow-hidden rounded-xl sm:w-52">
          <Image
            src={grant.photo}
            alt={altFor("/grantt.jpg")}
            fill
            // The source is a wide shot, so object-cover crops it to a portrait window around him. No CSS zoom: it
            // magnifies a compressed JPEG and looks pixelated. The card is 208 x 260, so the visible picture is about
            // 390 CSS px wide; `sizes` asks the optimizer for that (about 830 px on a Retina screen), not the full 2048.
            sizes="400px"
            className="object-cover"
            style={{ objectPosition: "74% 50%" }}
          />
        </div>
        <div>
          <h2 id="about-grant" className={`${serif.className} text-[1.625rem] font-medium leading-tight tracking-[-0.01em] text-[#111111] md:text-[1.75rem]`}>
            About Dr. Grant Tate
          </h2>
          <p className="mt-1 text-base text-[#555555]">{grant.role}</p>
          <p className="mt-4 text-pretty text-[1.0625rem] leading-[1.65] text-[#333333]">{grant.summary}</p>
          <Link
            href={`/team/${grant.slug}`}
            className="mt-1.5 inline-flex items-center gap-2 py-2.5 text-[1.0625rem] font-medium text-[#111111] underline decoration-black/30 underline-offset-4 transition-colors hover:text-[#C8102E] hover:decoration-[#C8102E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
          >
            View Grant&apos;s full profile
            <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function StandardBody({ offering }: { offering: StandardOffering }) {
  return (
    <>
      {offering.fit && (
        <>
          <SectionHeading>{offering.fit.heading}</SectionHeading>
          <Checklist items={offering.fit.items} />
        </>
      )}

      <SectionHeading>What&apos;s Included</SectionHeading>
      <Checklist items={offering.included} />
      {offering.includedNote && <p className="mt-6 text-[1.0625rem] leading-[1.65] text-[#555555]">{offering.includedNote}</p>}

      <SectionHeading>How It Works</SectionHeading>
      {offering.steps ? <Steps items={offering.steps} /> : <Paragraphs items={offering.how ?? []} className="mt-6" />}

      {offering.aboutGrant && <AboutGrant />}

      <PriceBar fee={offering.fee} summary={offering.closingSummary}>
        {/* The wrapper keeps the button at its natural width beside the price (a longer label would otherwise wrap); on a phone it spans the row. */}
        <div className="sm:shrink-0">
          <OfferingCta label={offering.cta.label} inquiry={offering.cta.inquiry} offeringId={offering.id} />
        </div>
      </PriceBar>
      {offering.cta.note && <p className="mt-4 text-sm leading-snug text-[#555555] sm:text-right">{offering.cta.note}</p>}

      {offering.related && (
        <aside className="mt-14">
          <p className="text-[1.0625rem] leading-[1.65] text-[#444444]">{offering.related.text}</p>
          <Link
            href={offering.related.href}
            className="mt-1.5 inline-flex items-center gap-2 py-2.5 text-[1.0625rem] font-medium text-[#111111] underline decoration-black/30 underline-offset-4 transition-colors hover:text-[#C8102E] hover:decoration-[#C8102E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
          >
            {offering.related.label}
            <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </Link>
        </aside>
      )}
    </>
  );
}

function WorkshopBody({ offering }: { offering: WorkshopOffering }) {
  const w = offering.workshop;
  return (
    <>
      <SectionHeading>{w.heading}</SectionHeading>
      <Paragraphs items={w.paragraphs} className="mt-6" />

      <SectionHeading level={3}>{w.coverHeading}</SectionHeading>
      <Checklist items={w.cover} />
      <p className="mt-8 text-[1.1875rem] leading-[1.7] text-[#333333]">{w.closing}</p>

      <PriceBar fee={w.fee}>
        <OfferingCta label={w.cta.label} inquiry={w.cta.inquiry} offeringId={offering.id} option="workshop" />
      </PriceBar>
    </>
  );
}

/** The private option, set apart on a light band so it reads as the second choice. */
function PrivateSection({ offering }: { offering: WorkshopOffering }) {
  const p = offering.private;
  return (
    <section className="border-t border-black/10 bg-[#F6F6F6]">
      <div className="mx-auto w-full max-w-[720px] px-6 pb-24 pt-16 md:pt-20">
        <p className="text-[1.0625rem] text-[#666666]">{p.kicker}</p>
        <h2 className={`${serif.className} mt-3 text-balance text-[clamp(2rem,4.6vw,2.875rem)] font-medium leading-[1.05] tracking-[-0.02em] text-[#111111]`}>
          {p.heading}
        </h2>
        <Paragraphs items={p.paragraphs} className="mt-8" />

        <SectionHeading level={3}>What&apos;s Included</SectionHeading>
        <Checklist items={p.included} />
        <p className="mt-8 text-[1.1875rem] leading-[1.7] text-[#333333]">{p.closing}</p>

        <PriceBar fee={p.fee}>
          <OfferingCta label={p.cta.label} inquiry={p.cta.inquiry} offeringId={offering.id} option="private_analysis" variant="secondary" />
        </PriceBar>
        {p.cta.note && <p className="mt-4 text-sm leading-snug text-[#555555] sm:text-right">{p.cta.note}</p>}
      </div>
    </section>
  );
}

/** FAQPage data for exactly the questions and answers shown on the page. */
function faqJsonLd(faqs: readonly { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}
