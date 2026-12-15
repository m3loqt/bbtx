// Pieces the assessment pages share. A new assessment page composes these; it is not a template.

import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { Minus, Plus } from "lucide-react";
import { serif } from "@/app/offerings/fonts";
import { SHOW_PLACEHOLDERS } from "@/lib/assessments/status";
import { PROPOSED, type Part } from "@/lib/assessments/assessments";
import { CONTAINER, MEASURE, STEP } from "@/lib/design/grid";

export { CONTAINER };
export const SPLIT = "grid gap-y-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-x-16";

export const H2 = `${serif.className} text-balance text-[clamp(2.125rem,3.8vw,3.25rem)] font-medium leading-[1.08] tracking-[-0.02em]`;

const LINK =
  "font-medium text-[#111111] underline decoration-black/30 underline-offset-4 transition-colors hover:decoration-[#111111] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ca3726]";

export function TextLink({ className = "", ...props }: ComponentProps<typeof Link>) {
  return <Link {...props} className={`inline-block py-2.5 ${LINK} ${className}`} />;
}

const DOTTED = "underline decoration-dotted decoration-1 decoration-[#555555] underline-offset-4";

/**
 * A proposed value that Grant has not approved: a dotted underline, in local development only. Anywhere else, and
 * once the terms are approved, it is plain text.
 */
export function Draft({ children, approved = false }: { children: ReactNode; approved?: boolean }) {
  if (!SHOW_PLACEHOLDERS || approved) return <>{children}</>;
  return <span className={DOTTED}>{children}</span>;
}

/** Stands where a detail that nobody has proposed yet will go: a grey note with the same dotted underline. Local development only. */
export function Placeholder({ children }: { children: ReactNode }) {
  if (!SHOW_PLACEHOLDERS) return null;
  return <span className={`${STEP.small} text-[#555555] ${DOTTED}`}>Draft: {children}</span>;
}

/** A run of copy in which the proposed terms carry the draft marker. */
export function Parts({ parts, approved = false }: { parts: readonly Part[]; approved?: boolean }) {
  return (
    <>
      {parts.map((part, i) =>
        typeof part === "string" ? (
          <span key={i}>{part}</span>
        ) : (
          <Draft key={i} approved={approved}>
            {PROPOSED[part.term]}
          </Draft>
        ),
      )}
    </>
  );
}

/** Questions and answers as native disclosures: they work without JavaScript and every answer is in the page. */
export function Questions({
  items,
  measure = MEASURE,
}: {
  items: readonly { question: string; answer: string; lead?: ReactNode; missing?: string; links?: readonly { label: string; href: string }[] }[];
  /** The width class of an answer. The collection page keeps the default; the Driving Forces page passes a wider one. */
  measure?: string;
}) {
  return (
    <div className="kit-accordion divide-y divide-black/10">
      {items.map((item) => (
        <details key={item.question} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ca3726] [&::-webkit-details-marker]:hidden">
            <h3 className={`font-medium ${STEP.body}`}>{item.question}</h3>
            <Plus className="h-5 w-5 shrink-0 group-open:hidden" strokeWidth={1.5} aria-hidden="true" />
            <Minus className="hidden h-5 w-5 shrink-0 group-open:block" strokeWidth={1.5} aria-hidden="true" />
          </summary>
          <div className="pb-6">
            <p className={`${measure} text-pretty ${STEP.body}`}>
              {item.lead}
              {item.answer}
              {item.missing && (
                <>
                  {" "}
                  <Placeholder>{item.missing}</Placeholder>
                </>
              )}
            </p>
            {item.links?.map((link) => (
              <TextLink key={link.href} href={link.href} className={`mr-8 mt-2 ${STEP.body}`}>
                {link.label}
              </TextLink>
            ))}
          </div>
        </details>
      ))}
    </div>
  );
}

/** FAQPage data for exactly the questions and answers shown on the page. */
export function faqJsonLd(faqs: readonly { question: string; answer: string }[]) {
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
