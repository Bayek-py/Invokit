import type { Metadata } from "next";
import { FileText, Clock, Globe, Shield } from "lucide-react";

export const metadata: Metadata = {
  title: "Free Invoice Generator for Freelancers — PDF Invoices in Seconds",
  description:
    "Create professional freelancer invoices instantly. Add your hourly rate, project details, and download a PDF. No signup, no subscription. Perfect for developers, designers, and consultants.",
  alternates: { canonical: "https://invokit.net/invoice-generator/freelancers" },
  openGraph: {
    title: "Free Freelancer Invoice Generator | InvoKit",
    description: "Create professional freelancer invoices with PDF export. Hourly, project, or milestone billing. Free, no signup.",
    url: "https://invokit.net/invoice-generator/freelancers",
  },
};

export default function FreelancersPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Free Invoice Generator for Freelancers",
    description: "Create professional freelancer invoices with PDF export. Hourly, project, or milestone billing. Free, no signup.",
    url: "https://invokit.net/invoice-generator/freelancers",
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://invokit.net" },
        { "@type": "ListItem", position: 2, name: "Invoice Generator", item: "https://invokit.net/invoice-generator" },
        { "@type": "ListItem", position: 3, name: "Freelancers", item: "https://invokit.net/invoice-generator/freelancers" },
      ],
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="bg-gradient-to-b from-[var(--brand-light)] to-white py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-white border border-[var(--border)] rounded-full px-4 py-1.5 mb-6 text-sm text-[var(--muted-foreground)]">
            💼 Built for freelancers
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-[var(--foreground)] leading-tight">
            Free invoice generator
            <br /><span className="text-[var(--brand)]">for freelancers.</span>
          </h1>
          <p className="mt-6 text-lg text-[var(--muted-foreground)] max-w-2xl mx-auto">
            Send professional invoices in seconds. Hourly rates, fixed-price projects, milestones — all supported. PDF download, no signup.
          </p>
          <div className="mt-8 flex justify-center">
            <a href="/invoice-generator" className="inline-flex items-center gap-2 bg-[var(--brand)] text-white font-semibold px-8 py-4 rounded-xl hover:bg-[var(--brand-dark)] transition-colors text-lg">
              <FileText size={20} /> Create Free Invoice
            </a>
          </div>
          <p className="mt-4 text-sm text-[var(--muted-foreground)]">No credit card. No signup. 100% free.</p>
        </div>
      </section>
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: <Clock size={20} />, title: "Hourly & fixed billing", desc: "Bill by the hour or set a flat project rate. Add as many line items as you need." },
            { icon: <Globe size={20} />, title: "Multi-currency", desc: "Invoice international clients in USD, EUR, GBP, AUD, and more." },
            { icon: <Shield size={20} />, title: "Private by design", desc: "Your client data never leaves your browser. Zero server storage." },
            { icon: <FileText size={20} />, title: "Instant PDF", desc: "Download a professional PDF in one click. Email it or attach to any project management tool." },
          ].map((f) => (
            <div key={f.title} className="p-5 rounded-xl border border-[var(--border)] bg-white">
              <div className="w-9 h-9 bg-[var(--brand-light)] text-[var(--brand)] rounded-lg flex items-center justify-center mb-3">{f.icon}</div>
              <h3 className="font-semibold text-[var(--foreground)] mb-1">{f.title}</h3>
              <p className="text-sm text-[var(--muted-foreground)]">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="py-12 bg-[var(--muted)]">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-[var(--foreground)] mb-4">What should a freelancer invoice include?</h2>
          <p className="text-[var(--muted-foreground)] text-sm mb-6 text-left">A professional freelancer invoice should include: your name and contact info, client name and address, invoice number and date, a clear description of services rendered, the rate (hourly or flat), subtotal, any applicable taxes (VAT, GST, sales tax), and the total amount due. InvoKit generates all of this automatically.</p>
          <a href="/invoice-generator" className="inline-flex items-center gap-2 bg-[var(--brand)] text-white font-semibold px-6 py-3 rounded-xl hover:bg-[var(--brand-dark)] transition-colors">Create Your Invoice Now</a>
        </div>
      </section>
    </>
  );
}
