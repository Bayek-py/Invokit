import type { Metadata } from "next";
import { FileText, Calculator, Search, Download, Shield, Zap } from "lucide-react";

export const metadata: Metadata = {
  title: "Free Invoice Generator Australia — GST-Ready PDF Invoices",
  description:
    "Create free Australian invoices with GST. ABN-ready invoice template, GST calculator, and PDF export. No signup. Compliant with ATO requirements.",
  alternates: { canonical: "https://invokit.net/invoice-generator/australia" },
  openGraph: {
    title: "Free Australian Invoice Generator — GST + ABN | InvoKit",
    description:
      "Generate GST-compliant Australian invoices with ABN, GST breakdown, and instant PDF download. Free. No signup.",
    url: "https://invokit.net/invoice-generator/australia",
  },
};

export default function AustraliaInvoicePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Free Invoice Generator Australia — GST-Ready PDF Invoices",
    description:
      "Create free Australian invoices with GST. ABN-ready invoice template, GST calculator, and PDF export. Compliant with ATO requirements.",
    url: "https://invokit.net/invoice-generator/australia",
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://invokit.net" },
        { "@type": "ListItem", position: 2, name: "Invoice Generator", item: "https://invokit.net/invoice-generator" },
        { "@type": "ListItem", position: 3, name: "Australia", item: "https://invokit.net/invoice-generator/australia" },
      ],
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero */}
      <section className="bg-gradient-to-b from-[var(--brand-light)] to-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-white border border-[var(--border)] rounded-full px-4 py-1.5 mb-6 text-sm text-[var(--muted-foreground)]">
            🇦🇺 Built for Australian businesses
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-[var(--foreground)] leading-tight">
            Free invoice generator
            <br />
            <span className="text-[var(--brand)]">for Australian businesses.</span>
          </h1>
          <p className="mt-6 text-lg text-[var(--muted-foreground)] max-w-2xl mx-auto">
            Create GST-compliant invoices with your ABN, automatic 10% GST calculation, and instant PDF download.
            ATO-ready. No signup required.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/invoice-generator"
              className="inline-flex items-center justify-center gap-2 bg-[var(--brand)] text-white font-semibold px-8 py-4 rounded-xl hover:bg-[var(--brand-dark)] transition-colors text-lg"
            >
              <FileText size={20} />
              Create Free AU Invoice
            </a>
            <a
              href="/tools/gst-calculator"
              className="inline-flex items-center justify-center gap-2 border-2 border-[var(--border)] text-[var(--foreground)] font-semibold px-8 py-4 rounded-xl hover:border-[var(--brand)] hover:text-[var(--brand)] transition-colors text-lg"
            >
              <Calculator size={20} />
              GST Calculator
            </a>
          </div>
          <p className="mt-4 text-sm text-[var(--muted-foreground)]">No credit card. No signup. 100% free.</p>
        </div>
      </section>

      {/* AU-specific features */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-[var(--foreground)] mb-12">
            Everything Australian invoices need
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Feature icon={<Calculator size={22} />} title="Automatic GST (10%)" description="Toggle GST on/off. Invoice totals automatically show GST-inclusive and GST-exclusive amounts — ATO compliant." />
            <Feature icon={<Search size={22} />} title="ABN Lookup" description="Validate your Australian Business Number instantly via the ABR registry before adding it to your invoice." />
            <Feature icon={<FileText size={22} />} title="Tax Invoice Format" description='Invoices over $82.50 (GST-inclusive) must show specific details. InvoKit formats your invoice as a compliant "Tax Invoice".' />
            <Feature icon={<Download size={22} />} title="Instant PDF Download" description="Download a professional PDF invoice immediately. Email it to clients or print it. No watermark on paid plans." />
            <Feature icon={<Shield size={22} />} title="Your Data Stays Private" description="All invoice data stays in your browser. We never store your business details or client information." />
            <Feature icon={<Zap size={22} />} title="Multi-Currency (AUD default)" description="Defaults to Australian Dollars. Switch to any currency for international clients." />
          </div>
        </div>
      </section>

      {/* ATO requirements info */}
      <section className="py-16 bg-[var(--muted)]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[var(--foreground)] mb-6">What must an Australian tax invoice include?</h2>
          <div className="space-y-4 text-[var(--muted-foreground)]">
            <p>The ATO requires the following on a valid <strong className="text-[var(--foreground)]">tax invoice</strong> (for sales over $82.50 GST-inclusive):</p>
            <ul className="list-disc list-inside space-y-2 text-sm">
              <li>The words <strong className="text-[var(--foreground)]">&ldquo;Tax Invoice&rdquo;</strong> clearly shown</li>
              <li>Your <strong className="text-[var(--foreground)]">ABN</strong> (Australian Business Number)</li>
              <li>The <strong className="text-[var(--foreground)]">date</strong> the invoice was issued</li>
              <li>Seller&apos;s name and contact details</li>
              <li>A brief description of the goods or services sold</li>
              <li>The <strong className="text-[var(--foreground)]">GST amount</strong> (or a statement that the total price includes GST)</li>
              <li>The <strong className="text-[var(--foreground)]">total price</strong> of the sale</li>
            </ul>
            <p className="text-sm">InvoKit handles all of this automatically. Just enter your details and download.</p>
          </div>
          <div className="mt-8">
            <a
              href="/invoice-generator"
              className="inline-flex items-center gap-2 bg-[var(--brand)] text-white font-semibold px-6 py-3 rounded-xl hover:bg-[var(--brand-dark)] transition-colors"
            >
              Create Your Tax Invoice Now
            </a>
          </div>
        </div>
      </section>

      {/* Related tools */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-[var(--foreground)] mb-8">More Australian business tools</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <a href="/tools/gst-calculator" className="p-5 rounded-xl border border-[var(--border)] bg-white hover:border-[var(--brand)] transition-colors text-left">
              <div className="font-semibold text-[var(--foreground)] mb-1">GST Calculator</div>
              <p className="text-sm text-[var(--muted-foreground)]">Calculate GST-inclusive and exclusive amounts for any sale.</p>
            </a>
            <a href="/tools/abn-lookup" className="p-5 rounded-xl border border-[var(--border)] bg-white hover:border-[var(--brand)] transition-colors text-left">
              <div className="font-semibold text-[var(--foreground)] mb-1">ABN Lookup</div>
              <p className="text-sm text-[var(--muted-foreground)]">Validate any ABN instantly via the Australian Business Register.</p>
            </a>
            <a href="/receipt-generator" className="p-5 rounded-xl border border-[var(--border)] bg-white hover:border-[var(--brand)] transition-colors text-left">
              <div className="font-semibold text-[var(--foreground)] mb-1">Receipt Generator</div>
              <p className="text-sm text-[var(--muted-foreground)]">Create payment receipts for completed transactions.</p>
            </a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-[var(--muted)]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[var(--foreground)] mb-8">Australian invoice FAQs</h2>
          <div className="space-y-5">
            <FAQ q="Do I need an ABN to issue an invoice in Australia?" a="If you are running a business in Australia and registered for GST, yes — your ABN must appear on every tax invoice. If you are not registered for GST (under $75,000 annual turnover), you still need an ABN but the invoice does not need to say 'Tax Invoice'." />
            <FAQ q="When do I need to charge GST?" a="If your business has a GST turnover of $75,000 or more per year ($150,000 for non-profits), you must register for GST and charge 10% on taxable supplies. Ride-share and taxi drivers must register regardless of turnover." />
            <FAQ q="What is the difference between a tax invoice and a regular invoice?" a="A tax invoice includes your ABN, the words 'Tax Invoice', and a breakdown of GST. It is required for sales over $82.50 (GST-inclusive). Regular invoices are for sales below that threshold or for GST-free goods and services." />
            <FAQ q="Is InvoKit free to use for Australian businesses?" a="Yes — you can create and download invoices for free. Free invoices include a small InvoKit watermark. Upgrade to remove it." />
          </div>
        </div>
      </section>
    </>
  );
}

function Feature({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="p-6 rounded-xl border border-[var(--border)] bg-white">
      <div className="w-10 h-10 bg-[var(--brand-light)] text-[var(--brand)] rounded-lg flex items-center justify-center mb-3">
        {icon}
      </div>
      <h3 className="font-semibold text-[var(--foreground)] mb-1">{title}</h3>
      <p className="text-sm text-[var(--muted-foreground)]">{description}</p>
    </div>
  );
}

function FAQ({ q, a }: { q: string; a: string }) {
  return (
    <div className="border border-[var(--border)] rounded-xl p-5 bg-white">
      <h3 className="font-semibold text-[var(--foreground)] mb-2">{q}</h3>
      <p className="text-sm text-[var(--muted-foreground)]">{a}</p>
    </div>
  );
}
