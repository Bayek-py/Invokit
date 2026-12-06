import GeneratorWorkspace from "@/components/GeneratorWorkspace";
import JsonLd from "@/components/JsonLd";
import { absoluteUrl, pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Free Estimate Generator — Create Professional Quotes | InvoKit",
  absoluteTitle: true,
  description:
    "Create professional estimates and quotes in seconds. Free PDF download, automatic tax, and one-click conversion to an invoice when the job is approved. No signup.",
  path: "/estimate-generator/",
  keywords: ["estimate generator", "quote generator", "free estimate template", "quote maker", "estimate maker"],
});

export default function EstimateGeneratorPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200 text-amber-700 text-xs font-semibold px-3 py-1 rounded-full mb-3">
          ESTIMATE / QUOTE
        </div>
        <h1 className="text-3xl font-bold text-[var(--foreground)]">Free Estimate Generator</h1>
        <p className="text-[var(--muted-foreground)] mt-2">
          Create a professional estimate or quote and download it as a PDF. Change the title to
          &ldquo;Quote&rdquo; if you prefer. When the client says yes, convert it to an invoice in one click.
        </p>
      </div>

      <GeneratorWorkspace docType="estimate" />

      <section className="mt-16 max-w-3xl">
        <h2 className="text-2xl font-bold text-[var(--foreground)] mb-4">What is a business estimate?</h2>
        <p className="text-[var(--muted-foreground)]">
          A business estimate (also called a quote or quotation) outlines the expected cost of work before it
          begins. Unlike an invoice, an estimate is not a request for payment — it&apos;s an offer. Include a
          &ldquo;valid until&rdquo; date so prices don&apos;t stay open forever, and once the client approves it,
          use <strong>Convert to invoice</strong> to carry every line item across.
        </p>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "InvoKit Estimate Generator",
          url: absoluteUrl("/estimate-generator/"),
          description: "Free online estimate and quote generator with PDF export.",
          applicationCategory: "BusinessApplication",
          operatingSystem: "Any",
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        }}
      />
    </div>
  );
}
