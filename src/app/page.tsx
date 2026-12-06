import Link from "next/link";
import {
  ArrowRight,
  Calculator,
  ClipboardList,
  Download,
  FileText,
  Globe,
  Receipt,
  Search,
  Shield,
  Zap,
} from "lucide-react";
import FAQSection, { type FAQItem } from "@/components/FAQSection";
import JsonLd from "@/components/JsonLd";
import { GUIDES } from "@/content/guides";
import { TEMPLATE_CONTENT } from "@/content/templates";
import { SITE_URL, absoluteUrl } from "@/lib/site";

export const metadata = {
  alternates: { canonical: absoluteUrl("/") },
};

const USE_CASES = [
  { href: "/invoice-generator/australia/", label: "Australia (GST)", icon: "🇦🇺" },
  { href: "/invoice-generator/freelancers/", label: "Freelancers", icon: "💼" },
  { href: "/invoice-generator/small-business/", label: "Small Business", icon: "🏪" },
  { href: "/invoice-generator/contractors/", label: "Contractors", icon: "🔧" },
  { href: "/invoice-generator/uk/", label: "United Kingdom (VAT)", icon: "🇬🇧" },
  { href: "/invoice-generator/us/", label: "United States", icon: "🇺🇸" },
  { href: "/invoice-generator/canada/", label: "Canada", icon: "🇨🇦" },
  { href: "/invoice-generator/india/", label: "India (GST)", icon: "🇮🇳" },
  { href: "/receipt-generator/", label: "Receipt Generator", icon: "🧾" },
  { href: "/estimate-generator/", label: "Quotes & Estimates", icon: "📋" },
];

const FAQS: FAQItem[] = [
  {
    q: "Is InvoKit really free?",
    a: "Yes. Create and download as many invoices, estimates and receipts as you like — with no watermark, no branding and no limits.",
  },
  {
    q: "Do I need to create an account?",
    a: "No. There are no accounts. Open a generator, fill it in and download your PDF. Your draft is saved automatically in your own browser so you can come back to it on the same device.",
  },
  {
    q: "Is my data secure?",
    a: "Your invoice details never leave your browser — the PDF is created on your device and we don't store your business or client information on any server.",
  },
  {
    q: "What tools are included?",
    a: "An invoice generator, estimate/quote generator, receipt generator, GST calculator, VAT and sales tax calculator, and an ABN checker for Australian businesses.",
  },
  {
    q: "What tax types are supported?",
    a: "GST (Australia, New Zealand, Canada, India), VAT (UK and EU), US sales tax, or any custom rate — with tax-inclusive or tax-exclusive pricing and an optional discount.",
  },
  {
    q: "Can I use InvoKit for my business?",
    a: "Absolutely. The documents are professionally formatted for freelancers, contractors and small businesses. Check your local tax rules for anything specific your invoices must include.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="bg-gradient-to-b from-[var(--brand-light)] to-white py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-white border border-[var(--border)] rounded-full px-4 py-1.5 mb-6 text-sm text-[var(--muted-foreground)]">
            <Zap size={14} className="text-[var(--brand)]" aria-hidden="true" />
            Invoices, estimates, receipts, GST &amp; tax tools — all in one place
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[var(--foreground)] leading-tight">
            Free invoice generator
            <br />
            <span className="text-[var(--brand)]">&amp; business toolkit.</span>
          </h1>
          <p className="mt-6 text-lg text-[var(--muted-foreground)] max-w-2xl mx-auto">
            Create professional invoices, estimates and receipts in seconds. Built-in GST, VAT and sales tax, plus an
            ABN checker. Free PDF export. No signup required.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/invoice-generator/"
              className="inline-flex items-center justify-center gap-2 bg-[var(--brand)] text-white font-semibold px-8 py-4 rounded-xl hover:bg-[var(--brand-dark)] transition-colors text-lg"
            >
              <FileText size={20} aria-hidden="true" />
              Create Free Invoice
            </Link>
            <a
              href="#free-tools"
              className="inline-flex items-center justify-center gap-2 border-2 border-[var(--border)] text-[var(--foreground)] font-semibold px-8 py-4 rounded-xl hover:border-[var(--brand)] hover:text-[var(--brand)] transition-colors text-lg"
            >
              <Calculator size={20} aria-hidden="true" />
              Explore Free Tools
            </a>
          </div>
          <p className="mt-4 text-sm text-[var(--muted-foreground)]">No credit card. No signup. 100% free.</p>
        </div>
      </section>

      <section id="free-tools" className="py-20 scroll-mt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-block bg-[var(--brand-light)] text-[var(--brand)] text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-4">
              Free forever
            </span>
            <h2 className="text-3xl font-bold text-[var(--foreground)]">Every tool your business needs</h2>
            <p className="mt-3 text-[var(--muted-foreground)] max-w-xl mx-auto">
              Stop switching between apps. InvoKit gives you invoicing, tax calculators and compliance tools — all
              under one roof.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ToolCard
              icon={<FileText size={22} />}
              title="Invoice Generator"
              description="Create professional invoices with a live preview, your logo and instant PDF download."
              href="/invoice-generator/"
              badge="Most Popular"
            />
            <ToolCard
              icon={<Calculator size={22} />}
              title="GST Calculator"
              description="Add or remove GST instantly. Australia, New Zealand, Singapore and India presets."
              href="/tools/gst-calculator/"
            />
            <ToolCard
              icon={<Search size={22} />}
              title="ABN Lookup"
              description="Check an Australian Business Number is valid, then confirm it on the official ABR."
              href="/tools/abn-lookup/"
            />
            <ToolCard
              icon={<ClipboardList size={22} />}
              title="Estimate Generator"
              description="Send professional quotes and estimates. Convert to an invoice in one click."
              href="/estimate-generator/"
            />
            <ToolCard
              icon={<Receipt size={22} />}
              title="Receipt Generator"
              description="Create payment receipts for completed transactions, with payment method."
              href="/receipt-generator/"
            />
            <ToolCard
              icon={<Globe size={22} />}
              title="VAT / Sales Tax Calculator"
              description="Calculate VAT for the UK and EU, or sales tax for US states."
              href="/tools/vat-calculator/"
            />
          </div>
        </div>
      </section>

      <section className="py-16 bg-[var(--muted)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-[var(--foreground)]">Invoice tools built for your situation</h2>
            <p className="mt-2 text-[var(--muted-foreground)]">
              Find the right tool for your country, industry or business type.
            </p>
          </div>
          <ul className="flex flex-wrap justify-center gap-3">
            {USE_CASES.map((uc) => (
              <li key={uc.href}>
                <Link
                  href={uc.href}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[var(--border)] bg-white text-sm text-[var(--muted-foreground)] hover:border-[var(--brand)] hover:text-[var(--brand)] transition-colors font-medium"
                >
                  <span aria-hidden="true">{uc.icon}</span>
                  {uc.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-[var(--foreground)] mb-12">Why businesses choose InvoKit</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard
              icon={<FileText size={24} />}
              title="Clean, professional layout"
              description="A polished, designer-quality layout with your logo and colour — no watermark, ever. Rename it Tax Invoice, Quote or anything you need."
            />
            <FeatureCard
              icon={<Download size={24} />}
              title="Instant PDF export"
              description="Download a high-quality A4 PDF with one click. Email it or print it."
            />
            <FeatureCard
              icon={<Calculator size={24} />}
              title="Built-in tax tools"
              description="GST, VAT and sales tax with inclusive or exclusive pricing. No more tab-switching."
            />
            <FeatureCard
              icon={<Globe size={24} />}
              title="Multi-currency"
              description="Invoice in USD, AUD, EUR, GBP, CAD, NZD, INR, SGD and JPY. Works for clients anywhere."
            />
            <FeatureCard
              icon={<Zap size={24} />}
              title="No signup required"
              description="Start creating immediately. No account, no email, no friction."
            />
            <FeatureCard
              icon={<Shield size={24} />}
              title="Your data stays private"
              description="Everything runs in your browser. We never store your invoice data on our servers."
            />
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-[var(--foreground)] mb-12">Create an invoice in 60 seconds</h2>
          <ol className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Step number={1} title="Enter details" description="Add your business info, client details and line items." />
            <Step number={2} title="Preview" description="See a live preview of your invoice as you type." />
            <Step number={3} title="Download PDF" description="One click to download a professional PDF invoice." />
          </ol>
          <div className="text-center mt-12">
            <Link
              href="/invoice-generator/"
              className="inline-flex items-center gap-2 bg-[var(--brand)] text-white font-semibold px-8 py-4 rounded-xl hover:bg-[var(--brand-dark)] transition-colors"
            >
              Start now — it&apos;s free
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white border-t border-[var(--border)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold text-[var(--foreground)] mb-2">Free invoice templates by industry</h2>
            <p className="text-[var(--muted-foreground)] mb-5">
              Start from a professionally designed invoice already filled in for your trade.
            </p>
            <ul className="flex flex-wrap gap-2">
              {TEMPLATE_CONTENT.slice(0, 10).map((t) => (
                <li key={t.slug}>
                  <Link
                    href={`/invoice-templates/${t.slug}/`}
                    className="inline-block px-3.5 py-2 rounded-full border border-[var(--border)] text-sm text-[var(--muted-foreground)] hover:border-[var(--brand)] hover:text-[var(--brand)] transition-colors"
                  >
                    {t.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/invoice-templates/"
                  className="inline-flex items-center gap-1 px-3.5 py-2 rounded-full bg-[var(--brand-light)] text-sm font-medium text-[var(--brand)]"
                >
                  All templates <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-[var(--foreground)] mb-2">Invoicing guides</h2>
            <p className="text-[var(--muted-foreground)] mb-5">Straight answers to the questions every small business asks.</p>
            <ul className="space-y-2.5">
              {GUIDES.slice(0, 5).map((g) => (
                <li key={g.slug}>
                  <Link href={`/guides/${g.slug}/`} className="inline-flex items-center gap-2 text-[var(--brand)] hover:underline">
                    {g.h1} <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/guides/" className="inline-flex items-center gap-2 font-medium text-[var(--foreground)] hover:text-[var(--brand)]">
                  All guides <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <FAQSection items={FAQS} />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "InvoKit",
          url: `${SITE_URL}/`,
          description:
            "Free all-in-one invoicing toolkit: invoice, estimate and receipt generators, GST and VAT calculators, and an ABN checker.",
          applicationCategory: "BusinessApplication",
          operatingSystem: "Any",
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        }}
      />
    </>
  );
}

function ToolCard({
  icon,
  title,
  description,
  href,
  badge = "Free Tool",
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  href: string;
  badge?: string;
}) {
  return (
    <Link
      href={href}
      className="group block p-6 rounded-xl border border-[var(--border)] bg-white transition-all hover:border-[var(--brand)] hover:shadow-md"
    >
      <div className="flex items-start justify-between mb-3">
        <div
          className="w-10 h-10 bg-[var(--brand-light)] text-[var(--brand)] rounded-lg flex items-center justify-center"
          aria-hidden="true"
        >
          {icon}
        </div>
        <span
          className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
            badge === "Most Popular" ? "bg-[var(--brand)] text-white" : "bg-green-100 text-green-700"
          }`}
        >
          {badge}
        </span>
      </div>
      <h3 className="font-semibold text-[var(--foreground)] mb-1 flex items-center gap-2">
        {title}
        <ArrowRight
          size={14}
          className="opacity-0 group-hover:opacity-100 transition-opacity text-[var(--brand)]"
          aria-hidden="true"
        />
      </h3>
      <p className="text-sm text-[var(--muted-foreground)]">{description}</p>
    </Link>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="p-6 rounded-xl border border-[var(--border)] bg-white">
      <div
        className="w-12 h-12 bg-[var(--brand-light)] text-[var(--brand)] rounded-xl flex items-center justify-center mb-4"
        aria-hidden="true"
      >
        {icon}
      </div>
      <h3 className="font-semibold text-[var(--foreground)] mb-2">{title}</h3>
      <p className="text-sm text-[var(--muted-foreground)]">{description}</p>
    </div>
  );
}

function Step({ number, title, description }: { number: number; title: string; description: string }) {
  return (
    <li className="text-center list-none">
      <div
        className="w-14 h-14 bg-[var(--brand)] text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4"
        aria-hidden="true"
      >
        {number}
      </div>
      <h3 className="font-semibold text-[var(--foreground)] mb-2">{title}</h3>
      <p className="text-sm text-[var(--muted-foreground)]">{description}</p>
    </li>
  );
}
