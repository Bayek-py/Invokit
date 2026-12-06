import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";
import FAQSection from "@/components/FAQSection";
import JsonLd from "@/components/JsonLd";
import { absoluteUrl, breadcrumbJsonLd, pageMetadata } from "@/lib/site";
import ABNLookupClient from "./ABNLookupClient";

export const metadata = pageMetadata({
  title: "Free ABN Lookup & Checker — Validate Australian Business Numbers | InvoKit",
  absoluteTitle: true,
  socialTitle: "Free ABN Lookup — Validate Australian Business Numbers | InvoKit",
  description:
    "Free ABN checker: instantly validate an Australian Business Number against the official checksum and check its registration, GST status and entity type on the Australian Business Register.",
  path: "/tools/abn-lookup/",
  keywords: ["ABN lookup", "ABN checker", "validate ABN", "ABN search", "Australian Business Number", "check ABN"],
});

const FAQS = [
  {
    q: "How do I check an ABN?",
    a: "Type the 11-digit ABN into the box above. InvoKit instantly checks it against the official ABN checksum, then shows the Australian Business Register (ABR) details or links you straight to the official ABR record for the business name, status and GST registration.",
  },
  {
    q: "Does a valid checksum mean the business is registered?",
    a: "No. The checksum only proves the number is correctly formed. Always confirm the ABN is active — and that the name matches the business you're dealing with — on the Australian Business Register.",
  },
  {
    q: "Do I need an ABN to send invoices in Australia?",
    a: "If you're registered for GST, your ABN must appear on every tax invoice. If a business doesn't quote an ABN for a supply over $75 (excluding GST), the payer may have to withhold 47% of the payment under the no-ABN withholding rules.",
  },
  {
    q: "What is an ABN?",
    a: "An Australian Business Number is an 11-digit identifier issued by the Australian Business Register. It identifies your business to the government and community and is used for GST, invoicing and claiming tax credits.",
  },
];

export default function ABNLookupPage() {
  return (
    <>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <nav aria-label="Breadcrumb" className="text-sm text-[var(--muted-foreground)] mb-6">
          <Link href="/" className="hover:text-[var(--foreground)]">
            Home
          </Link>
          <span className="mx-2" aria-hidden="true">/</span>
          <span className="text-[var(--foreground)]" aria-current="page">ABN Lookup</span>
        </nav>

        <h1 className="text-3xl sm:text-4xl font-bold text-[var(--foreground)] mb-3">Free ABN Lookup</h1>
        <p className="text-[var(--muted-foreground)] mb-8 max-w-2xl">
          Validate any Australian Business Number instantly and check its registration status, entity type and GST
          registration on the Australian Business Register.
        </p>

        <ABNLookupClient />

        <div className="bg-[var(--brand-light)] border border-blue-200 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4 mb-12">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[var(--brand)] text-white rounded-xl flex items-center justify-center flex-shrink-0">
              <FileText size={24} aria-hidden="true" />
            </div>
            <div>
              <p className="font-bold text-[var(--foreground)]">Create a tax invoice with your ABN</p>
              <p className="text-sm text-[var(--muted-foreground)]">
                Opens the invoice generator set up for Australia: AUD, 10% GST and a &ldquo;Tax Invoice&rdquo; heading.
              </p>
            </div>
          </div>
          <Link
            href="/invoice-generator/?region=au"
            className="flex-shrink-0 inline-flex items-center gap-2 bg-[var(--brand)] text-white font-semibold px-6 py-3 rounded-xl hover:bg-[var(--brand-dark)] transition-colors text-sm"
          >
            Create Invoice <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <div className="space-y-4 text-[var(--muted-foreground)]">
          <h2 className="text-2xl font-bold text-[var(--foreground)]">What is an ABN?</h2>
          <p>
            An Australian Business Number (ABN) is an 11-digit identifier issued by the Australian Business Register
            (ABR) to businesses operating in Australia. You need one to register for GST, issue tax invoices and claim
            GST credits.
          </p>
          <h3 className="text-lg font-semibold text-[var(--foreground)]">How ABN validation works</h3>
          <p>
            ABNs include a built-in check. Subtract 1 from the first digit, multiply each digit by its weight (10, 1,
            3, 5, 7, 9, 11, 13, 15, 17, 19) and add the results. If the total divides evenly by 89, the ABN is
            correctly formed. A correctly formed ABN still needs to be confirmed as active on the ABR.
          </p>
          <h3 className="text-lg font-semibold text-[var(--foreground)]">When do you need an ABN on an invoice?</h3>
          <p>
            If you&apos;re registered for GST, you <strong>must</strong> show your ABN on every tax invoice. Even if
            you&apos;re not registered for GST, quote your ABN on invoices — otherwise business customers may have
            to withhold tax from payments over $75 (excluding GST).
          </p>
        </div>
      </div>

      <FAQSection items={FAQS} />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "InvoKit ABN Lookup",
          url: absoluteUrl("/tools/abn-lookup/"),
          description: "Free Australian Business Number (ABN) validator with links to the official ABR record.",
          applicationCategory: "BusinessApplication",
          operatingSystem: "Any",
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        }}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "ABN Lookup", path: "/tools/abn-lookup/" },
        ])}
      />
    </>
  );
}
