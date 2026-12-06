import JsonLd from "./JsonLd";

export interface FAQItem {
  q: string;
  a: string;
}

/**
 * Visible FAQ + matching FAQPage schema from the same data, so the structured data
 * never says something the page doesn't (a Google structured-data requirement).
 */
export default function FAQSection({
  items,
  title = "Frequently asked questions",
  className = "py-16 bg-[var(--muted)]",
}: {
  items: FAQItem[];
  title?: string;
  className?: string;
}) {
  return (
    <section className={className}>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-center text-[var(--foreground)] mb-10">{title}</h2>
        <div className="space-y-4">
          {items.map((item) => (
            <div key={item.q} className="border border-[var(--border)] rounded-xl p-5 bg-white">
              <h3 className="font-semibold text-[var(--foreground)] mb-2">{item.q}</h3>
              <p className="text-sm text-[var(--muted-foreground)]">{item.a}</p>
            </div>
          ))}
        </div>
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: items.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
          })),
        }}
      />
    </section>
  );
}
