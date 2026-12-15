import type { MetadataRoute } from "next";
import { getPublishedBlogs } from "@/lib/admin/queries";
import { ASSESSMENT_STATUS } from "@/lib/assessments/status";

const BASE_URL = "https://www.bbtx.ai";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const blogs = await getPublishedBlogs();
  const blogEntries: MetadataRoute.Sitemap = blogs
    .filter((b) => b.slug)
    .map((b) => ({
      url: `${BASE_URL}/chaotic-confluence/${b.slug}`,
      lastModified: new Date(b.updated_at),
      changeFrequency: "monthly",
      priority: 0.6,
    }));

  return [
    {
      url: BASE_URL,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${BASE_URL}/services`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/services/organizational-assessment`,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/services/strategy-advisory`,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/services/leadership-development`,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/services/ai-integration`,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/services/implementation-support`,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/services/executive-recruitment`,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/offerings/digital-twin-assessment`,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/offerings/personal-assessment-coaching`,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/offerings/ai-workflow-design-coaching`,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/offerings/staying-relevant`,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    // Assessment pages are listed only once published (lib/assessments/status.ts).
    ...(ASSESSMENT_STATUS.collection === "published"
      ? [{ url: `${BASE_URL}/assessments`, changeFrequency: "monthly" as const, priority: 0.85 }]
      : []),
    ...(ASSESSMENT_STATUS.drivingForces === "published"
      ? [{ url: `${BASE_URL}/assessments/driving-forces`, changeFrequency: "monthly" as const, priority: 0.9 }]
      : []),
    {
      url: `${BASE_URL}/coaching`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/courses`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/digital-twin-snapshot`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/about`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/whitepapers`,
      changeFrequency: "weekly",
      priority: 0.6,
    },
    {
      url: `${BASE_URL}/chaotic-confluence`,
      changeFrequency: "weekly",
      priority: 0.6,
    },
    {
      url: `${BASE_URL}/resources`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${BASE_URL}/resources/ai-readiness-assessment`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    ...blogEntries,
    {
      url: `${BASE_URL}/newsletter`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${BASE_URL}/team/grant`,
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${BASE_URL}/team/kaye`,
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${BASE_URL}/team/mel`,
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${BASE_URL}/privacy`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/terms`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/cookies`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    // /links is noindex (a link-in-bio page), so it is deliberately not listed here.
  ];
}
