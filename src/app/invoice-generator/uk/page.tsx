import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import LandingExtras from "@/components/LandingExtras";
import { pageMetadata } from "@/lib/site";
import { FileText, Calculator } from "lucide-react";

export const metadata = pageMetadata({
  title: "Free Invoice Generator UK — VAT-Ready PDF Invoices",
  description:
    "Create UK invoices with VAT. Add your VAT number, 20% VAT pre-set, instant PDF. Includes the details HMRC expects on a VAT invoice. No signup required.",
  path: "/invoice-generator/uk/",
  socialTitle: "Free UK Invoice Generator — VAT | InvoKit",
});

export default function UKPage() {
  const jsonLd = { "@context": "https://schema.org", "@type": "WebPage", name: "Free Invoice Generator UK — VAT-Ready PDF Invoices", url: "https://www.invokit.net/invoice-generator/uk/", breadcrumb: { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://www.invokit.net/" }, { "@type": "ListItem", position: 2, name: "Invoice Generator", item: "https://www.invokit.net/invoice-generator/" }, { "@type": "ListItem", position: 3, name: "United Kingdom", item: "https://www.invokit.net/invoice-generator/uk/" }] } };
  return (
    <>
      <JsonLd data={jsonLd} />
      <section className="bg-gradient-to-b from-[var(--brand-light)] to-white py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-white border border-[var(--border)] rounded-full px-4 py-1.5 mb-6 text-sm text-[var(--muted-foreground)]">🇬🇧 Built for UK businesses</div>
          <h1 className="text-4xl sm:text-5xl font-bold text-[var(--foreground)] leading-tight">Free invoice generator<br /><span className="text-[var(--brand)]">for UK businesses.</span></h1>
          <p className="mt-6 text-lg text-[var(--muted-foreground)] max-w-2xl mx-auto">Create VAT-compliant UK invoices with your VAT number, automatic 20% VAT calculation, and instant PDF download. No signup.</p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/invoice-generator/?region=uk" className="inline-flex items-center gap-2 bg-[var(--brand)] text-white font-semibold px-8 py-4 rounded-xl hover:bg-[var(--brand-dark)] transition-colors text-lg"><FileText size={20} /> Create Free UK Invoice</Link>
            <Link href="/tools/vat-calculator/" className="inline-flex items-center gap-2 border-2 border-[var(--border)] text-[var(--foreground)] font-semibold px-8 py-4 rounded-xl hover:border-[var(--brand)] hover:text-[var(--brand)] transition-colors text-lg"><Calculator size={20} /> VAT Calculator</Link>
          </div>
          <p className="mt-4 text-sm text-[var(--muted-foreground)]">No credit card. No signup. 100% free.</p>
        </div>
      </section>
      <LandingExtras
        heading="What a UK invoice must include"
        intro={"GOV.UK sets out what every UK invoice needs, and VAT-registered businesses must add further details."}
        points={["A unique identification (invoice) number.", "Your business name, address and contact information.", "The name and address of the customer you're invoicing.", "A clear description of what you're charging for.", "The supply date (when the goods or services were provided) and the invoice date.", "The amounts charged, the VAT amount if applicable, and the total owed.", "Sole traders: your name and any business name, plus an address where legal documents can be delivered.", "Limited companies: the full company name as it appears on the certificate of incorporation."]}
        note={"If you're VAT-registered you also need your VAT number, the VAT rate and the VAT amount — see the full UK VAT invoice guide."}
        faqs={[{"q": "Do I need to be VAT-registered to send invoices?", "a": "No. You only charge VAT and show a VAT number if you're registered. Registration is required once your taxable turnover goes over £90,000 in 12 months."}, {"q": "Can I add a supply date to my invoice?", "a": "Yes — the generator has an optional supply date field. Use it whenever the goods or services were provided on a different date from the invoice date."}, {"q": "What VAT rate should I use?", "a": "Most goods and services are 20% (standard rate). Some are 5% (reduced) or 0% (zero-rated). The generator opens with 20% VAT and you can change it."}]}
        links={[{"label": "UK VAT invoice requirements", "href": "/guides/uk-vat-invoice-requirements/"}, {"label": "VAT calculator", "href": "/tools/vat-calculator/"}, {"label": "How to number invoices", "href": "/guides/how-to-number-invoices/"}, {"label": "Invoice templates by industry", "href": "/invoice-templates/"}]}
      />
    </>
  );
}
