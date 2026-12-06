"use client";

import { CheckCircle } from "lucide-react";
import { useInvoice } from "@/context/InvoiceContext";
import { DOC_CONFIG } from "@/lib/documents";
import {
  calculateLineTotal,
  calculateTotal,
  effectiveTaxRate,
  formatCurrency,
  formatDate,
  taxLabel,
} from "@/types/invoice";

/** On-screen preview. Mirrors DocumentPDF so what you see is what downloads. */
export default function DocumentPreview() {
  const { docType, invoice } = useInvoice();
  const cfg = DOC_CONFIG[docType];
  const { subtotal, discountAmount, taxAmount, total } = calculateTotal(invoice);
  const rate = effectiveTaxRate(invoice);
  const curr = invoice.currency;
  const title = invoice.documentTitle.trim() || cfg.defaultTitle;

  return (
    <div
      className="bg-white border border-[var(--border)] rounded-xl shadow-sm overflow-hidden"
      aria-label={`${title} preview`}
      role="region"
    >
      <div className="p-5 sm:p-8 min-h-[600px] flex flex-col text-[var(--foreground)]">
        {/* Header */}
        <div className="flex flex-col-reverse sm:flex-row sm:justify-between sm:items-start gap-4 mb-8">
          <div className="min-w-0">
            {invoice.businessLogo && (
              // eslint-disable-next-line @next/next/no-img-element -- local data URL
              <img src={invoice.businessLogo} alt="" className="h-12 max-w-[180px] object-contain mb-3" />
            )}
            <p className="text-xl sm:text-2xl font-bold break-words">
              {invoice.businessName || "Your Business Name"}
            </p>
            {invoice.businessEmail && (
              <p className="text-sm text-[var(--muted-foreground)] mt-1 break-words">{invoice.businessEmail}</p>
            )}
            {invoice.businessPhone && (
              <p className="text-sm text-[var(--muted-foreground)]">{invoice.businessPhone}</p>
            )}
            {invoice.businessAddress && (
              <p className="text-sm text-[var(--muted-foreground)] whitespace-pre-line">{invoice.businessAddress}</p>
            )}
            {invoice.businessTaxId && (
              <p className="text-sm text-[var(--muted-foreground)] mt-1">
                {invoice.taxIdLabel}: {invoice.businessTaxId}
              </p>
            )}
          </div>
          <div className="sm:text-right">
            <div className="flex items-center gap-2 sm:justify-end">
              {docType === "receipt" && <CheckCircle size={22} style={{ color: cfg.accent }} aria-hidden="true" />}
              <p className="text-2xl sm:text-3xl font-bold uppercase tracking-wide" style={{ color: cfg.accent }}>
                {title}
              </p>
            </div>
            <p className="text-sm text-[var(--muted-foreground)] mt-2"># {invoice.invoiceNumber}</p>
          </div>
        </div>

        {/* Party + dates */}
        <div className="flex flex-col sm:flex-row sm:justify-between gap-4 mb-8">
          <div className="min-w-0">
            <p className="text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wide mb-2">
              {cfg.partyLabel}
            </p>
            <p className="text-sm font-medium break-words">{invoice.clientName || "Client Name"}</p>
            {invoice.clientEmail && (
              <p className="text-sm text-[var(--muted-foreground)] break-words">{invoice.clientEmail}</p>
            )}
            {invoice.clientAddress && (
              <p className="text-sm text-[var(--muted-foreground)] whitespace-pre-line">{invoice.clientAddress}</p>
            )}
          </div>
          <dl className="space-y-1 text-sm sm:text-right">
            <MetaRow label={cfg.dateLabel} value={formatDate(invoice.invoiceDate, curr)} />
            {cfg.secondDateLabel && (
              <MetaRow label={cfg.secondDateLabel} value={formatDate(invoice.dueDate, curr)} />
            )}
            {cfg.termsLabel && <MetaRow label={cfg.termsLabel} value={invoice.paymentTerms} />}
            {docType === "receipt" && <MetaRow label="Payment method" value={invoice.paymentMethod} />}
          </dl>
        </div>

        {docType === "receipt" && (
          <div
            className="rounded-lg px-4 py-2 mb-6 flex items-center gap-2 text-sm font-semibold"
            style={{ backgroundColor: cfg.accentSoft, color: cfg.accent }}
          >
            <CheckCircle size={16} aria-hidden="true" />
            Payment received — thank you!
          </div>
        )}

        {/* Items */}
        <div className="flex-1 overflow-x-auto">
          <table className="w-full min-w-[340px]">
            <thead>
              <tr style={{ borderBottom: `2px solid ${cfg.accent}` }}>
                <th scope="col" className="text-left text-xs font-semibold uppercase tracking-wide py-3 px-2">
                  Description
                </th>
                <th scope="col" className="text-right text-xs font-semibold uppercase tracking-wide py-3 px-1.5 w-12">
                  Qty
                </th>
                <th scope="col" className="text-right text-xs font-semibold uppercase tracking-wide py-3 px-1.5 w-24">
                  Rate
                </th>
                <th scope="col" className="text-right text-xs font-semibold uppercase tracking-wide py-3 px-1.5 w-24">
                  Amount
                </th>
              </tr>
            </thead>
            <tbody>
              {invoice.items.map((item, idx) => (
                <tr key={item.id} style={{ backgroundColor: idx % 2 === 0 ? cfg.accentSoft : "#ffffff" }}>
                  <td className="py-3 px-2 text-sm break-words">
                    {item.description || (
                      <span className="text-[var(--muted-foreground)] italic">Item description</span>
                    )}
                  </td>
                  <td className="py-3 px-1.5 text-sm text-right tabular-nums">{item.quantity}</td>
                  <td className="py-3 px-1.5 text-sm text-right tabular-nums">{formatCurrency(item.rate, curr)}</td>
                  <td className="py-3 px-1.5 text-sm text-right font-medium tabular-nums">
                    {formatCurrency(calculateLineTotal(item), curr)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Totals */}
        <div className="mt-8 flex justify-end">
          <dl className="w-full sm:w-72 space-y-2 text-sm">
            <TotalRow label="Subtotal" value={formatCurrency(subtotal, curr)} />
            {invoice.discount > 0 && (
              <TotalRow
                label={`Discount (${invoice.discount}%)`}
                value={`-${formatCurrency(discountAmount, curr)}`}
                valueClass="text-[var(--success)]"
              />
            )}
            {rate > 0 && (
              <TotalRow
                label={`${taxLabel(invoice)} (${rate}%${invoice.taxInclusive ? " incl." : ""})`}
                value={formatCurrency(taxAmount, curr)}
              />
            )}
            <div
              className="flex justify-between text-lg font-bold pt-2"
              style={{ borderTop: `2px solid ${cfg.accent}` }}
            >
              <dt>{cfg.totalLabel}</dt>
              <dd className="tabular-nums" style={{ color: cfg.accent }}>
                {formatCurrency(total, curr)}
              </dd>
            </div>
          </dl>
        </div>

        {invoice.notes && (
          <div className="mt-8 pt-6 border-t border-[var(--border)]">
            <p className="text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wide mb-2">Notes</p>
            <p className="text-sm text-[var(--muted-foreground)] whitespace-pre-line break-words">{invoice.notes}</p>
          </div>
        )}

        {invoice.showCredit && (
          <p className="mt-auto pt-6 text-center text-xs text-[var(--muted-foreground)]">
            Made with InvoKit — {cfg.creditTagline}
          </p>
        )}
      </div>
    </div>
  );
}

function MetaRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between sm:justify-end gap-6">
      <dt className="text-[var(--muted-foreground)]">{label}:</dt>
      <dd className="font-medium">{value}</dd>
    </div>
  );
}

function TotalRow({ label, value, valueClass = "" }: { label: string; value: string; valueClass?: string }) {
  return (
    <div className="flex justify-between">
      <dt className="text-[var(--muted-foreground)]">{label}</dt>
      <dd className={`font-medium tabular-nums ${valueClass}`}>{value}</dd>
    </div>
  );
}
