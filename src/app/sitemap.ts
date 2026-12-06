import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

type Freq = MetadataRoute.Sitemap[number]["changeFrequency"];

const PAGES: { path: string; priority: number; changeFrequency: Freq }[] = [
  { path: "/", priority: 1.0, changeFrequency: "weekly" },
  { path: "/invoice-generator/", priority: 0.9, changeFrequency: "weekly" },
  { path: "/estimate-generator/", priority: 0.8, changeFrequency: "weekly" },
  { path: "/receipt-generator/", priority: 0.8, changeFrequency: "weekly" },
  { path: "/tools/gst-calculator/", priority: 0.8, changeFrequency: "monthly" },
  { path: "/tools/abn-lookup/", priority: 0.8, changeFrequency: "monthly" },
  { path: "/tools/vat-calculator/", priority: 0.7, changeFrequency: "monthly" },
  { path: "/invoice-generator/australia/", priority: 0.8, changeFrequency: "monthly" },
  { path: "/invoice-generator/freelancers/", priority: 0.8, changeFrequency: "monthly" },
  { path: "/invoice-generator/small-business/", priority: 0.8, changeFrequency: "monthly" },
  { path: "/invoice-generator/contractors/", priority: 0.7, changeFrequency: "monthly" },
  { path: "/invoice-generator/uk/", priority: 0.8, changeFrequency: "monthly" },
  { path: "/invoice-generator/us/", priority: 0.8, changeFrequency: "monthly" },
  { path: "/invoice-generator/canada/", priority: 0.7, changeFrequency: "monthly" },
  { path: "/invoice-generator/india/", priority: 0.7, changeFrequency: "monthly" },
  { path: "/privacy/", priority: 0.3, changeFrequency: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return PAGES.map((p) => ({
    url: absoluteUrl(p.path),
    lastModified,
    changeFrequency: p.changeFrequency,
    priority: p.priority,
  }));
}
