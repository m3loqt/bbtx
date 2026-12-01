import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "About BBTx Consulting" },
  description:
    "BBTx Consulting is a Charlottesville, Virginia consulting practice led by Dr. Grant Tate. Learn about our team and how we help leaders navigate change.",
  openGraph: {
    title: "About BBTx | Our Story, Team, and Values",
    description:
      "Meet the team behind BBTx. Led by Dr. Grant Tate, we have spent decades helping leaders navigate transformational change across IBM, Bridgewater Innovation Group, and beyond.",
    url: "https://www.bbtx.ai/about",
  },
  alternates: {
    canonical: "https://www.bbtx.ai/about",
  },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
