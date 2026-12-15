"use client";

// Opens the contact form without choosing a service, for someone who does not know which one they need.

import { ArrowRight } from "lucide-react";

export function ContactButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new CustomEvent("openContact", { detail: { inquiry: "General Inquiry" } }))}
      className="group inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-md bg-[#C8102E] px-8 py-3 text-[1.0625rem] font-medium text-white transition-colors hover:bg-[#A60D26] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111] sm:w-auto"
    >
      {label}
      <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" strokeWidth={1.75} aria-hidden="true" />
    </button>
  );
}
