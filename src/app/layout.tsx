import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import JsonLd from "@/components/JsonLd";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/site";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
  display: "swap",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "InvoKit — Free Invoice Generator | Create PDF Invoices Online",
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Free invoice generator: create professional PDF invoices, estimates and receipts in seconds, plus GST and VAT calculators and an ABN checker. No signup required.",
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  formatDetection: { telephone: false, email: false, address: false },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: "InvoKit — Free Invoice Generator & Business Tools",
    description:
      "Create invoices, estimates and receipts online free, with GST/VAT tools and an ABN checker. No signup required.",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "InvoKit — Free Invoice Generator & Business Tools",
    description: "Free invoices, estimates, receipts, GST/VAT calculators and ABN checker. No signup. Instant PDF.",
    images: [OG_IMAGE.url],
  },
  icons: {
    apple: "/apple-touch-icon.png",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  // No site-wide canonical: each page declares its own, so nothing inherits the homepage URL.
};

export const viewport: Viewport = {
  themeColor: "#2563eb",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <SiteHeader />
        <main id="main" className="min-h-screen">
          {children}
        </main>
        <SiteFooter />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Organization",
            name: SITE_NAME,
            url: `${SITE_URL}/`,
            logo: `${SITE_URL}/apple-touch-icon.png`,
            description:
              "Free online invoicing toolkit: invoice, estimate and receipt generators, GST and VAT calculators, and an ABN checker.",
          }}
        />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: SITE_NAME,
            url: `${SITE_URL}/`,
          }}
        />
      </body>
    </html>
  );
}
