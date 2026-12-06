import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import LandingExtras from "@/components/LandingExtras";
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
      <LandingExtras
        heading="What an Indian GST tax invoice should include"
        intro={"If you're registered under GST, your tax invoices need specific details. InvoKit covers the core fields, and you can add codes and references in item descriptions and notes."}
        points={["Your name, address and GSTIN.", "A consecutive invoice number, unique for the financial year (up to 16 characters).", "The invoice date.", "The recipient's name and address, and their GSTIN if they're registered.", "A description of goods or services with HSN or SAC codes, quantity and value.", "The taxable value, GST rate and tax amount — CGST + SGST for intra-state supplies, or IGST for inter-state supplies.", "The place of supply (state) for inter-state supplies, and an authorised signature."]}
        note={"Turn on “Split into CGST + SGST” in the generator for intra-state sales; leave it off and the tax is shown as IGST. Most goods and services now fall under the 5% or 18% GST rates, with 40% on selected luxury and 'sin' goods."}
        faqs={[{"q": "When do I use CGST + SGST and when IGST?", "a": "Supplies within the same state attract CGST and SGST (each half the GST rate). Supplies between states attract IGST at the full rate. Choose the matching option in the generator."}, {"q": "Where do I put HSN or SAC codes?", "a": "Add the code to each item's description, for example 'Website development (SAC 998314)'."}, {"q": "What are the current GST rates?", "a": "Since the September 2025 reform, most goods and services are taxed at 5% or 18%, with a 40% rate for certain luxury and 'sin' goods. Check the rate for your specific goods or services."}]}
        links={[{"label": "GST calculator (India presets)", "href": "/tools/gst-calculator/"}, {"label": "How to number invoices", "href": "/guides/how-to-number-invoices/"}, {"label": "What to include on an invoice", "href": "/guides/what-to-include-on-an-invoice/"}, {"label": "Invoice templates by industry", "href": "/invoice-templates/"}]}
      />
    </>
  );
}
