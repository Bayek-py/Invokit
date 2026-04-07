import type { Metadata } from "next";
import { FileText } from "lucide-react";

export const metadata: Metadata = {
  title: "Free Invoice Generator for Contractors — PDF Invoices, No Signup",
  description: "Create professional contractor invoices with labour, materials, and tax breakdown. Download as PDF. No signup. Works for trades, IT, construction, and consulting.",
  alternates: { canonical: "https://invokit.net/invoice-generator/contractors" },
  openGraph: { title: "Free Contractor Invoice Generator | InvoKit", description: "Professional invoices for contractors. Labour, materials, tax breakdown. Free PDF, no signup.", url: "https://invokit.net/invoice-generator/contractors" },
};

export default function ContractorsPage() {
  const jsonLd = { "@context": "https://schema.org", "@type": "WebPage", name: "Free Invoice Generator for Contractors", url: "https://invokit.net/invoice-generator/contractors", breadcrumb: { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://invokit.net" }, { "@type": "ListItem", position: 2, name: "Invoice Generator", item: "https://invokit.net/invoice-generator" }, { "@type": "ListItem", position: 3, name: "Contractors", item: "https://invokit.net/invoice-generator/contractors" }] } };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="bg-gradient-to-b from-[var(--brand-light)] to-white py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-white border border-[var(--border)] rounded-full px-4 py-1.5 mb-6 text-sm text-[var(--muted-foreground)]">🔧 Built for contractors</div>
          <h1 className="text-4xl sm:text-5xl font-bold text-[var(--foreground)] leading-tight">Free invoice generator<br /><span className="text-[var(--brand)]">for contractors.</span></h1>
          <p className="mt-6 text-lg text-[var(--muted-foreground)] max-w-2xl mx-auto">Create detailed contractor invoices with labour, materials, and tax. Works for trades, IT contractors, builders, and consultants. PDF download, no signup.</p>
          <div className="mt-8 flex justify-center">
            <a href="/invoice-generator" className="inline-flex items-center gap-2 bg-[var(--brand)] text-white font-semibold px-8 py-4 rounded-xl hover:bg-[var(--brand-dark)] transition-colors text-lg"><FileText size={20} /> Create Free Invoice</a>
          </div>
          <p className="mt-4 text-sm text-[var(--muted-foreground)]">No credit card. No signup. 100% free.</p>
        </div>
      </section>
    </>
  );
}
