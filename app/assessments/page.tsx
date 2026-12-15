import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowDown, ArrowRight } from "lucide-react";
import { Nav } from "@/app/components/Nav";
import { Footer } from "@/app/components/Footer";
import { JsonLd } from "@/app/components/JsonLd";
import { KeepAiEnabled } from "@/app/components/KeepAiEnabled";
import { TrackedLink } from "@/app/components/TrackedLink";
import { serif } from "@/app/offerings/fonts";
import { TEAM } from "@/app/team/team-data";
import { altFor } from "@/lib/seo/image-alt";
import { absoluteUrl, breadcrumbList } from "@/lib/seo/schema";
import { COLLECTION as page, DRIVING_FORCES } from "@/lib/assessments/assessments";
import { ASSESSMENT_CATALOGUE, COMING_SOON } from "@/lib/assessments/catalogue";
import { ASSESSMENT_STATUS, SHOW_ASSESSMENTS, SHOW_DRIVING_FORCES } from "@/lib/assessments/status";
import { ContactButton } from "./_components/ContactButton";
import { CONTAINER, H2, Questions, SPLIT, TextLink, faqJsonLd } from "./_components/shared";

const URL = absoluteUrl("/assessments");
const DF_PATH = `/assessments/${DRIVING_FORCES.slug}`;

export const metadata: Metadata = {
  title: page.seo.title,
  description: page.seo.description,
  alternates: { canonical: URL },
  openGraph: {
    type: "website",
    url: URL,
    title: `${page.seo.title} | BBTx`,
    description: page.seo.description,
    images: [{ url: page.seo.og, width: 1200, height: 630, alt: altFor(page.hero.photo.src) }],
  },
  twitter: { card: "summary_large_image", title: `${page.seo.title} | BBTx`, description: page.seo.description, images: [page.seo.og] },
  robots: ASSESSMENT_STATUS.collection === "published" ? undefined : { index: false, follow: false },
};

const breadcrumbJsonLd = breadcrumbList([{ name: "Assessments", path: "/assessments" }]);

const RED_BUTTON =
  "group inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-md bg-[#C8102E] px-8 py-3 text-center text-[1.0625rem] font-medium leading-snug text-white transition-colors hover:bg-[#A60D26] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current sm:w-auto";

const ARROW = "h-5 w-5 shrink-0 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none";

/** The catalogue's rows share the page's two left edges: name, then what it looks at. */
const ROW = "grid gap-y-3 border-b border-black/10 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-x-10 lg:gap-x-16";

export default function AssessmentsPage() {
  if (!SHOW_ASSESSMENTS) notFound();

  const { hero, value, catalogue, feature, coaching, person, faqs, close } = page;
  const [featured, ...upcoming] = ASSESSMENT_CATALOGUE;
  const grant = TEAM.grant;

  return (
    <div className="min-h-screen bg-white text-[#111111] selection:bg-[#C8102E] selection:text-white">
      <JsonLd data={breadcrumbJsonLd} />
      <JsonLd data={faqJsonLd(faqs)} />
      <Nav heroTheme="light" instantFloat />

      <main>
        <section id="hero" className={`${CONTAINER} pb-20 pt-28 sm:pt-36 lg:pb-28 lg:pt-40`}>
          <div className="grid items-end gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
            <h1 className={`${serif.className} text-balance text-[clamp(2.5rem,5vw,4.25rem)] font-medium leading-[1.04] tracking-[-0.025em]`}>
              {hero.headline}
            </h1>
            <div>
              <p className="max-w-[30rem] text-pretty text-[1.1875rem] leading-[1.65] text-[#333333]">{hero.text}</p>
              <div className="mt-7">
                <a href="#assessments" className={RED_BUTTON}>
                  {hero.cta}
                  <ArrowDown className="h-5 w-5 shrink-0 transition-transform group-hover:translate-y-0.5 motion-reduce:transition-none" strokeWidth={1.75} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
          <figure className="mt-12 lg:mt-16">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm sm:aspect-[2/1] lg:aspect-[21/9]">
              <Image
                src={hero.photo.src}
                alt={altFor(hero.photo.src)}
                fill
                priority
                sizes="(min-width: 1160px) 1100px, 100vw"
                className="object-cover"
                style={{ objectPosition: hero.photo.position }}
              />
            </div>
            <figcaption className="mt-3 text-sm text-[#555555]">{hero.caption}</figcaption>
          </figure>
        </section>

        {/* Why take an assessment at all, before any one of them. */}
        <section aria-labelledby="value" className="bg-[#F6F6F6]">
          <div className={`${CONTAINER} py-20 lg:py-28`}>
            <h2 id="value" className={H2}>
              {value.heading}
            </h2>
            <p className={`${serif.className} mt-8 max-w-[56rem] text-pretty text-[clamp(1.5rem,3vw,2.5rem)] leading-[1.34]`}>{value.lead}</p>
            <div className="mt-10 grid gap-x-16 gap-y-4 border-t border-black/15 pt-8 md:grid-cols-2">
              <p className="max-w-[32rem] text-pretty text-[1.0625rem] leading-[1.7] text-[#333333]">{value.limit}</p>
              <p className="max-w-[32rem] text-pretty text-[1.0625rem] leading-[1.7] text-[#333333]">{value.practice}</p>
            </div>
          </div>
        </section>

        {/* The collection as a typeset index: the one on offer is set large, the rest are named quietly. */}
        <section id="assessments" aria-labelledby="catalogue" className={`${CONTAINER} scroll-mt-24 py-20 lg:py-28`}>
          <h2 id="catalogue" className={H2}>
            {catalogue.heading}
          </h2>
          <p className="mt-5 max-w-[34rem] text-pretty text-[1.125rem] leading-[1.65] text-[#444444]">{catalogue.intro}</p>

          <ul className="mt-10 border-t border-[#111111]">
            <li className={`${ROW} py-10 lg:py-14`}>
              <h3 className={`${serif.className} text-balance text-[clamp(2.25rem,4.2vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.025em]`}>{featured.name}</h3>
              <div className="md:pt-2">
                <p className="text-pretty text-[1.375rem] font-medium leading-snug">{featured.summary}</p>
                <p className="mt-3 max-w-[34rem] text-pretty text-[1.0625rem] leading-[1.7] text-[#444444]">{catalogue.drivingForces.detail}</p>
                {DRIVING_FORCES.engagement.fee && <p className={`${serif.className} mt-4 text-[1.75rem] leading-none`}>{DRIVING_FORCES.engagement.fee}</p>}
                {SHOW_DRIVING_FORCES && (
                  <TrackedLink
                    href={DF_PATH}
                    eventName="assessment_select"
                    eventParams={{ assessment_id: DRIVING_FORCES.id, placement: "catalogue" }}
                    className="group mt-4 inline-flex min-h-11 items-center gap-2 text-[1.0625rem] font-medium text-[#C8102E] underline decoration-[#C8102E]/40 underline-offset-4 hover:decoration-[#C8102E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
                  >
                    {catalogue.drivingForces.link}
                    <ArrowRight className={ARROW} strokeWidth={1.75} aria-hidden="true" />
                  </TrackedLink>
                )}
              </div>
            </li>
            {upcoming.map((entry) => (
              <li key={entry.slug} className={`${ROW} py-7`}>
                <h3 className={`${serif.className} text-balance text-[1.625rem] font-medium leading-tight tracking-[-0.01em] text-[#555555]`}>{entry.name}</h3>
                <div className="flex flex-col gap-2 lg:flex-row lg:items-baseline lg:justify-between lg:gap-8">
                  <p className="max-w-[30rem] text-pretty text-[1.0625rem] leading-[1.6] text-[#444444]">{entry.summary}</p>
                  <p className="shrink-0 text-[0.9375rem] text-[#666666]">{COMING_SOON}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Driving Forces, featured: why it matters now, and the way to its page. */}
        {SHOW_DRIVING_FORCES && (
          <section aria-labelledby="driving-forces" className="bg-[#161616] text-white">
            <div className={`${CONTAINER} grid gap-10 py-20 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center lg:gap-16 lg:py-32`}>
              <h2 id="driving-forces" className={`${serif.className} text-balance text-[clamp(2.5rem,5.4vw,4.5rem)] font-medium leading-[1.06] tracking-[-0.025em]`}>
                <KeepAiEnabled>{DRIVING_FORCES.hero.headline}</KeepAiEnabled>
              </h2>
              <div>
                <p className={`${serif.className} text-balance text-[1.5rem] leading-snug`}>{DRIVING_FORCES.name}</p>
                <p className="mt-5 text-pretty text-[1.0625rem] leading-[1.7] text-white/80">{DRIVING_FORCES.work.lede}</p>
                <p className="mt-4 text-pretty text-[1.0625rem] leading-[1.7] text-white/80">{feature.includes}</p>
                <div className="mt-8">
                  <TrackedLink href={DF_PATH} eventName="assessment_select" eventParams={{ assessment_id: DRIVING_FORCES.id, placement: "feature" }} className={RED_BUTTON}>
                    <span className="text-balance">{feature.link}</span>
                    <ArrowRight className={ARROW} strokeWidth={1.75} aria-hidden="true" />
                  </TrackedLink>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* A different thing to ask for: ruled off, with its own published fee. */}
        <section aria-labelledby="coaching" className={`${CONTAINER} pt-20 lg:pt-28`}>
          <div className="grid gap-10 border border-[#111111] p-6 sm:p-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-16 lg:p-14">
            <div>
              <h2 id="coaching" className={`${serif.className} text-balance text-[clamp(1.875rem,3vw,2.5rem)] font-medium leading-[1.12] tracking-[-0.015em]`}>
                {coaching.name}
              </h2>
              <p className="mt-5 text-pretty text-[1.1875rem] font-medium leading-snug">{coaching.lead}</p>
              <p className="mt-4 max-w-[36rem] text-pretty text-[1.0625rem] leading-[1.7] text-[#333333]">{coaching.summary}</p>
            </div>
            <div>
              <p className={`${serif.className} text-[2.75rem] leading-none`}>{coaching.fee}</p>
              <p className="mt-3 text-pretty text-[0.9375rem] leading-relaxed text-[#555555]">{coaching.note}</p>
              <Link
                href={coaching.href}
                className="group mt-6 inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-md border border-[#111111] px-5 py-3 text-center text-[1.0625rem] font-medium leading-snug text-[#111111] transition-colors hover:bg-[#111111] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
              >
                <span className="text-balance">{coaching.link}</span>
                <ArrowRight className={ARROW} strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <section aria-labelledby="person" className={`${CONTAINER} grid items-center gap-10 py-20 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 lg:py-28`}>
          <div className="relative aspect-[4/5] w-full max-w-[26rem] overflow-hidden rounded-sm">
            <Image
              src={person.photo.src}
              alt={altFor(person.photo.src)}
              fill
              sizes="(min-width: 768px) 800px, 190vw"
              className="object-cover"
              style={{ objectPosition: person.photo.position }}
            />
          </div>
          <div className="max-w-[36rem]">
            <h2 id="person" className={H2}>
              {person.heading}
            </h2>
            <p className="mt-7 text-pretty text-[1.1875rem] leading-[1.7] text-[#333333]">{DRIVING_FORCES.coach.paragraphs[0]}</p>
            <TextLink href={`/team/${grant.slug}`} className="mt-4">
              Read Grant’s full profile
            </TextLink>
          </div>
        </section>

        <section aria-labelledby="questions" className="border-t border-black/10">
          <div className={`${CONTAINER} ${SPLIT} py-20 lg:py-28`}>
            <h2 id="questions" className={H2}>
              Questions people ask
            </h2>
            <div>
              <Questions items={faqs} />
              <TextLink href="/services/organizational-assessment" className="mt-4">
                Organizational Assessment &amp; Analysis
              </TextLink>
            </div>
          </div>
        </section>

        <section aria-labelledby="close" className="bg-[#F6F6F6]">
          <div className={`${CONTAINER} py-20 text-center lg:py-28`}>
            <h2 id="close" className={H2}>
              {close.heading}
            </h2>
            <p className="mx-auto mt-6 max-w-[34rem] text-balance text-[1.125rem] leading-[1.7] text-[#333333]">{close.text}</p>
            <div className="mt-9">
              <ContactButton label={close.cta} />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
