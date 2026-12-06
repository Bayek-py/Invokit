import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import LandingExtras from "@/components/LandingExtras";
import { pageMetadata } from "@/lib/site";
import { FileText } from "lucide-react";

export const metadata = pageMetadata({
  title: "Free Invoice Generator for Contractors",
  description:
    "Create professional contractor invoices with labour, materials and tax. Download a PDF — no signup. For trades, IT, construction and consulting.",
  path: "/invoice-generator/contractors/",
  socialTitle: "Free Contractor Invoice Generator | InvoKit",
});

export default function ContractorsPage() {
  const jsonLd = { "@context": "https://schema.org", "@type": "WebPage", name: "Free Invoice Generator for Contractors", url: "https://www.invokit.net/invoice-generator/contractors/", breadcrumb: { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://www.invokit.net/" }, { "@type": "ListItem", position: 2, name: "Invoice Generator", item: "https://www.invokit.net/invoice-generator/" }, { "@type": "ListItem", position: 3, name: "Contractors", item: "https://www.invokit.net/invoice-generator/contractors/" }] } };
  return (
    <>
      <JsonLd data={jsonLd} />
      <section className="bg-gradient-to-b from-[var(--brand-light)] to-white py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-white border border-[var(--border)] rounded-full px-4 py-1.5 mb-6 text-sm text-[var(--muted-foreground)]">🔧 Built for contractors</div>
          <h1 className="text-4xl sm:text-5xl font-bold text-[var(--foreground)] leading-tight">Free invoice generator<br /><span className="text-[var(--brand)]">for contractors.</span></h1>
          <p className="mt-6 text-lg text-[var(--muted-foreground)] max-w-2xl mx-auto">Create detailed contractor invoices with labour, materials, and tax. Works for trades, IT contractors, builders, and consultants. PDF download, no signup.</p>
          <div className="mt-8 flex justify-center">
            <Link href="/invoice-generator/" className="inline-flex items-center gap-2 bg-[var(--brand)] text-white font-semibold px-8 py-4 rounded-xl hover:bg-[var(--brand-dark)] transition-colors text-lg"><FileText size={20} /> Create Free Invoice</Link>
          </div>
          <p className="mt-4 text-sm text-[var(--muted-foreground)]">No credit card. No signup. 100% free.</p>
        </div>
      </section>
      <LandingExtras
        heading="What a contractor invoice should include"
        intro={"Contractors get queried most about labour, materials and changes to the job. A clear invoice heads those questions off."}
        points={["The job or site address and the dates the work was done.", "Labour shown separately from materials — hours × rate, or a fixed price per task.", "Materials and parts, itemised for anything significant.", "Variations or extra work agreed during the job, as their own lines.", "Deposits or progress payments already received, and the balance due.", "Your licence or registration number where your trade requires it."]}
        faqs={[{"q": "Can I invoice in stages for a big job?", "a": "Yes. Many contractors take a deposit, invoice progress payments at agreed milestones and send a final invoice on completion. Reference the stage on each invoice (for example 'Stage 2 of 3')."}, {"q": "Should I quote before invoicing?", "a": "For anything beyond a small job, yes. Create an estimate, get approval, then use 'Convert to invoice' so every line carries across."}, {"q": "How do I show materials on an invoice?", "a": "List major materials as separate lines with quantities and prices, and group small consumables into one line. Keep supplier receipts in case the client asks."}]}
        links={[{"label": "Plumbing invoice template", "href": "/invoice-templates/plumbing/"}, {"label": "Electrician invoice template", "href": "/invoice-templates/electrician/"}, {"label": "Handyman invoice template", "href": "/invoice-templates/handyman/"}, {"label": "Free estimate generator", "href": "/estimate-generator/"}]}
      />
    </>
  );
}
