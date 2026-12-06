import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQSection from "@/components/FAQSection";
import JsonLd from "@/components/JsonLd";
import { TEMPLATE_CONTENT } from "@/content/templates";
import { absoluteUrl, pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Free Invoice Templates by Industry (PDF)",
  description:
    "Free, professional invoice templates for 14 industries — design, photography, trades, cleaning, consulting and more. Pre-filled, your logo, instant PDF.",
  path: "/invoice-templates/",
});

const FAQS = [
  {
    q: "Are these invoice templates really free?",
    a: "Yes. Every template is free to use with no signup and no watermark. Open one, edit the details and download a PDF as many times as you like.",
  },
  {
    q: "Can I add my own logo and colours?",
    a: "Yes. Upload your logo in the generator and choose an accent colour — the PDF uses a clean, professional layout with your branding.",
  },
  {
    q: "Is there a Word or Excel version?",
    a: "InvoKit creates PDF invoices, which keep their layout on every device and can't be accidentally edited. Your draft is saved in your browser, so you can reopen it and download an updated PDF any time.",
  },
];

export default function InvoiceTemplatesHub() {
  return (
    <>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Breadcrumbs
          crumbs={[
            { name: "Home", path: "/" },
            { name: "Invoice Templates", path: "/invoice-templates/" },
          ]}
        />
        <h1 className="text-3xl sm:text-4xl font-bold text-[var(--foreground)] mb-4">Free Invoice Templates</h1>
        <p className="text-lg text-[var(--muted-foreground)] max-w-3xl mb-10">
          Pick your industry and start from a professionally designed invoice that&apos;s already filled in with
          realistic line items. Add your logo, change anything you like and download a PDF — free, with no signup and
          no watermark.
        </p>

        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TEMPLATE_CONTENT.map((t) => (
            <li key={t.slug}>
              <Link
                href={`/invoice-templates/${t.slug}/`}
                className="group block h-full p-6 rounded-xl border border-[var(--border)] bg-white hover:border-[var(--brand)] hover:shadow-md transition-all"
              >
                <h2 className="font-semibold text-[var(--foreground)] mb-1.5 flex items-center gap-2">
                  {t.name} invoice template
                  <ArrowRight
                    size={14}
                    className="opacity-0 group-hover:opacity-100 transition-opacity text-[var(--brand)]"
                    aria-hidden="true"
                  />
                </h2>
                <p className="text-sm text-[var(--muted-foreground)]">{t.intro.split(". ")[0]}.</p>
              </Link>
            </li>
          ))}
        </ul>

        <section className="mt-14 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-[var(--border)] p-6">
            <h2 className="text-lg font-bold text-[var(--foreground)] mb-2">Invoice templates by country</h2>
            <p className="text-sm text-[var(--muted-foreground)] mb-3">
              Set up with the right currency, tax and tax-ID label for where you work.
            </p>
            <ul className="flex flex-wrap gap-2 text-sm">
              {[
                ["Australia (GST)", "/invoice-generator/australia/"],
                ["United Kingdom (VAT)", "/invoice-generator/uk/"],
                ["United States", "/invoice-generator/us/"],
                ["Canada (GST/HST)", "/invoice-generator/canada/"],
                ["India (GST)", "/invoice-generator/india/"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="inline-block px-3 py-1.5 rounded-full border border-[var(--border)] hover:border-[var(--brand)] hover:text-[var(--brand)]">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-[var(--border)] p-6">
            <h2 className="text-lg font-bold text-[var(--foreground)] mb-2">Estimate and receipt templates</h2>
            <p className="text-sm text-[var(--muted-foreground)] mb-3">
              Quote the job first, then turn the approved estimate into an invoice in one click.
            </p>
            <ul className="flex flex-wrap gap-2 text-sm">
              <li>
                <Link href="/estimate-generator/" className="inline-block px-3 py-1.5 rounded-full border border-[var(--border)] hover:border-[var(--brand)] hover:text-[var(--brand)]">
                  Estimate template
                </Link>
              </li>
              <li>
                <Link href="/receipt-generator/" className="inline-block px-3 py-1.5 rounded-full border border-[var(--border)] hover:border-[var(--brand)] hover:text-[var(--brand)]">
                  Receipt template
                </Link>
              </li>
            </ul>
          </div>
        </section>
      </div>

      <FAQSection items={FAQS} title="Invoice template FAQs" />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Free Invoice Templates",
          url: absoluteUrl("/invoice-templates/"),
          mainEntity: {
            "@type": "ItemList",
            itemListElement: TEMPLATE_CONTENT.map((t, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: `${t.name} invoice template`,
              url: absoluteUrl(`/invoice-templates/${t.slug}/`),
            })),
          },
        }}
      />
    </>
  );
}
