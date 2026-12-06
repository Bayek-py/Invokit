import type { MetadataRoute } from "next";
import { GUIDES } from "@/content/guides";
import { TEMPLATE_CONTENT } from "@/content/templates";
import { absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

type Freq = MetadataRoute.Sitemap[number]["changeFrequency"];

/** Bump when a page's content meaningfully changes, so lastmod stays trustworthy for crawlers. */
const SITE_UPDATED = "2026-12-07";

const PAGES: { path: string; priority: number; changeFrequency: Freq }[] = [
  { path: "/", priority: 1.0, changeFrequency: "weekly" },
  { path: "/invoice-generator/", priority: 0.9, changeFrequency: "weekly" },
  { path: "/estimate-generator/", priority: 0.8, changeFrequency: "monthly" },
  { path: "/receipt-generator/", priority: 0.8, changeFrequency: "monthly" },
  { path: "/invoice-templates/", priority: 0.9, changeFrequency: "weekly" },
  { path: "/guides/", priority: 0.8, changeFrequency: "weekly" },
  { path: "/tools/gst-calculator/", priority: 0.8, changeFrequency: "monthly" },
  { path: "/tools/abn-lookup/", priority: 0.8, changeFrequency: "monthly" },
  { path: "/tools/vat-calculator/", priority: 0.7, changeFrequency: "monthly" },
  { path: "/invoice-generator/australia/", priority: 0.8, changeFrequency: "monthly" },
  { path: "/invoice-generator/uk/", priority: 0.8, changeFrequency: "monthly" },
  { path: "/invoice-generator/us/", priority: 0.8, changeFrequency: "monthly" },
  { path: "/invoice-generator/canada/", priority: 0.7, changeFrequency: "monthly" },
  { path: "/invoice-generator/india/", priority: 0.7, changeFrequency: "monthly" },
  { path: "/invoice-generator/freelancers/", priority: 0.8, changeFrequency: "monthly" },
  { path: "/invoice-generator/small-business/", priority: 0.8, changeFrequency: "monthly" },
  { path: "/invoice-generator/contractors/", priority: 0.7, changeFrequency: "monthly" },
  { path: "/privacy/", priority: 0.2, changeFrequency: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...PAGES.map((p) => ({
      url: absoluteUrl(p.path),
      lastModified: SITE_UPDATED,
      changeFrequency: p.changeFrequency,
      priority: p.priority,
    })),
    ...TEMPLATE_CONTENT.map((t) => ({
      url: absoluteUrl(`/invoice-templates/${t.slug}/`),
      lastModified: SITE_UPDATED,
      changeFrequency: "monthly" as Freq,
      priority: 0.7,
    })),
    ...GUIDES.map((g) => ({
      url: absoluteUrl(`/guides/${g.slug}/`),
      lastModified: g.updated,
      changeFrequency: "monthly" as Freq,
      priority: 0.7,
    })),
  ];
}
