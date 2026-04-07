import type { Metadata } from "next";
import { FileText } from "lucide-react";

export const metadata: Metadata = {
  title: "Free Invoice Generator for Small Business — Professional PDF Invoices",
  description: "Create professional invoices for your small business. Add your logo, tax details, and download a PDF instantly. No subscription, no signup required.",
  alternates: { canonical: "https://invokit.net/invoice-generator/small-business" },
  openGraph: { title: "Free Small Business Invoice Generator | InvoKit", description: "Professional invoices for small businesses. Logo, tax, PDF. Free and no signup.", url: "https://invokit.net/invoice-generator/small-business" },
};

export default function SmallBusinessPage() {
  const jsonLd = { "@context": "https://schema.org", "@type": "WebPage", name: "Free Invoice Generator for Small Business", url: "https://invokit.net/invoice-generator/small-business", breadcrumb: { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://invokit.net" }, { "@type": "ListItem", position: 2, name: "Invoice Generator", item: "https://invokit.net/invoice-generator" }, { "@type": "ListItem", position: 3, name: "Small Business", item: "https://invokit.net/invoice-generator/small-business" }] } };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="bg-gradient-to-b from-[var(--brand-light)] to-white py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-white border border-[var(--border)] rounded-full px-4 py-1.5 mb-6 text-sm text-[var(--muted-foreground)]">🏪 Built for small businesses</div>
          <h1 className="text-4xl sm:text-5xl font-bold text-[var(--foreground)] leading-tight">Free invoice generator<br /><span className="text-[var(--brand)]">for small business.</span></h1>
          <p className="mt-6 text-lg text-[var(--muted-foreground)] max-w-2xl mx-auto">Create branded, professional invoices in seconds. Add your logo, business details, tax rates, and download a PDF. No subscription, no signup.</p>
          <div className="mt-8 flex justify-center">
            <a href="/invoice-generator" className="inline-flex items-center gap-2 bg-[var(--brand)] text-white font-semibold px-8 py-4 rounded-xl hover:bg-[var(--brand-dark)] transition-colors text-lg"><FileText size={20} /> Create Free Invoice</a>
          </div>
          <p className="mt-4 text-sm text-[var(--muted-foreground)]">No credit card. No signup. 100% free.</p>
        </div>
      </section>
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-[var(--foreground)] mb-6 text-center">What small businesses need in an invoice</h2>
          <p className="text-[var(--muted-foreground)] text-sm mb-4">A proper small business invoice includes your business name and logo, ABN or business registration number, client details, invoice number and date, itemised list of products or services, subtotal, taxes (GST, VAT, or sales tax), and total due. Payment terms and bank details round it out.</p>
          <p className="text-[var(--muted-foreground)] text-sm">InvoKit generates all of this in a professional layout — ready to email or print in under 60 seconds.</p>
          <div className="mt-8 text-center"><a href="/invoice-generator" className="inline-flex items-center gap-2 bg-[var(--brand)] text-white font-semibold px-6 py-3 rounded-xl hover:bg-[var(--brand-dark)] transition-colors">Start for Free</a></div>
        </div>
      </section>
    </>
  );
}
