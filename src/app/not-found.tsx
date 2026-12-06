import Link from "next/link";

export const metadata = {
  title: "Page not found",
  description: "The page you were looking for doesn't exist. Create a free invoice or browse InvoKit's tools and guides.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-24 text-center">
      <p className="text-sm font-semibold text-[var(--brand)] mb-2">404</p>
      <h1 className="text-3xl sm:text-4xl font-bold text-[var(--foreground)] mb-4">Page not found</h1>
      <p className="text-[var(--muted-foreground)] mb-8">
        That page doesn&apos;t exist or has moved. Try one of these instead:
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link
          href="/invoice-generator/"
          className="bg-[var(--brand)] text-white font-semibold px-6 py-3 rounded-xl hover:bg-[var(--brand-dark)] transition-colors"
        >
          Create an invoice
        </Link>
        <Link
          href="/"
          className="border-2 border-[var(--border)] text-[var(--foreground)] font-semibold px-6 py-3 rounded-xl hover:border-[var(--brand)] hover:text-[var(--brand)] transition-colors"
        >
          Go to homepage
        </Link>
      </div>
    </div>
  );
}
