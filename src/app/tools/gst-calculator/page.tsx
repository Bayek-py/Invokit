import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";
import FAQSection from "@/components/FAQSection";
import JsonLd from "@/components/JsonLd";
import { absoluteUrl, breadcrumbJsonLd, pageMetadata } from "@/lib/site";
import GSTCalculatorClient from "./GSTCalculatorClient";

export const metadata = pageMetadata({
  title: "Free GST Calculator — Add or Remove GST Instantly | InvoKit",
  absoluteTitle: true,
  description:
    "Free GST calculator: add or remove GST from any amount instantly. Australia (10%), New Zealand (15%), Singapore (9%) and India (5%, 18%, 40%) presets, or enter any rate.",
  path: "/tools/gst-calculator/",
  keywords: [
    "GST calculator",
    "GST calculator Australia",
    "how to calculate GST",
    "add GST to price",
    "remove GST from price",
    "reverse GST calculator",
    "GST calculator India",
  ],
});

const FAQS = [
  {
    q: "How do I calculate GST in Australia?",
    a: "To add GST, multiply the price by 0.10 — $100 + 10% GST = $110. To find the GST inside a GST-inclusive price, divide by 11 — $110 ÷ 11 = $10 GST, leaving $100 before GST.",
  },
  {
    q: "How do I remove GST from a total?",
    a: "Divide the GST-inclusive amount by 1 plus the rate. For 10% GST: $110 ÷ 1.10 = $100 before GST, so the GST component is $10.",
  },
  {
    q: "When does an Australian business have to register for GST?",
    a: "You must register once your GST turnover reaches $75,000 a year ($150,000 for non-profits). Taxi and ride-share drivers must register regardless of turnover.",
  },
  {
    q: "What's the difference between GST-inclusive and GST-exclusive?",
    a: "A GST-exclusive price doesn't include GST, so you add it on top. A GST-inclusive price already contains the GST. Australian tax invoices must show the GST amount, or state that the total includes GST.",
  },
  {
    q: "What are the GST rates in New Zealand, Singapore and India?",
    a: "New Zealand charges 15% GST and Singapore 9%. Since India's September 2025 GST reform, most goods and services fall into 5% or 18%, with a 40% rate for certain luxury and 'sin' goods. Check the rate for your specific item.",
  },
];

export default function GSTCalculatorPage() {
  return (
    <>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <nav aria-label="Breadcrumb" className="text-sm text-[var(--muted-foreground)] mb-6">
          <Link href="/" className="hover:text-[var(--foreground)]">
            Home
          </Link>
          <span className="mx-2" aria-hidden="true">/</span>
          <span className="text-[var(--foreground)]" aria-current="page">GST Calculator</span>
        </nav>

        <h1 className="text-3xl sm:text-4xl font-bold text-[var(--foreground)] mb-3">Free GST Calculator</h1>
        <p className="text-[var(--muted-foreground)] mb-8 max-w-2xl">
          Add or remove GST from any amount instantly. Presets for Australia, New Zealand, Singapore and India — or type
          any rate.
        </p>

        <GSTCalculatorClient />

        <div className="bg-[var(--brand-light)] border border-blue-200 rounded-2xl p-6 sm:p-8 mb-12 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[var(--brand)] text-white rounded-xl flex items-center justify-center flex-shrink-0">
              <FileText size={24} aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-bold text-[var(--foreground)]">Need to send a GST invoice?</h2>
              <p className="text-sm text-[var(--muted-foreground)]">
                Create an Australian tax invoice with GST calculated automatically. Free PDF download.
              </p>
            </div>
          </div>
          <Link
            href="/invoice-generator/?region=au"
            className="flex-shrink-0 inline-flex items-center gap-2 bg-[var(--brand)] text-white font-semibold px-6 py-3 rounded-xl hover:bg-[var(--brand-dark)] transition-colors text-sm"
          >
            Create Invoice
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <div className="space-y-4 text-[var(--muted-foreground)]">
          <h2 className="text-2xl font-bold text-[var(--foreground)]">How to calculate GST</h2>
          <p>
            GST (Goods and Services Tax) is a consumption tax added to the price of most goods and services. How you
            calculate it depends on whether you&apos;re adding GST to a base price or extracting it from a total.
          </p>
          <h3 className="text-lg font-semibold text-[var(--foreground)]">Adding GST to an amount</h3>
          <p>
            Multiply the amount by the GST rate. For Australian GST at 10%: <strong>GST = amount × 0.10</strong>. The
            total is the original amount plus the GST.
          </p>
          <h3 className="text-lg font-semibold text-[var(--foreground)]">Removing GST from an amount</h3>
          <p>
            Divide the GST-inclusive price by (1 + rate). For 10% GST: <strong>pre-GST amount = total ÷ 1.10</strong>.
            The GST component is the total minus the pre-GST amount.
          </p>
          <h3 className="text-lg font-semibold text-[var(--foreground)]">GST rates by country</h3>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              <strong>Australia:</strong> 10% on most goods and services
            </li>
            <li>
              <strong>New Zealand:</strong> 15%
            </li>
            <li>
              <strong>Singapore:</strong> 9% (since 1 January 2024)
            </li>
            <li>
              <strong>India:</strong> mainly 5% and 18% since the September 2025 reform, plus 40% on selected luxury
              and &ldquo;sin&rdquo; goods
            </li>
          </ul>
        </div>
      </div>

      <FAQSection items={FAQS} />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "InvoKit GST Calculator",
          url: absoluteUrl("/tools/gst-calculator/"),
          description: "Free online GST calculator. Add or remove GST for Australia, New Zealand, Singapore and India.",
          applicationCategory: "FinanceApplication",
          operatingSystem: "Any",
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        }}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "GST Calculator", path: "/tools/gst-calculator/" },
        ])}
      />
    </>
  );
}
