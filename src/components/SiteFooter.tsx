import Link from "next/link";

const COLUMNS = [
  {
    title: "Generators",
    links: [
      { href: "/invoice-generator/", label: "Invoice Generator" },
      { href: "/estimate-generator/", label: "Estimate Generator" },
      { href: "/receipt-generator/", label: "Receipt Generator" },
    ],
  },
  {
    title: "Tax Tools",
    links: [
      { href: "/tools/gst-calculator/", label: "GST Calculator" },
      { href: "/tools/vat-calculator/", label: "VAT Calculator" },
      { href: "/tools/abn-lookup/", label: "ABN Lookup" },
    ],
  },
  {
    title: "By Country",
    links: [
      { href: "/invoice-generator/australia/", label: "Australia" },
      { href: "/invoice-generator/us/", label: "United States" },
      { href: "/invoice-generator/uk/", label: "United Kingdom" },
      { href: "/invoice-generator/canada/", label: "Canada" },
      { href: "/invoice-generator/india/", label: "India" },
    ],
  },
  {
    title: "Resources",
    links: [
      { href: "/invoice-templates/", label: "Invoice Templates" },
      { href: "/guides/", label: "Invoicing Guides" },
      { href: "/guides/how-to-create-an-invoice/", label: "How to Create an Invoice" },
      { href: "/guides/invoice-payment-terms/", label: "Payment Terms Explained" },
      { href: "/guides/australian-tax-invoice-requirements/", label: "AU Tax Invoice Rules" },
    ],
  },
  {
    title: "By Business",
    links: [
      { href: "/invoice-generator/freelancers/", label: "Freelancers" },
      { href: "/invoice-generator/small-business/", label: "Small Business" },
      { href: "/invoice-generator/contractors/", label: "Contractors" },
    ],
  },
];

export default function SiteFooter() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--muted)] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h2 className="font-semibold text-sm text-[var(--foreground)] mb-3">{col.title}</h2>
              <ul className="space-y-2">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)]">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-8 pt-8 border-t border-[var(--border)] flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <p className="text-sm text-[var(--muted-foreground)]">
            &copy; {new Date().getFullYear()} InvoKit. Free invoicing tools for freelancers and small businesses.
          </p>
          <p className="text-xs text-[var(--muted-foreground)]">
            <Link href="/privacy/" className="hover:text-[var(--foreground)] underline underline-offset-2">
              Privacy
            </Link>
            {" · "}
            General information only — not tax, legal or financial advice.
          </p>
        </div>
      </div>
    </footer>
  );
}
