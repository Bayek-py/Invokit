import type { Metadata } from "next";

export const SITE_URL = "https://www.invokit.net";
export const SITE_NAME = "InvoKit";

/**
 * Public contact address shown on the privacy page.
 * Leave empty to hide the contact line until a mailbox exists.
 */
export const CONTACT_EMAIL = "";

/** Static share image in /public (1200×630). */
export const OG_IMAGE = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "InvoKit — free invoice generator and business toolkit",
};

/** Absolute URL for a site path. Paths should end with "/" (trailingSlash is on). */
export function absoluteUrl(path: string): string {
  return new URL(path, SITE_URL).toString();
}

interface PageMetaInput {
  /** Title without the " | InvoKit" suffix (the layout template adds it). */
  title: string;
  /** Use when the title already contains the brand and must not get the suffix. */
  absoluteTitle?: boolean;
  description: string;
  /** Site path with leading and trailing slash, e.g. "/invoice-generator/". */
  path: string;
  keywords?: string[];
  /** Shorter title for social cards; defaults to `title`. */
  socialTitle?: string;
}

/** Consistent per-page metadata: canonical, Open Graph and Twitter in one place. */
export function pageMetadata({
  title,
  absoluteTitle,
  description,
  path,
  keywords,
  socialTitle,
}: PageMetaInput): Metadata {
  const url = absoluteUrl(path);
  const shareTitle = socialTitle ?? (absoluteTitle ? title : `${title} | ${SITE_NAME}`);
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: SITE_NAME,
      url,
      title: shareTitle,
      description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description,
      images: [OG_IMAGE.url],
    },
  };
}

interface Crumb {
  name: string;
  path: string;
}

/** BreadcrumbList JSON-LD. Every crumb must be a real, indexable page. */
export function breadcrumbJsonLd(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path),
    })),
  };
}
