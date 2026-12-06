import { CONTACT_EMAIL, pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How InvoKit handles your data: invoices are created in your browser, drafts stay on your device, and we don't store your business or client details.",
  path: "/privacy/",
});

const UPDATED = "7 December 2026";

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl sm:text-4xl font-bold text-[var(--foreground)] mb-2">Privacy Policy</h1>
      <p className="text-sm text-[var(--muted-foreground)] mb-10">Last updated {UPDATED}</p>

      <div className="space-y-8 text-[var(--muted-foreground)] leading-relaxed">
        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-[var(--foreground)]">The short version</h2>
          <p>
            InvoKit has no accounts and no database of your documents. Everything you type into the invoice, estimate
            and receipt generators stays in your browser, and PDFs are created on your own device.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-[var(--foreground)]">Drafts saved on your device</h2>
          <p>
            To stop you losing work, each generator saves your current draft — including any logo you upload — in your
            browser&apos;s local storage. It never leaves your device and we can&apos;t see it. Use{" "}
            <strong>Start over</strong> in a generator, or clear your browser&apos;s site data, to delete it. On a
            shared computer, remember to clear your draft when you&apos;re done.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-[var(--foreground)]">ABN lookup</h2>
          <p>
            The ABN checker validates numbers in your browser. If you look up an ABN, the number you enter is sent to
            the Australian Business Register (abr.business.gov.au), a government service, to fetch the public
            registration record — or you can open that record on the ABR website yourself. The ABR&apos;s own privacy
            policy applies to those requests.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-[var(--foreground)]">Hosting and analytics</h2>
          <p>
            Like any website, our hosting provider processes standard technical information (such as IP address,
            browser type and pages requested) to deliver and secure the site. We may use privacy-friendly, cookie-free
            analytics that report only aggregate visitor numbers. We don&apos;t use advertising cookies, and we
            don&apos;t sell or share personal information.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-[var(--foreground)]">Not professional advice</h2>
          <p>
            InvoKit&apos;s calculators, tax rates and guides are general information to help you prepare documents.
            They aren&apos;t tax, legal or financial advice — check the rules that apply to your business, or ask a
            qualified adviser.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-[var(--foreground)]">Changes</h2>
          <p>If this policy changes, we&apos;ll update this page and the date above.</p>
          {CONTACT_EMAIL ? (
            <p>
              Questions? Email{" "}
              <a className="text-[var(--brand)] underline" href={`mailto:${CONTACT_EMAIL}`}>
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          ) : null}
        </section>
      </div>
    </div>
  );
}
