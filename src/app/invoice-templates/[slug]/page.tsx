import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, ClipboardList, FileText, Lightbulb } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import DocumentView from "@/components/DocumentView";
import FAQSection from "@/components/FAQSection";
import JsonLd from "@/components/JsonLd";
import { TEMPLATE_CONTENT, getTemplateContent } from "@/content/templates";
import { GUIDES } from "@/content/guides";
import { createDefaultInvoice } from "@/lib/documents";
import { absoluteUrl, pageMetadata } from "@/lib/site";
import { TEMPLATE_PRESETS } from "@/lib/templates";
import { addDays, termsToDays, type InvoiceData } from "@/types/invoice";

export const dynamicParams = false;

export function generateStaticParams() {
  return TEMPLATE_CONTENT.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const t = getTemplateContent(slug);
  if (!t) return {};
  return pageMetadata({ title: t.title, description: t.description, path: `/invoice-templates/${t.slug}/` });
}

/** Fixed sample so the static HTML is identical on every build. */
function sampleInvoice(slug: string): InvoiceData {
  const t = getTemplateContent(slug)!;
  const preset = TEMPLATE_PRESETS[slug];
  return {
    ...createDefaultInvoice("invoice"),
    invoiceNumber: "INV-1024",
    invoiceDate: "2026-12-01",
    dueDate: addDays("2026-12-01", termsToDays(preset.paymentTerms) ?? 14),
    businessName: t.sample.business,
    businessAddress: t.sample.businessAddress,
    clientName: t.sample.client,
    clientAddress: t.sample.clientAddress,
    currency: t.sample.currency,
    items: preset.items.map((it, i) => ({ id: `s${i}`, ...it })),
    paymentTerms: preset.paymentTerms,
    notes: preset.notes,
  };
}

export default async function TemplatePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const t = getTemplateContent(slug);
  if (!t || !TEMPLATE_PRESETS[slug]) notFound();
  const related = t.related.map((r) => getTemplateContent(r)).filter((r): r is NonNullable<typeof r> => !!r);
  const guides = GUIDES.filter((g) =>
    ["what-to-include-on-an-invoice", "invoice-payment-terms", "how-to-create-an-invoice"].includes(g.slug)
  );
  const url = `/invoice-templates/${t.slug}/`;

  return (
    <>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Breadcrumbs
          crumbs={[
            { name: "Home", path: "/" },
            { name: "Invoice Templates", path: "/invoice-templates/" },
            { name: t.name, path: url },
          ]}
        />

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_minmax(0,520px)] gap-10 items-start">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold text-[var(--foreground)] mb-4">{t.h1}</h1>
            <p className="text-lg text-[var(--muted-foreground)] mb-6">{t.intro}</p>
            <div className="flex flex-col sm:flex-row gap-3 mb-10">
              <Link
                href={`/invoice-generator/?template=${t.slug}`}
                className="inline-flex items-center justify-center gap-2 bg-[var(--brand)] text-white font-semibold px-6 py-3.5 rounded-xl hover:bg-[var(--brand-dark)] transition-colors"
              >
                <FileText size={18} aria-hidden="true" />
                Use this template
              </Link>
              <Link
                href={`/estimate-generator/?template=${t.slug}`}
                className="inline-flex items-center justify-center gap-2 border-2 border-[var(--border)] text-[var(--foreground)] font-semibold px-6 py-3.5 rounded-xl hover:border-[var(--brand)] hover:text-[var(--brand)] transition-colors"
              >
                <ClipboardList size={18} aria-hidden="true" />
                Create an estimate
              </Link>
            </div>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-[var(--foreground)] mb-4">
                What to include on a {t.name.toLowerCase()} invoice
              </h2>
              <ul className="space-y-3">
                {t.include.map((item) => (
                  <li key={item} className="flex gap-3 text-[var(--muted-foreground)]">
                    <Check size={18} className="text-[var(--success)] flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-[var(--foreground)] mb-4">Billing tips for {t.audience}</h2>
              <ul className="space-y-3">
                {t.tips.map((tip) => (
                  <li key={tip} className="flex gap-3 text-[var(--muted-foreground)]">
                    <Lightbulb size={18} className="text-amber-500 flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-2xl bg-[var(--muted)] p-6">
              <h2 className="text-lg font-bold text-[var(--foreground)] mb-2">How to use this template</h2>
              <ol className="list-decimal pl-5 space-y-1.5 text-[var(--muted-foreground)]">
                <li>Click <strong>Use this template</strong> — the generator opens with these line items filled in.</li>
                <li>Add your business details, logo and your client&apos;s details.</li>
                <li>Adjust quantities and rates, choose your currency and tax, and pick an accent colour.</li>
                <li>Download a professional PDF — no signup and no watermark.</li>
              </ol>
            </section>
          </div>

          <div className="lg:sticky lg:top-24">
            <p className="text-xs font-semibold uppercase tracking-wide text-[var(--muted-foreground)] mb-2">
              Sample {t.name.toLowerCase()} invoice
            </p>
            <DocumentView
              invoice={sampleInvoice(t.slug)}
              docType="invoice"
              label={`Sample ${t.name.toLowerCase()} invoice`}
            />
          </div>
        </div>
      </div>

      <FAQSection items={t.faqs} title={`${t.name} invoice FAQs`} />

      <section className="py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-xl font-bold text-[var(--foreground)] mb-4">Related templates</h2>
            <ul className="space-y-2">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link
                    href={`/invoice-templates/${r.slug}/`}
                    className="inline-flex items-center gap-2 text-[var(--brand)] hover:underline"
                  >
                    {r.name} invoice template <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/invoice-templates/" className="inline-flex items-center gap-2 text-[var(--brand)] hover:underline">
                  All invoice templates <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="text-xl font-bold text-[var(--foreground)] mb-4">Invoicing guides</h2>
            <ul className="space-y-2">
              {guides.map((g) => (
                <li key={g.slug}>
                  <Link href={`/guides/${g.slug}/`} className="inline-flex items-center gap-2 text-[var(--brand)] hover:underline">
                    {g.shortTitle} <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: t.h1,
          url: absoluteUrl(url),
          description: t.description,
          isPartOf: { "@type": "WebSite", name: "InvoKit", url: absoluteUrl("/") },
        }}
      />
    </>
  );
}
