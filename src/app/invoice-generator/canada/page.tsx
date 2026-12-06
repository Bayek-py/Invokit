import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import LandingExtras from "@/components/LandingExtras";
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
      <LandingExtras
        heading="What a Canadian invoice must include"
        intro={"The CRA sets out what your invoices must show so GST/HST-registered customers can claim input tax credits. The details depend on the sale amount."}
        points={["Every invoice: your business or trading name, the invoice date and the total amount payable.", "Sales of $100 or more: your GST/HST registration number and the total GST/HST charged (or a statement that it's included, with the rate).", "Sales of $500 or more: the buyer's name, a brief description of the goods or services, and the payment terms.", "If HST applies, show the total HST rate — don't split it into federal and provincial parts.", "Provincial sales tax (PST, RST or QST), where it applies, is a separate tax with its own rules."]}
        note={"HST is 13% in Ontario, 14% in Nova Scotia and 15% in New Brunswick, Newfoundland and Labrador and Prince Edward Island. Other provinces and territories charge 5% GST."}
        faqs={[{"q": "Do I charge GST or HST?", "a": "It depends on the place of supply — usually where your customer is. Customers in Ontario are charged 13% HST; customers in Alberta are charged 5% GST."}, {"q": "What does a GST/HST number look like?", "a": "It's your nine-digit Business Number followed by RT and four digits, for example 123456789 RT0001."}, {"q": "Do small businesses need to register for GST/HST?", "a": "You must register once your taxable supplies go over $30,000 in a calendar quarter or over four consecutive quarters. Below that you're a small supplier and registration is optional."}]}
        links={[{"label": "Canada GST/HST invoice requirements", "href": "/guides/canada-gst-hst-invoice-requirements/"}, {"label": "GST calculator", "href": "/tools/gst-calculator/"}, {"label": "Invoice payment terms explained", "href": "/guides/invoice-payment-terms/"}, {"label": "Invoice templates by industry", "href": "/invoice-templates/"}]}
      />
    </>
  );
}
