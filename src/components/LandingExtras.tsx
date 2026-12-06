import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import FAQSection, { type FAQItem } from "./FAQSection";

/** Substantive content block for landing pages: requirements checklist, FAQs and related links. */
export default function LandingExtras({
  heading,
  intro,
  points,
  note,
  faqs,
  links,
}: {
  heading: string;
  intro?: string;
  points: string[];
  note?: string;
  faqs: FAQItem[];
  links: { label: string; href: string }[];
}) {
  return (
    <>
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-[var(--foreground)] mb-4">{heading}</h2>
          {intro && <p className="text-[var(--muted-foreground)] mb-6">{intro}</p>}
          <ul className="space-y-3">
            {points.map((p) => (
              <li key={p} className="flex gap-3 text-[var(--muted-foreground)]">
                <Check size={18} className="text-[var(--success)] flex-shrink-0 mt-0.5" aria-hidden="true" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
          {note && <p className="mt-6 text-sm text-[var(--muted-foreground)]">{note}</p>}
        </div>
      </section>
      <FAQSection items={faqs} />
      <section className="py-14">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-bold text-[var(--foreground)] mb-4">Helpful next steps</h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="flex items-center justify-between gap-2 rounded-xl border border-[var(--border)] px-4 py-3 text-sm font-medium text-[var(--foreground)] hover:border-[var(--brand)] hover:text-[var(--brand)] transition-colors"
                >
                  {l.label}
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
