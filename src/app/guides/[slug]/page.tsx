import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ExternalLink, Info } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQSection from "@/components/FAQSection";
import JsonLd from "@/components/JsonLd";
import { GUIDES, getGuide, type Block } from "@/content/guides";
import { OG_IMAGE, SITE_NAME, absoluteUrl, pageMetadata } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const g = getGuide(slug);
  if (!g) return {};
  const meta = pageMetadata({ title: g.title, description: g.description, path: `/guides/${g.slug}/` });
  return {
    ...meta,
    openGraph: { ...meta.openGraph, type: "article", publishedTime: g.published, modifiedTime: g.updated },
  };
}

function wordCount(blocks: Block[]): number {
  return blocks
    .map((b) =>
      "p" in b ? b.p : "note" in b ? b.note : "ul" in b ? b.ul.join(" ") : "ol" in b ? b.ol.join(" ") : b.table.rows.flat().join(" ")
    )
    .join(" ")
    .split(/\s+/).length;
}

function formatLongDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}

function BlockView({ block }: { block: Block }) {
  if ("p" in block) return <p>{block.p}</p>;
  if ("note" in block)
    return (
      <p className="flex gap-3 rounded-xl bg-[var(--brand-light)] border border-blue-100 p-4 text-[var(--foreground)]">
        <Info size={18} className="text-[var(--brand)] flex-shrink-0 mt-0.5" aria-hidden="true" />
        <span>{block.note}</span>
      </p>
    );
  if ("ul" in block)
    return (
      <ul className="list-disc pl-5 space-y-1.5">
        {block.ul.map((li) => (
          <li key={li}>{li}</li>
        ))}
      </ul>
    );
  if ("ol" in block)
    return (
      <ol className="list-decimal pl-5 space-y-1.5">
        {block.ol.map((li) => (
          <li key={li}>{li}</li>
        ))}
      </ol>
    );
  return (
    <div className="overflow-x-auto rounded-xl border border-[var(--border)]">
      <table className="w-full text-sm">
        <thead className="bg-[var(--muted)] text-left text-[var(--foreground)]">
          <tr>
            {block.table.head.map((h) => (
              <th key={h} scope="col" className="px-4 py-3 font-semibold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {block.table.rows.map((row) => (
            <tr key={row.join("|")} className="border-t border-[var(--border)] align-top">
              {row.map((cell, i) =>
                i === 0 ? (
                  <th key={i} scope="row" className="px-4 py-3 text-left font-medium text-[var(--foreground)]">
                    {cell}
                  </th>
                ) : (
                  <td key={i} className="px-4 py-3">
                    {cell}
                  </td>
                )
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const g = getGuide(slug);
  if (!g) notFound();
  const url = `/guides/${g.slug}/`;
  const words = g.sections.reduce((n, s) => n + wordCount(s.blocks), g.intro.split(/\s+/).length);
  const minutes = Math.max(2, Math.round(words / 220));
  const related = g.related.map((r) => getGuide(r)).filter((r): r is NonNullable<typeof r> => !!r);

  return (
    <>
      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Breadcrumbs
          crumbs={[
            { name: "Home", path: "/" },
            { name: "Guides", path: "/guides/" },
            { name: g.shortTitle, path: url },
          ]}
        />
        <header className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-[var(--foreground)] mb-4 text-balance">{g.h1}</h1>
          <p className="text-lg text-[var(--muted-foreground)]">{g.intro}</p>
          <p className="mt-4 text-sm text-[var(--muted-foreground)]">
            Updated <time dateTime={g.updated}>{formatLongDate(g.updated)}</time> · {minutes} min read
          </p>
        </header>

        <nav aria-label="On this page" className="mb-10 rounded-xl border border-[var(--border)] p-5">
          <p className="text-sm font-semibold text-[var(--foreground)] mb-2">On this page</p>
          <ol className="grid gap-1.5 sm:grid-cols-2 text-sm">
            {g.sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="text-[var(--brand)] hover:underline">
                  {s.heading}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="space-y-10 text-[var(--muted-foreground)] leading-relaxed">
          {g.sections.map((s) => (
            <section key={s.id} id={s.id} className="scroll-mt-24 space-y-4">
              <h2 className="text-2xl font-bold text-[var(--foreground)]">{s.heading}</h2>
              {s.blocks.map((b, i) => (
                <BlockView key={i} block={b} />
              ))}
            </section>
          ))}
        </div>

        {g.source && (
          <p className="mt-10 text-sm text-[var(--muted-foreground)]">
            Official source:{" "}
            <a
              href={g.source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[var(--brand)] underline underline-offset-2"
            >
              {g.source.label}
              <ExternalLink size={13} aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
            . This guide is general information, not tax advice.
          </p>
        )}

        <aside className="mt-10 rounded-2xl bg-[var(--brand-light)] border border-blue-100 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="font-bold text-[var(--foreground)]">{g.cta.label}</p>
            <p className="text-sm text-[var(--muted-foreground)]">{g.cta.text}</p>
          </div>
          <Link
            href={g.cta.href}
            className="flex-shrink-0 inline-flex items-center gap-2 bg-[var(--brand)] text-white font-semibold px-5 py-3 rounded-xl hover:bg-[var(--brand-dark)] transition-colors text-sm"
          >
            Open the generator <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </aside>
      </article>

      {g.faqs && g.faqs.length > 0 && <FAQSection items={g.faqs} />}

      <section className="py-14">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-bold text-[var(--foreground)] mb-4">Related guides</h2>
          <ul className="grid gap-3 sm:grid-cols-3">
            {related.map((r) => (
              <li key={r.slug}>
                <Link
                  href={`/guides/${r.slug}/`}
                  className="block h-full rounded-xl border border-[var(--border)] p-4 hover:border-[var(--brand)] hover:shadow-sm transition-all text-sm font-medium text-[var(--foreground)]"
                >
                  {r.shortTitle}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm">
            <Link href="/invoice-templates/" className="text-[var(--brand)] hover:underline">
              Browse free invoice templates by industry →
            </Link>
          </p>
        </div>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: g.h1,
          description: g.description,
          image: absoluteUrl(OG_IMAGE.url),
          datePublished: g.published,
          dateModified: g.updated,
          mainEntityOfPage: absoluteUrl(url),
          author: { "@type": "Organization", name: SITE_NAME, url: absoluteUrl("/") },
          publisher: {
            "@type": "Organization",
            name: SITE_NAME,
            logo: { "@type": "ImageObject", url: absoluteUrl("/apple-touch-icon.png") },
          },
        }}
      />
    </>
  );
}
