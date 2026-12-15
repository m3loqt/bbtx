"use client";

// The primary button (DESIGN.md): verb plus object, no arrow. It opens the contact form with this
// assessment pre-selected and under the same words. An inquiry, not a booking or a payment.

import { trackEvent } from "@/lib/analytics";
import { STEP } from "@/lib/design/grid";
import type { AssessmentInquiry } from "@/lib/promo/inquiry-labels";

export function InquiryButton({
  label,
  inquiry,
  offeringId,
  placement,
}: {
  label: string;
  inquiry: AssessmentInquiry;
  offeringId: string;
  placement: "top" | "bottom";
}) {
  return (
    <button
      type="button"
      onClick={() => {
        // Only fixed values are sent: never anything a visitor typed.
        trackEvent("offering_cta_click", { offering_id: offeringId, inquiry_type: inquiry, placement });
        window.dispatchEvent(new CustomEvent("openContact", { detail: { inquiry, title: label } }));
      }}
      className={`inline-flex min-h-14 items-center justify-center rounded-md bg-[#ca3726] px-8 py-2 font-medium text-white transition-colors hover:bg-[#a82e20] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ca3726] ${STEP.body}`}
    >
      {label}
    </button>
  );
}
