import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/site";
import { FileText } from "lucide-react";

export const metadata = pageMetadata({
  title: "Free Invoice Generator USA — Professional PDF Invoices",
  description:
    "Create professional US invoices. Add sales tax, payment terms, and download a PDF. Works for US freelancers, LLCs, and small businesses. No signup.",
  path: "/invoice-generator/us/",
  socialTitle: "Free US Invoice Generator | InvoKit",
});

export default function USPage() {
  const jsonLd = { "@context": "https://schema.org", "@type": "WebPage", name: "Free Invoice Generator USA", url: "https://www.invokit.net/invoice-generator/us/", breadcrumb: { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://www.invokit.net/" }, { "@type": "ListItem", position: 2, name: "Invoice Generator", item: "https://www.invokit.net/invoice-generator/" }, { "@type": "ListItem", position: 3, name: "United States", item: "https://www.invokit.net/invoice-generator/us/" }] } };
  return (
    <>
      <JsonLd data={jsonLd} />
      <section className="bg-gradient-to-b from-[var(--brand-light)] to-white py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-white border border-[var(--border)] rounded-full px-4 py-1.5 mb-6 text-sm text-[var(--muted-foreground)]">🇺🇸 Built for US businesses</div>
          <h1 className="text-4xl sm:text-5xl font-bold text-[var(--foreground)] leading-tight">Free invoice generator<br /><span className="text-[var(--brand)]">for US businesses.</span></h1>
          <p className="mt-6 text-lg text-[var(--muted-foreground)] max-w-2xl mx-auto">Create professional invoices for US clients. Add state sales tax, payment terms (Net 30, Net 15), and download a PDF. Works for freelancers, LLCs, and small businesses. No signup.</p>
          <div className="mt-8 flex justify-center">
            <Link href="/invoice-generator/?region=us" className="inline-flex items-center gap-2 bg-[var(--brand)] text-white font-semibold px-8 py-4 rounded-xl hover:bg-[var(--brand-dark)] transition-colors text-lg"><FileText size={20} /> Create Free US Invoice</Link>
          </div>
          <p className="mt-4 text-sm text-[var(--muted-foreground)]">No credit card. No signup. 100% free.</p>
        </div>
      </section>
    </>
  );
}
