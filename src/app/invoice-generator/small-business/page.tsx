import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import LandingExtras from "@/components/LandingExtras";
import { pageMetadata } from "@/lib/site";
import { FileText } from "lucide-react";

export const metadata = pageMetadata({
  title: "Free Invoice Generator for Small Business",
  description:
    "Create professional invoices for your small business. Add your logo, tax details and payment info, then download a PDF. No subscription, no signup.",
  path: "/invoice-generator/small-business/",
  socialTitle: "Free Small Business Invoice Generator | InvoKit",
});

export default function SmallBusinessPage() {
  const jsonLd = { "@context": "https://schema.org", "@type": "WebPage", name: "Free Invoice Generator for Small Business", url: "https://www.invokit.net/invoice-generator/small-business/", breadcrumb: { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://www.invokit.net/" }, { "@type": "ListItem", position: 2, name: "Invoice Generator", item: "https://www.invokit.net/invoice-generator/" }, { "@type": "ListItem", position: 3, name: "Small Business", item: "https://www.invokit.net/invoice-generator/small-business/" }] } };
  return (
    <>
      <JsonLd data={jsonLd} />
      <section className="bg-gradient-to-b from-[var(--brand-light)] to-white py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-white border border-[var(--border)] rounded-full px-4 py-1.5 mb-6 text-sm text-[var(--muted-foreground)]">🏪 Built for small businesses</div>
          <h1 className="text-4xl sm:text-5xl font-bold text-[var(--foreground)] leading-tight">Free invoice generator<br /><span className="text-[var(--brand)]">for small business.</span></h1>
          <p className="mt-6 text-lg text-[var(--muted-foreground)] max-w-2xl mx-auto">Create branded, professional invoices in seconds. Add your logo, business details, tax rates, and download a PDF. No subscription, no signup.</p>
          <div className="mt-8 flex justify-center">
            <Link href="/invoice-generator/" className="inline-flex items-center gap-2 bg-[var(--brand)] text-white font-semibold px-8 py-4 rounded-xl hover:bg-[var(--brand-dark)] transition-colors text-lg"><FileText size={20} /> Create Free Invoice</Link>
          </div>
          <p className="mt-4 text-sm text-[var(--muted-foreground)]">No credit card. No signup. 100% free.</p>
        </div>
      </section>
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-[var(--foreground)] mb-6 text-center">What small businesses need in an invoice</h2>
          <p className="text-[var(--muted-foreground)] text-sm mb-4">A proper small business invoice includes your business name and logo, ABN or business registration number, client details, invoice number and date, itemised list of products or services, subtotal, taxes (GST, VAT, or sales tax), and total due. Payment terms and bank details round it out.</p>
          <p className="text-[var(--muted-foreground)] text-sm">InvoKit generates all of this in a professional layout — ready to email or print in under 60 seconds.</p>
          <div className="mt-8 text-center"><Link href="/invoice-generator/" className="inline-flex items-center gap-2 bg-[var(--brand)] text-white font-semibold px-6 py-3 rounded-xl hover:bg-[var(--brand-dark)] transition-colors">Start for Free</Link></div>
        </div>
      </section>
      <LandingExtras
        heading="Invoicing tips for small businesses"
        points={["Invoice as soon as the work is delivered — delays push your payment back too.", "Use one numbering format for every invoice so payments are easy to match.", "Add your logo and an accent colour so your invoices look consistent and trustworthy.", "Put payment details on every invoice and offer more than one way to pay.", "Keep a PDF copy of every invoice you send for your records and your accountant."]}
        faqs={[{"q": "Is InvoKit really free for small businesses?", "a": "Yes — unlimited invoices, estimates and receipts with no watermark and no signup."}, {"q": "Can I add my logo?", "a": "Yes. Upload a PNG, JPG or WebP logo in the generator; it appears on the preview and the PDF."}, {"q": "Where is my data stored?", "a": "Only in your browser. Drafts are saved on your device so you can come back to them, and nothing is sent to our servers."}]}
        links={[{"label": "Invoice templates by industry", "href": "/invoice-templates/"}, {"label": "What to include on an invoice", "href": "/guides/what-to-include-on-an-invoice/"}, {"label": "How to follow up on unpaid invoices", "href": "/guides/how-to-follow-up-on-unpaid-invoices/"}, {"label": "Free receipt generator", "href": "/receipt-generator/"}]}
      />
    </>
  );
}
