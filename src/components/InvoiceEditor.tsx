"use client";

import { useId, useRef, useState, type ReactNode } from "react";
import { useInvoice } from "@/context/InvoiceContext";
import { DOC_CONFIG } from "@/lib/documents";
import {
  ACCENT_COLORS,
  CURRENCIES,
  PAYMENT_METHODS,
  PAYMENT_TERMS,
  TAX_ID_LABELS,
  TAX_PRESETS,
  calculateLineTotal,
  formatCurrency,
  type TaxType,
} from "@/types/invoice";
import { ImagePlus, Plus, RotateCcw, Trash2, X } from "lucide-react";

const MAX_LOGO_BYTES = 5 * 1024 * 1024;

/** Downscale an uploaded logo so drafts stay small enough for localStorage and the PDF. */
function readLogo(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!/^image\/(png|jpeg|webp)$/.test(file.type)) {
      reject(new Error("Please choose a PNG, JPG or WebP image."));
      return;
    }
    if (file.size > MAX_LOGO_BYTES) {
      reject(new Error("That image is over 5 MB. Please choose a smaller file."));
      return;
    }
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, 400 / img.width, 160 / img.height);
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(img.width * scale));
      canvas.height = Math.max(1, Math.round(img.height * scale));
      const ctx = canvas.getContext("2d");
      URL.revokeObjectURL(url);
      if (!ctx) {
        reject(new Error("Couldn't process that image."));
        return;
      }
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      // PNG keeps transparency; react-pdf supports PNG and JPEG data URLs.
      resolve(canvas.toDataURL("image/png"));
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Couldn't read that image."));
    };
    img.src = url;
  });
}

export default function InvoiceEditor() {
  const { docType, invoice, updateField, updateItem, addItem, removeItem, resetInvoice } =
    useInvoice();
  const cfg = DOC_CONFIG[docType];
  const isReceipt = docType === "receipt";
  const [logoError, setLogoError] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const onLogo = async (file: File | undefined) => {
    if (!file) return;
    setLogoError(null);
    try {
      updateField("businessLogo", await readLogo(file));
    } catch (e) {
      setLogoError(e instanceof Error ? e.message : "Couldn't use that image.");
    } finally {
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  const onReset = () => {
    if (window.confirm("Clear every field and start a new document? This can't be undone.")) {
      resetInvoice();
    }
  };

  return (
    <div className="space-y-6">
      <Section title="Document details">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Document title"
            value={invoice.documentTitle}
            onChange={(v) => updateField("documentTitle", v)}
            placeholder={cfg.defaultTitle}
          />
          <Input
            label={cfg.numberLabel}
            value={invoice.invoiceNumber}
            onChange={(v) => updateField("invoiceNumber", v)}
          />
          <Input
            label={cfg.dateLabel}
            type="date"
            value={invoice.invoiceDate}
            onChange={(v) => updateField("invoiceDate", v)}
          />
          {cfg.secondDateLabel ? (
            <Input
              label={cfg.secondDateLabel}
              type="date"
              value={invoice.dueDate}
              onChange={(v) => updateField("dueDate", v)}
            />
          ) : (
            <Select
              label="Payment method"
              value={invoice.paymentMethod}
              onChange={(v) => updateField("paymentMethod", v)}
              options={PAYMENT_METHODS.map((m) => ({ value: m, label: m }))}
            />
          )}
          {!isReceipt && (
            <Input
              label="Supply date (optional)"
              type="date"
              value={invoice.supplyDate}
              onChange={(v) => updateField("supplyDate", v)}
            />
          )}
          <Select
            label="Currency"
            value={invoice.currency}
            onChange={(v) => updateField("currency", v)}
            options={CURRENCIES.map((c) => ({ value: c.code, label: `${c.code} — ${c.name}` }))}
          />
          {cfg.termsLabel && (
            <Select
              label={cfg.termsLabel}
              value={invoice.paymentTerms}
              onChange={(v) => updateField("paymentTerms", v)}
              options={PAYMENT_TERMS.map((t) => ({ value: t, label: t }))}
            />
          )}
        </div>
      </Section>

      <Section title="Your business">
        <div className="flex items-center gap-4">
          {invoice.businessLogo ? (
            <div className="relative">
              {/* eslint-disable-next-line @next/next/no-img-element -- local data URL preview */}
              <img
                src={invoice.businessLogo}
                alt="Your logo"
                className="h-14 max-w-[160px] object-contain border border-[var(--border)] rounded-lg p-1 bg-white"
              />
              <button
                type="button"
                onClick={() => updateField("businessLogo", null)}
                className="absolute -top-2 -right-2 bg-white border border-[var(--border)] rounded-full p-0.5 text-[var(--muted-foreground)] hover:text-[var(--danger)]"
                aria-label="Remove logo"
              >
                <X size={14} />
              </button>
            </div>
          ) : null}
          <label className="inline-flex items-center gap-2 text-sm font-medium text-[var(--brand)] hover:text-[var(--brand-dark)] cursor-pointer">
            <ImagePlus size={16} aria-hidden="true" />
            {invoice.businessLogo ? "Change logo" : "Add logo"}
            <input
              ref={fileRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              className="sr-only"
              onChange={(e) => onLogo(e.target.files?.[0])}
            />
          </label>
        </div>
        {logoError && (
          <p role="alert" className="text-sm text-[var(--danger)]">
            {logoError}
          </p>
        )}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Business name"
            value={invoice.businessName}
            onChange={(v) => updateField("businessName", v)}
            placeholder="Your Company Ltd"
            autoComplete="organization"
          />
          <div className="grid grid-cols-[minmax(0,7rem)_1fr] gap-2">
            <Select
              label="ID type"
              value={invoice.taxIdLabel}
              onChange={(v) => updateField("taxIdLabel", v)}
              options={TAX_ID_LABELS.map((l) => ({ value: l, label: l }))}
            />
            <Input
              label="ID number"
              value={invoice.businessTaxId}
              onChange={(v) => updateField("businessTaxId", v)}
              placeholder="e.g. 51 824 753 556"
            />
          </div>
          <Input
            label="Email"
            type="email"
            value={invoice.businessEmail}
            onChange={(v) => updateField("businessEmail", v)}
            placeholder="you@company.com"
            autoComplete="email"
          />
          <Input
            label="Phone"
            type="tel"
            value={invoice.businessPhone}
            onChange={(v) => updateField("businessPhone", v)}
            placeholder="+1 234 567 890"
            autoComplete="tel"
          />
        </div>
        <Textarea
          label="Address"
          value={invoice.businessAddress}
          onChange={(v) => updateField("businessAddress", v)}
          placeholder="123 Business St, City, State 12345"
        />
      </Section>

      <Section title={cfg.partyLabel}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Client name"
            value={invoice.clientName}
            onChange={(v) => updateField("clientName", v)}
            placeholder="Client Company"
          />
          <Input
            label="Client email"
            type="email"
            value={invoice.clientEmail}
            onChange={(v) => updateField("clientEmail", v)}
            placeholder="client@example.com"
          />
        </div>
        <Textarea
          label="Client address"
          value={invoice.clientAddress}
          onChange={(v) => updateField("clientAddress", v)}
          placeholder="456 Client Ave, City, State 67890"
        />
      </Section>

      <Section title="Line items">
        <div className="space-y-3">
          <div
            className="hidden sm:grid grid-cols-12 gap-2 text-xs font-medium text-[var(--muted-foreground)] uppercase tracking-wide"
            aria-hidden="true"
          >
            <span className="col-span-5">Description</span>
            <span className="col-span-2 text-right">Qty</span>
            <span className="col-span-2 text-right">Rate</span>
            <span className="col-span-2 text-right">Amount</span>
            <span className="col-span-1" />
          </div>

          {invoice.items.map((item, idx) => (
            <div
              key={item.id}
              className="grid grid-cols-12 gap-2 items-center border-b border-[var(--border)] pb-3 sm:border-0 sm:pb-0"
            >
              <input
                type="text"
                value={item.description}
                onChange={(e) => updateItem(item.id, "description", e.target.value)}
                placeholder="Item description"
                aria-label={`Item ${idx + 1} description`}
                className={`col-span-12 sm:col-span-5 ${fieldClass}`}
              />
              <input
                type="number"
                inputMode="decimal"
                value={item.quantity || ""}
                onChange={(e) => updateItem(item.id, "quantity", parseFloat(e.target.value) || 0)}
                min="0"
                step="any"
                placeholder="Qty"
                aria-label={`Item ${idx + 1} quantity`}
                className={`col-span-3 sm:col-span-2 text-right ${fieldClass}`}
              />
              <input
                type="number"
                inputMode="decimal"
                value={item.rate || ""}
                onChange={(e) => updateItem(item.id, "rate", parseFloat(e.target.value) || 0)}
                step="0.01"
                placeholder="Rate"
                aria-label={`Item ${idx + 1} rate`}
                className={`col-span-4 sm:col-span-2 text-right ${fieldClass}`}
              />
              <div
                className="col-span-4 sm:col-span-2 px-1 py-2 text-sm text-right font-medium text-[var(--foreground)] tabular-nums truncate"
                aria-label={`Item ${idx + 1} amount`}
                title={formatCurrency(calculateLineTotal(item), invoice.currency)}
              >
                {calculateLineTotal(item).toLocaleString("en-US", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </div>
              <button
                type="button"
                onClick={() => removeItem(item.id)}
                disabled={invoice.items.length === 1}
                className="col-span-1 p-2 justify-self-end text-[var(--muted-foreground)] hover:text-[var(--danger)] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                aria-label={`Remove item ${idx + 1}`}
                title="Remove item"
              >
                <Trash2 size={16} aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={addItem}
          className="mt-3 flex items-center gap-2 text-sm font-medium text-[var(--brand)] hover:text-[var(--brand-dark)] transition-colors"
        >
          <Plus size={16} aria-hidden="true" />
          Add line item
        </button>
      </Section>

      <Section title="Tax & discount">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Select
            label="Tax type"
            value={invoice.taxType}
            onChange={(v) => updateField("taxType", v as TaxType)}
            options={(Object.keys(TAX_PRESETS) as TaxType[]).map((key) => ({
              value: key,
              label: TAX_PRESETS[key].label,
            }))}
          />
          <NumberInput
            label="Tax rate (%)"
            value={invoice.taxRate}
            onChange={(v) => updateField("taxRate", v)}
            disabled={invoice.taxType === "none"}
            max={100}
          />
          <NumberInput
            label="Discount (%)"
            value={invoice.discount}
            onChange={(v) => updateField("discount", v)}
            max={100}
          />
          <div className="flex items-end pb-2">
            <label className="flex items-center gap-2 text-sm cursor-pointer">
              <input
                type="checkbox"
                checked={invoice.taxInclusive}
                onChange={(e) => updateField("taxInclusive", e.target.checked)}
                disabled={invoice.taxType === "none"}
                className="w-4 h-4 rounded border-[var(--border)] accent-[var(--brand)]"
              />
              Prices already include tax
            </label>
          </div>
          {invoice.taxType === "gst" && invoice.currency === "INR" && (
            <label className="flex items-center gap-2 text-sm cursor-pointer sm:col-span-2">
              <input
                type="checkbox"
                checked={invoice.splitGst}
                onChange={(e) => updateField("splitGst", e.target.checked)}
                className="w-4 h-4 rounded border-[var(--border)] accent-[var(--brand)]"
              />
              Split into CGST + SGST (intra-state supply) — untick for IGST
            </label>
          )}
        </div>
      </Section>

      <Section title={isReceipt ? "Notes" : "Payment & notes"}>
        {!isReceipt && (
          <Textarea
            label="Payment details"
            value={invoice.paymentDetails}
            onChange={(v) => updateField("paymentDetails", v)}
            placeholder={"Bank: Example Bank\nAccount name: Your Company Ltd\nAccount no.: 12345678 · Sort/BSB: 00-00-00"}
          />
        )}
        <Textarea
          label="Notes"
          value={invoice.notes}
          onChange={(v) => updateField("notes", v)}
          placeholder={isReceipt ? "Thank you for your payment!" : "Thank you for your business."}
        />
      </Section>

      <Section title="Design">
        <fieldset>
          <legend className="block text-xs font-medium text-[var(--muted-foreground)] mb-2">Accent colour</legend>
          <div className="flex flex-wrap gap-2.5">
            {ACCENT_COLORS.map((c) => {
              const selected = invoice.accentColor.toLowerCase() === c.value;
              return (
                <button
                  key={c.value}
                  type="button"
                  onClick={() => updateField("accentColor", c.value)}
                  aria-pressed={selected}
                  aria-label={c.name}
                  title={c.name}
                  className={`w-8 h-8 rounded-full border-2 transition-transform hover:scale-110 ${
                    selected ? "border-[var(--foreground)] ring-2 ring-offset-2 ring-[var(--border)]" : "border-white shadow"
                  }`}
                  style={{ backgroundColor: c.value }}
                />
              );
            })}
          </div>
        </fieldset>
      </Section>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-[var(--muted-foreground)]">
          Drafts are saved automatically in this browser only.
        </p>
        <button
          type="button"
          onClick={onReset}
          className="flex items-center gap-2 text-sm text-[var(--muted-foreground)] hover:text-[var(--danger)] transition-colors"
        >
          <RotateCcw size={14} aria-hidden="true" />
          Start over
        </button>
      </div>
    </div>
  );
}

// ---- form primitives ----

const fieldClass =
  "w-full min-w-0 px-3 py-2 border border-[var(--border)] rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[var(--brand)] focus:border-transparent disabled:bg-[var(--muted)] disabled:text-[var(--muted-foreground)]";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="bg-white border border-[var(--border)] rounded-xl p-4 sm:p-5 space-y-4">
      <h2 className="text-sm font-semibold text-[var(--foreground)] uppercase tracking-wide">
        {title}
      </h2>
      {children}
    </section>
  );
}

function Label({ htmlFor, children }: { htmlFor: string; children: ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="block text-xs font-medium text-[var(--muted-foreground)] mb-1">
      {children}
    </label>
  );
}

function Input({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
  autoComplete,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  placeholder?: string;
  autoComplete?: string;
}) {
  const id = useId();
  return (
    <div className="min-w-0">
      <Label htmlFor={id}>{label}</Label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoComplete={autoComplete ?? "off"}
        className={fieldClass}
      />
    </div>
  );
}

function NumberInput({
  label,
  value,
  onChange,
  disabled,
  max,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
  disabled?: boolean;
  max?: number;
}) {
  const id = useId();
  return (
    <div className="min-w-0">
      <Label htmlFor={id}>{label}</Label>
      <input
        id={id}
        type="number"
        inputMode="decimal"
        value={value === 0 ? "" : String(value)}
        placeholder="0"
        onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
        min="0"
        max={max}
        step="any"
        disabled={disabled}
        className={fieldClass}
      />
    </div>
  );
}

function Textarea({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}) {
  const id = useId();
  return (
    <div>
      <Label htmlFor={id}>{label}</Label>
      <textarea
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={3}
        className={`${fieldClass} resize-y`}
      />
    </div>
  );
}

function Select({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
}) {
  const id = useId();
  return (
    <div className="min-w-0">
      <Label htmlFor={id}>{label}</Label>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className={fieldClass}>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}

