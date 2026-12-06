import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/site";
import { FileText } from "lucide-react";

export const metadata = pageMetadata({
  title: "Free Invoice Generator India — GST Invoice with GSTIN",
  description:
    "Create GST-compliant invoices for Indian businesses. Add your GSTIN, apply GST at 5%, 18% or 40%, and download a PDF tax invoice. Free, no signup required.",
  path: "/invoice-generator/india/",
  socialTitle: "Free Indian Invoice Generator — GST | InvoKit",
});

export default function IndiaPage() {
  const jsonLd = { "@context": "https://schema.org", "@type": "WebPage", name: "Free Invoice Generator India — GST Invoice with GSTIN", url: "https://www.invokit.net/invoice-generator/india/", breadcrumb: { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://www.invokit.net/" }, { "@type": "ListItem", position: 2, name: "Invoice Generator", item: "https://www.invokit.net/invoice-generator/" }, { "@type": "ListItem", position: 3, name: "India", item: "https://www.invokit.net/invoice-generator/india/" }] } };
  return (
    <>
      <JsonLd data={jsonLd} />
      <section className="bg-gradient-to-b from-[var(--brand-light)] to-white py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-white border border-[var(--border)] rounded-full px-4 py-1.5 mb-6 text-sm text-[var(--muted-foreground)]">🇮🇳 Built for Indian businesses</div>
          <h1 className="text-4xl sm:text-5xl font-bold text-[var(--foreground)] leading-tight">Free GST invoice generator<br /><span className="text-[var(--brand)]">for Indian businesses.</span></h1>
          <p className="mt-6 text-lg text-[var(--muted-foreground)] max-w-2xl mx-auto">Create GST tax invoices with your GSTIN and the right GST rate (5%, 18% or 40%). Add HSN/SAC codes in item descriptions and download a professional PDF instantly. No signup required.</p>
          <div className="mt-8 flex justify-center">
            <Link href="/invoice-generator/?region=in" className="inline-flex items-center gap-2 bg-[var(--brand)] text-white font-semibold px-8 py-4 rounded-xl hover:bg-[var(--brand-dark)] transition-colors text-lg"><FileText size={20} /> Create Free GST Invoice</Link>
          </div>
          <p className="mt-4 text-sm text-[var(--muted-foreground)]">No credit card. No signup. 100% free.</p>
        </div>
      </section>
    </>
  );
}
