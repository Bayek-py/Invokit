import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/site";
import { FileText } from "lucide-react";

export const metadata = pageMetadata({
  title: "Free Invoice Generator Canada — GST/HST PDF Invoices",
  description:
    "Create Canadian invoices with GST/HST. Add your Business Number (BN), apply 5% GST or your province's HST rate, and download a PDF. No signup required.",
  path: "/invoice-generator/canada/",
  socialTitle: "Free Canadian Invoice Generator — GST/HST | InvoKit",
});

export default function CanadaPage() {
  const jsonLd = { "@context": "https://schema.org", "@type": "WebPage", name: "Free Invoice Generator Canada — GST/HST PDF Invoices", url: "https://www.invokit.net/invoice-generator/canada/", breadcrumb: { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://www.invokit.net/" }, { "@type": "ListItem", position: 2, name: "Invoice Generator", item: "https://www.invokit.net/invoice-generator/" }, { "@type": "ListItem", position: 3, name: "Canada", item: "https://www.invokit.net/invoice-generator/canada/" }] } };
  return (
    <>
      <JsonLd data={jsonLd} />
      <section className="bg-gradient-to-b from-[var(--brand-light)] to-white py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-white border border-[var(--border)] rounded-full px-4 py-1.5 mb-6 text-sm text-[var(--muted-foreground)]">🇨🇦 Built for Canadian businesses</div>
          <h1 className="text-4xl sm:text-5xl font-bold text-[var(--foreground)] leading-tight">Free invoice generator<br /><span className="text-[var(--brand)]">for Canadian businesses.</span></h1>
          <p className="mt-6 text-lg text-[var(--muted-foreground)] max-w-2xl mx-auto">Create professional Canadian invoices with GST/HST. Add your Business Number (BN), enter the tax rate for your province (5% GST pre-set), and download a PDF. No signup.</p>
          <div className="mt-8 flex justify-center">
            <Link href="/invoice-generator/?region=ca" className="inline-flex items-center gap-2 bg-[var(--brand)] text-white font-semibold px-8 py-4 rounded-xl hover:bg-[var(--brand-dark)] transition-colors text-lg"><FileText size={20} /> Create Free CA Invoice</Link>
          </div>
          <p className="mt-4 text-sm text-[var(--muted-foreground)]">No credit card. No signup. 100% free.</p>
        </div>
      </section>
    </>
  );
}
