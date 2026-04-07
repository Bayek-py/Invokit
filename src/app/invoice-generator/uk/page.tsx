import type { Metadata } from "next";
import { FileText, Calculator } from "lucide-react";

export const metadata: Metadata = {
  title: "Free Invoice Generator UK — VAT-Ready PDF Invoices",
  description: "Create UK invoices with VAT. VAT number, 20% standard rate, instant PDF. Compliant with HMRC requirements. No signup required.",
  alternates: { canonical: "https://invokit.net/invoice-generator/uk" },
  openGraph: { title: "Free UK Invoice Generator — VAT | InvoKit", description: "Create HMRC-compliant UK invoices with VAT. Free PDF download, no signup.", url: "https://invokit.net/invoice-generator/uk" },
};

export default function UKPage() {
  const jsonLd = { "@context": "https://schema.org", "@type": "WebPage", name: "Free Invoice Generator UK — VAT-Ready PDF Invoices", url: "https://invokit.net/invoice-generator/uk", breadcrumb: { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://invokit.net" }, { "@type": "ListItem", position: 2, name: "Invoice Generator", item: "https://invokit.net/invoice-generator" }, { "@type": "ListItem", position: 3, name: "United Kingdom", item: "https://invokit.net/invoice-generator/uk" }] } };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="bg-gradient-to-b from-[var(--brand-light)] to-white py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-white border border-[var(--border)] rounded-full px-4 py-1.5 mb-6 text-sm text-[var(--muted-foreground)]">🇬🇧 Built for UK businesses</div>
          <h1 className="text-4xl sm:text-5xl font-bold text-[var(--foreground)] leading-tight">Free invoice generator<br /><span className="text-[var(--brand)]">for UK businesses.</span></h1>
          <p className="mt-6 text-lg text-[var(--muted-foreground)] max-w-2xl mx-auto">Create VAT-compliant UK invoices with your VAT number, automatic 20% VAT calculation, and instant PDF download. HMRC-ready. No signup.</p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/invoice-generator" className="inline-flex items-center gap-2 bg-[var(--brand)] text-white font-semibold px-8 py-4 rounded-xl hover:bg-[var(--brand-dark)] transition-colors text-lg"><FileText size={20} /> Create Free UK Invoice</a>
            <a href="/tools/vat-calculator" className="inline-flex items-center gap-2 border-2 border-[var(--border)] text-[var(--foreground)] font-semibold px-8 py-4 rounded-xl hover:border-[var(--brand)] hover:text-[var(--brand)] transition-colors text-lg"><Calculator size={20} /> VAT Calculator</a>
          </div>
          <p className="mt-4 text-sm text-[var(--muted-foreground)]">No credit card. No signup. 100% free.</p>
        </div>
      </section>
    </>
  );
}
