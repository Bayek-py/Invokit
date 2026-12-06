import { DOC_CONFIG, type DocType } from "@/lib/documents";
import {
  calculateLineTotal,
  calculateTotal,
  formatCurrency,
  formatDate,
  isHexColor,
  taxLines,
  tint,
  type InvoiceData,
} from "@/types/invoice";

/** Document markup shared by the live preview and static sample pages. Mirrors DocumentPDF. */
export default function DocumentView({
  invoice,
  docType,
  label,
}: {
  invoice: InvoiceData;
  docType: DocType;
  /** Accessible name for the region. */
  label?: string;
}) {
  const cfg = DOC_CONFIG[docType];
  const accent = isHexColor(invoice.accentColor) ? invoice.accentColor : cfg.defaultDocAccent;
  const { subtotal, discountAmount, taxAmount, total } = calculateTotal(invoice);
  const curr = invoice.currency;
  const title = invoice.documentTitle.trim() || cfg.defaultTitle;
  const contact = [invoice.businessName, invoice.businessEmail, invoice.businessPhone].filter(Boolean);
  const hasPayment = docType !== "receipt" && invoice.paymentDetails.trim() !== "";
  const hasNotes = invoice.notes.trim() !== "";

  return (
    <div
      className="bg-white border border-[var(--border)] rounded-xl shadow-sm overflow-hidden"
      aria-label={label ?? `${title} preview`}
      role="region"
    >
      <div className="font-doc px-5 py-6 sm:px-9 sm:py-8 min-h-[640px] flex flex-col text-[13px] leading-relaxed text-[#374151]">
        {/* Header */}
        <div className="flex flex-col-reverse gap-4 sm:flex-row sm:justify-between sm:items-start">
          <div className="min-w-0 sm:max-w-[58%]">
            {invoice.businessLogo && (
              // eslint-disable-next-line @next/next/no-img-element -- local data URL
              <img src={invoice.businessLogo} alt="" className="h-11 max-w-[170px] object-contain mb-3" />
            )}
            <p className="text-[19px] font-semibold text-[#111827] break-words">
              {invoice.businessName || "Your Business Name"}
            </p>
            {invoice.businessAddress && (
              <p className="text-[11.5px] text-[#6b7280] whitespace-pre-line">{invoice.businessAddress}</p>
            )}
            {invoice.businessTaxId && (
              <p className="text-[11.5px] text-[#6b7280]">
                {invoice.taxIdLabel} {invoice.businessTaxId}
              </p>
            )}
          </div>
          <div className="sm:text-right">
            <p className="text-[26px] font-bold uppercase tracking-[0.12em] leading-none" style={{ color: accent }}>
              {title}
            </p>
            <p className="text-[12.5px] text-[#6b7280] mt-2">No. {invoice.invoiceNumber}</p>
            {docType === "receipt" && (
              <span
                className="inline-block mt-2 px-2.5 py-0.5 rounded-[3px] text-[10.5px] font-bold tracking-[0.2em]"
                style={{ border: `1.5px solid ${accent}`, color: accent }}
              >
                PAID
              </span>
            )}
          </div>
        </div>

        <div className="h-[2px] mt-5 mb-6" style={{ backgroundColor: accent }} />

        {/* Party + key facts */}
        <div className="flex flex-col gap-5 sm:flex-row sm:justify-between mb-7">
          <div className="min-w-0 sm:w-[52%]">
            <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[#6b7280] mb-1.5">{cfg.partyLabel}</p>
            <p className="text-[14.5px] font-semibold text-[#111827] break-words">{invoice.clientName || "Client Name"}</p>
            {invoice.clientAddress && (
              <p className="text-[11.5px] text-[#6b7280] whitespace-pre-line">{invoice.clientAddress}</p>
            )}
            {invoice.clientEmail && <p className="text-[11.5px] text-[#6b7280] break-words">{invoice.clientEmail}</p>}
          </div>
          <div className="sm:w-[42%]">
            <dl className="space-y-1">
              <MetaRow label={cfg.dateLabel} value={formatDate(invoice.invoiceDate, curr)} />
              {invoice.supplyDate && docType !== "receipt" && (
                <MetaRow label="Supply date" value={formatDate(invoice.supplyDate, curr)} />
              )}
              {cfg.secondDateLabel && <MetaRow label={cfg.secondDateLabel} value={formatDate(invoice.dueDate, curr)} />}
              {cfg.termsLabel && <MetaRow label={cfg.termsLabel} value={invoice.paymentTerms} />}
              {docType === "receipt" && <MetaRow label="Payment method" value={invoice.paymentMethod} />}
            </dl>
            <div
              className="mt-2.5 rounded-[4px] px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5"
              style={{ backgroundColor: tint(accent, 0.92) }}
            >
              <span className="text-[10px] font-semibold uppercase tracking-[0.08em] whitespace-nowrap" style={{ color: accent }}>
                {cfg.totalLabel}
              </span>
              <span className="text-[17px] font-bold tabular-nums ml-auto" style={{ color: accent }}>
                {formatCurrency(total, curr)}
              </span>
            </div>
          </div>
        </div>

        {/* Line items */}
        <div className="flex-1 overflow-x-auto">
          <table className="w-full min-w-[340px] border-separate border-spacing-0">
            <thead>
              <tr>
                {(["Description", "Qty", "Rate", "Amount"] as const).map((h, i) => (
                  <th
                    key={h}
                    scope="col"
                    className={`py-2 px-2.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#1f2937] ${
                      i === 0 ? "text-left rounded-l-[3px]" : "text-right"
                    } ${i === 3 ? "rounded-r-[3px] w-24" : ""} ${i === 1 ? "w-12" : ""} ${i === 2 ? "w-24" : ""}`}
                    style={{ backgroundColor: tint(accent, 0.94) }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {invoice.items.map((item) => (
                <tr key={item.id}>
                  <td className="py-2.5 px-2.5 border-b border-[#e5e7eb] break-words">
                    {item.description || <span className="text-[#6b7280] italic">Item description</span>}
                  </td>
                  <td className="py-2.5 px-2.5 border-b border-[#e5e7eb] text-right tabular-nums">{item.quantity}</td>
                  <td className="py-2.5 px-2.5 border-b border-[#e5e7eb] text-right tabular-nums">
                    {formatCurrency(item.rate, curr)}
                  </td>
                  <td className="py-2.5 px-2.5 border-b border-[#e5e7eb] text-right font-semibold text-[#111827] tabular-nums">
                    {formatCurrency(calculateLineTotal(item), curr)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Totals */}
        <div className="mt-5 flex justify-end">
          <dl className="w-full sm:w-[270px]">
            <TotalRow label="Subtotal" value={formatCurrency(subtotal, curr)} />
            {invoice.discount > 0 && (
              <TotalRow label={`Discount (${invoice.discount}%)`} value={`-${formatCurrency(discountAmount, curr)}`} />
            )}
            {taxLines(invoice, taxAmount).map((t) => (
              <TotalRow key={t.label} label={t.label} value={formatCurrency(t.amount, curr)} />
            ))}
            <div
              className="mt-1.5 rounded-[4px] px-2.5 py-2.5 flex items-center justify-between text-white"
              style={{ backgroundColor: accent }}
            >
              <dt className="text-[11.5px] font-semibold uppercase tracking-[0.08em]">{cfg.totalLabel}</dt>
              <dd className="text-[17px] font-bold tabular-nums">{formatCurrency(total, curr)}</dd>
            </div>
          </dl>
        </div>

        {(hasPayment || hasNotes) && (
          <div className="mt-8 pt-5 border-t border-[#e5e7eb] grid gap-5 sm:grid-flow-col sm:auto-cols-fr">
            {hasPayment && (
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[#6b7280] mb-1.5">Payment details</p>
                <p className="text-[12px] whitespace-pre-line break-words">{invoice.paymentDetails}</p>
              </div>
            )}
            {hasNotes && (
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[#6b7280] mb-1.5">Notes</p>
                <p className="text-[12px] whitespace-pre-line break-words">{invoice.notes}</p>
              </div>
            )}
          </div>
        )}

        {contact.length > 0 && (
          <p className="mt-auto pt-8">
            <span className="block border-t border-[#e5e7eb] pt-2 text-[10px] text-[#6b7280]">
              {contact.join("   ·   ")}
            </span>
          </p>
        )}
      </div>
    </div>
  );
}

function MetaRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4">
      <dt className="text-[11.5px] text-[#6b7280]">{label}</dt>
      <dd className="text-[12px] font-medium text-[#111827] text-right">{value}</dd>
    </div>
  );
}

function TotalRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between px-2.5 py-1">
      <dt className="text-[12px] text-[#6b7280]">{label}</dt>
      <dd className="text-[12.5px] font-medium text-[#111827] tabular-nums">{value}</dd>
    </div>
  );
}
