import Link from "next/link";
import GeneratorWorkspace from "@/components/GeneratorWorkspace";
import JsonLd from "@/components/JsonLd";
import { absoluteUrl, pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Free Invoice Generator — Create & Download PDF Invoices | InvoKit",
  absoluteTitle: true,
  socialTitle: "Free Invoice Generator — Create PDF Invoices Online | InvoKit",
  description:
    "Create invoices online free — no signup, no watermark. Add your logo, line items and GST, VAT or sales tax, then download a professional PDF in seconds.",
  path: "/invoice-generator/",
  keywords: [
    "free invoice generator",
    "create invoice online free",
    "free invoice maker",
    "online invoice generator",
    "PDF invoice generator",
    "how to create an invoice",
  ],
});

const STEPS = [
  { name: "Add your business details", text: "Enter your business name, address, logo and tax ID (ABN, VAT number, GSTIN, EIN)." },
  { name: "Add your client's details", text: "Enter the name, email and address of the client you're billing." },
  { name: "Add line items", text: "Describe each product or service with its quantity and rate. Tax and totals calculate automatically." },
  { name: "Download the PDF", text: "Click Download PDF to save a professional invoice you can email or print." },
];

export default function InvoiceGeneratorPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[var(--foreground)]">Free Invoice Generator</h1>
        <p className="text-[var(--muted-foreground)] mt-2">
          Fill in the details and download your invoice as a PDF. No signup, no watermark — your draft is saved in this
          browser. Want a head start?{" "}
          <Link href="/invoice-templates/" className="text-[var(--brand)] underline underline-offset-2">
            Pick an industry template
          </Link>
          .
        </p>
      </div>

      <GeneratorWorkspace docType="invoice" />

      <section className="mt-16 max-w-3xl">
        <h2 className="text-2xl font-bold text-[var(--foreground)] mb-4">How to create an invoice</h2>
        <ol className="space-y-3 text-[var(--muted-foreground)]">
          {STEPS.map((step, i) => (
            <li key={step.name} className="flex gap-3">
              <span className="flex-shrink-0 w-7 h-7 bg-[var(--brand-light)] text-[var(--brand)] rounded-full flex items-center justify-center text-sm font-bold">
                {i + 1}
              </span>
              <span>
                <strong className="text-[var(--foreground)]">{step.name}</strong> — {step.text}
              </span>
            </li>
          ))}
        </ol>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "InvoKit Invoice Generator",
          url: absoluteUrl("/invoice-generator/"),
          description: "Free online invoice generator with PDF export and automatic tax calculation.",
          applicationCategory: "BusinessApplication",
          operatingSystem: "Any",
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: "How to create an invoice",
          step: STEPS.map((s) => ({ "@type": "HowToStep", name: s.name, text: s.text })),
        }}
      />
    </div>
  );
}
