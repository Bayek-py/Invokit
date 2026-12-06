import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import LandingExtras from "@/components/LandingExtras";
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
      <LandingExtras
        heading="What to include on a US invoice"
        intro={"There's no federal law that dictates invoice format in the United States, but a complete invoice gets approved and paid faster — and supports your bookkeeping and any sales tax you collect."}
        points={["Your business name, address and contact details (and your logo).", "A unique invoice number, the invoice date and a due date.", "Your client's name and billing address — plus their PO number if they use one.", "An itemized list of products or services with quantities and rates.", "State and local sales tax, where you're required to collect it. Rates and taxable items vary by state, county and city.", "Payment terms (Net 15 and Net 30 are common) and how to pay — ACH, check, card or a payment link."]}
        note={"Your EIN isn't required on an invoice. Clients who pay you as a contractor will usually ask for a W-9 separately instead."}
        faqs={[{"q": "Do I have to charge sales tax on my invoices?", "a": "Only if you have sales tax obligations (nexus) in the customer's state and what you sell is taxable there. Many services aren't taxed in many states. Check your state's department of revenue, then pick 'Sales tax' in the generator and enter your combined rate."}, {"q": "Do I need to put my EIN on an invoice?", "a": "No federal rule requires it. Clients who need your tax ID for a 1099 will typically request a W-9 form. You can add your EIN using the ID field if a client asks for it on the invoice."}, {"q": "What payment terms are normal in the US?", "a": "Net 30 is the most common for business clients, with Net 15 or Due on Receipt for smaller jobs. Agree terms before you start work."}]}
        links={[{"label": "Sales tax calculator", "href": "/tools/vat-calculator/"}, {"label": "Invoice payment terms explained", "href": "/guides/invoice-payment-terms/"}, {"label": "How to create an invoice", "href": "/guides/how-to-create-an-invoice/"}, {"label": "Invoice templates by industry", "href": "/invoice-templates/"}]}
      />
    </>
  );
}
