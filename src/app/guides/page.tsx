import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { GUIDES } from "@/content/guides";
import { absoluteUrl, pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Invoicing Guides for Small Businesses",
  description:
    "Practical invoicing guides: how to create and number invoices, payment terms, chasing late payments, and tax invoice rules for Australia, the UK and Canada.",
  path: "/guides/",
});

const GROUPS: { title: string; slugs: string[] }[] = [
  {
    title: "Invoicing basics",
    slugs: ["how-to-create-an-invoice", "what-to-include-on-an-invoice", "how-to-number-invoices"],
  },
  { title: "Getting paid", slugs: ["invoice-payment-terms", "how-to-follow-up-on-unpaid-invoices"] },
  {
    title: "Tax invoice rules by country",
    slugs: ["australian-tax-invoice-requirements", "uk-vat-invoice-requirements", "canada-gst-hst-invoice-requirements"],
  },
];

export default function GuidesHub() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Breadcrumbs
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Guides", path: "/guides/" },
        ]}
      />
      <h1 className="text-3xl sm:text-4xl font-bold text-[var(--foreground)] mb-4">Invoicing Guides</h1>
      <p className="text-lg text-[var(--muted-foreground)] max-w-3xl mb-12">
        Clear, practical answers to the questions every freelancer and small business asks about invoicing — from your
        first invoice to tax rules and late payments.
      </p>

      <div className="space-y-12">
        {GROUPS.map((group) => (
          <section key={group.title}>
            <h2 className="text-xl font-bold text-[var(--foreground)] mb-4">{group.title}</h2>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {group.slugs.map((slug) => {
                const g = GUIDES.find((x) => x.slug === slug)!;
                return (
                  <li key={slug}>
                    <Link
                      href={`/guides/${g.slug}/`}
                      className="group block h-full rounded-xl border border-[var(--border)] bg-white p-5 hover:border-[var(--brand)] hover:shadow-md transition-all"
                    >
                      <h3 className="font-semibold text-[var(--foreground)] mb-2 flex items-start gap-2">
                        {g.h1}
                        <ArrowRight
                          size={14}
                          className="mt-1 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity text-[var(--brand)]"
                          aria-hidden="true"
                        />
                      </h3>
                      <p className="text-sm text-[var(--muted-foreground)]">{g.description}</p>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Invoicing Guides",
          url: absoluteUrl("/guides/"),
          mainEntity: {
            "@type": "ItemList",
            itemListElement: GUIDES.map((g, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: g.h1,
              url: absoluteUrl(`/guides/${g.slug}/`),
            })),
          },
        }}
      />
    </div>
  );
}
