import GeneratorWorkspace from "@/components/GeneratorWorkspace";
import JsonLd from "@/components/JsonLd";
import { absoluteUrl, pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Free Receipt Generator — Create Payment Receipts Online | InvoKit",
  absoluteTitle: true,
  description:
    "Create professional payment receipts in seconds. Add the payment method, tax and your logo, then download a PDF. Free, no signup — perfect for freelancers and small businesses.",
  path: "/receipt-generator/",
  keywords: ["receipt generator", "receipt maker", "free receipt template", "payment receipt", "online receipt maker"],
});

export default function ReceiptGeneratorPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 text-xs font-semibold px-3 py-1 rounded-full mb-3">
          PAYMENT RECEIPT
        </div>
        <h1 className="text-3xl font-bold text-[var(--foreground)]">Free Receipt Generator</h1>
        <p className="text-[var(--muted-foreground)] mt-2">
          Create a professional payment receipt and download it as a PDF. No signup required.
        </p>
      </div>

      <GeneratorWorkspace docType="receipt" />

      <section className="mt-16 max-w-3xl">
        <h2 className="text-2xl font-bold text-[var(--foreground)] mb-4">Invoice vs receipt — what&apos;s the difference?</h2>
        <p className="text-[var(--muted-foreground)]">
          An <strong>invoice</strong> is sent before payment — it&apos;s a request for money. A{" "}
          <strong>receipt</strong> is issued after payment — it&apos;s proof that the money was received. Both
          matter for your accounting records and for your client&apos;s expense claims.
        </p>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "InvoKit Receipt Generator",
          url: absoluteUrl("/receipt-generator/"),
          description: "Free online payment receipt generator with PDF export.",
          applicationCategory: "BusinessApplication",
          operatingSystem: "Any",
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        }}
      />
    </div>
  );
}
