import type { Metadata } from "next";
import { FileText } from "lucide-react";

export const metadata: Metadata = {
  title: "Free Invoice Generator India — GST Invoice with GSTIN",
  description: "Create GST-compliant invoices for Indian businesses. Add your GSTIN, apply CGST/SGST/IGST, and download a PDF. Free, no signup required.",
  alternates: { canonical: "https://invokit.net/invoice-generator/india" },
  openGraph: { title: "Free Indian Invoice Generator — GST | InvoKit", description: "GST-compliant invoices with GSTIN, CGST/SGST/IGST. Free PDF, no signup.", url: "https://invokit.net/invoice-generator/india" },
};

export default function IndiaPage() {
  const jsonLd = { "@context": "https://schema.org", "@type": "WebPage", name: "Free Invoice Generator India — GST Invoice with GSTIN", url: "https://invokit.net/invoice-generator/india", breadcrumb: { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://invokit.net" }, { "@type": "ListItem", position: 2, name: "Invoice Generator", item: "https://invokit.net/invoice-generator" }, { "@type": "ListItem", position: 3, name: "India", item: "https://invokit.net/invoice-generator/india" }] } };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="bg-gradient-to-b from-[var(--brand-light)] to-white py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-white border border-[var(--border)] rounded-full px-4 py-1.5 mb-6 text-sm text-[var(--muted-foreground)]">🇮🇳 Built for Indian businesses</div>
          <h1 className="text-4xl sm:text-5xl font-bold text-[var(--foreground)] leading-tight">Free GST invoice generator<br /><span className="text-[var(--brand)]">for Indian businesses.</span></h1>
          <p className="mt-6 text-lg text-[var(--muted-foreground)] max-w-2xl mx-auto">Create GST-compliant tax invoices with GSTIN, HSN/SAC codes, and CGST/SGST/IGST breakdown. Download a professional PDF instantly. No signup required.</p>
          <div className="mt-8 flex justify-center">
            <a href="/invoice-generator" className="inline-flex items-center gap-2 bg-[var(--brand)] text-white font-semibold px-8 py-4 rounded-xl hover:bg-[var(--brand-dark)] transition-colors text-lg"><FileText size={20} /> Create Free GST Invoice</a>
          </div>
          <p className="mt-4 text-sm text-[var(--muted-foreground)]">No credit card. No signup. 100% free.</p>
        </div>
      </section>
    </>
  );
}
