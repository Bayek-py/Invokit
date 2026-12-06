import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import { absoluteUrl, breadcrumbJsonLd, pageMetadata } from "@/lib/site";
import VATCalculatorClient from "./VATCalculatorClient";

export const metadata = pageMetadata({
  title: "Free VAT Calculator — Add or Remove VAT & Sales Tax | InvoKit",
  absoluteTitle: true,
  description:
    "Free VAT calculator: add or remove VAT from any amount. UK (20% and 5%), popular EU rates and US state sales tax presets, or enter any rate for an instant result.",
  path: "/tools/vat-calculator/",
  keywords: [
    "VAT calculator",
    "UK VAT calculator",
    "reverse VAT calculator",
    "add VAT to price",
    "remove VAT from price",
    "EU VAT calculator",
    "sales tax calculator",
  ],
});

export default function VATCalculatorPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <nav aria-label="Breadcrumb" className="text-sm text-[var(--muted-foreground)] mb-6">
        <Link href="/" className="hover:text-[var(--foreground)]">
          Home
        </Link>
        <span className="mx-2" aria-hidden="true">/</span>
        <span className="text-[var(--foreground)]" aria-current="page">VAT / Sales Tax Calculator</span>
      </nav>

      <h1 className="text-3xl sm:text-4xl font-bold text-[var(--foreground)] mb-3">
        Free VAT &amp; Sales Tax Calculator
      </h1>
      <p className="text-[var(--muted-foreground)] mb-8 max-w-2xl">
        Add or remove VAT for the UK and EU, or work out US state sales tax, instantly.
      </p>

      <VATCalculatorClient />

      <div className="bg-[var(--brand-light)] border border-blue-200 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4 mb-12">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-[var(--brand)] text-white rounded-xl flex items-center justify-center flex-shrink-0">
            <FileText size={24} aria-hidden="true" />
          </div>
          <div>
            <h2 className="font-bold text-[var(--foreground)]">Need to send a VAT invoice?</h2>
            <p className="text-sm text-[var(--muted-foreground)]">
              Opens the invoice generator in GBP with 20% VAT. Free PDF download.
            </p>
          </div>
        </div>
        <Link
          href="/invoice-generator/?region=uk"
          className="flex-shrink-0 inline-flex items-center gap-2 bg-[var(--brand)] text-white font-semibold px-6 py-3 rounded-xl hover:bg-[var(--brand-dark)] transition-colors text-sm"
        >
          Create Invoice <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>

      <div className="space-y-4 text-[var(--muted-foreground)]">
        <h2 className="text-2xl font-bold text-[var(--foreground)]">How to calculate VAT</h2>
        <p>
          <strong>Adding VAT:</strong> multiply the net price by the VAT rate. At the UK standard rate of 20%, £100 +
          20% VAT = £120.
        </p>
        <p>
          <strong>Removing VAT:</strong> divide the gross price by (1 + rate). At 20%, £120 ÷ 1.20 = £100, so the VAT
          is £20. A common mistake is taking 20% off the gross price — that gives £96, which is wrong.
        </p>
        <h3 className="text-lg font-semibold text-[var(--foreground)]">VAT vs US sales tax</h3>
        <p>
          VAT is charged at every stage of the supply chain and shown on invoices between businesses. US sales tax is
          usually charged only on the final sale to the consumer, and rates vary by state, county and city.
        </p>
      </div>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "InvoKit VAT & Sales Tax Calculator",
          url: absoluteUrl("/tools/vat-calculator/"),
          description: "Free online VAT calculator for the UK and EU, plus US state sales tax.",
          applicationCategory: "FinanceApplication",
          operatingSystem: "Any",
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        }}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "VAT Calculator", path: "/tools/vat-calculator/" },
        ])}
      />
    </div>
  );
}
