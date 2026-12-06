export interface LineItem {
  id: string;
  description: string;
  quantity: number;
  rate: number;
}

export type TaxType = "none" | "gst" | "vat" | "sales_tax" | "custom";

export interface InvoiceData {
  /** Heading printed on the document, e.g. "Invoice", "Tax Invoice", "Quote". */
  documentTitle: string;
  invoiceNumber: string;
  invoiceDate: string; // YYYY-MM-DD (local)
  dueDate: string; // YYYY-MM-DD (local); "valid until" for estimates
  /** Optional date the goods/services were supplied (required on UK invoices when it differs). */
  supplyDate: string;

  // Business details
  businessName: string;
  businessEmail: string;
  businessPhone: string;
  businessAddress: string;
  businessTaxId: string;
  taxIdLabel: string; // "ABN", "VAT No.", "GSTIN", ...
  businessLogo: string | null; // data URL, downscaled in the browser

  // Client details
  clientName: string;
  clientEmail: string;
  clientAddress: string;

  items: LineItem[];

  // Tax
  taxType: TaxType;
  taxRate: number; // percentage
  taxInclusive: boolean;
  /** India: show GST as CGST + SGST halves (intra-state supply). */
  splitGst: boolean;
  discount: number; // percentage

  // Additional
  notes: string;
  /** How to pay: bank details, PayPal, payment link… shown in its own block. */
  paymentDetails: string;
  paymentTerms: string;
  paymentMethod: string; // receipts
  currency: string;
  /** Document accent colour (#rrggbb). */
  accentColor: string;
}

/** Curated accent colours that print well and keep text contrast on white. */
export const ACCENT_COLORS = [
  { name: "Navy", value: "#1e3a8a" },
  { name: "Blue", value: "#1d4ed8" },
  { name: "Charcoal", value: "#1f2937" },
  { name: "Teal", value: "#0f766e" },
  { name: "Emerald", value: "#047857" },
  { name: "Plum", value: "#6b21a8" },
  { name: "Burgundy", value: "#9f1239" },
  { name: "Amber", value: "#b45309" },
] as const;

/** Mix a #rrggbb colour with white. amount 0 = colour, 1 = white. */
export function tint(hex: string, amount: number): string {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex);
  if (!m) return "#f8fafc";
  const n = parseInt(m[1], 16);
  const mix = (c: number) => Math.round(c + (255 - c) * amount);
  const r = mix((n >> 16) & 255);
  const g = mix((n >> 8) & 255);
  const b = mix(n & 255);
  return `#${((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1)}`;
}

export function isHexColor(value: unknown): value is string {
  return typeof value === "string" && /^#[0-9a-f]{6}$/i.test(value);
}

export const CURRENCIES = [
  { code: "USD", symbol: "$", name: "US Dollar" },
  { code: "AUD", symbol: "A$", name: "Australian Dollar" },
  { code: "EUR", symbol: "€", name: "Euro" },
  { code: "GBP", symbol: "£", name: "British Pound" },
  { code: "CAD", symbol: "C$", name: "Canadian Dollar" },
  { code: "NZD", symbol: "NZ$", name: "New Zealand Dollar" },
  { code: "INR", symbol: "₹", name: "Indian Rupee" },
  { code: "SGD", symbol: "S$", name: "Singapore Dollar" },
  { code: "JPY", symbol: "¥", name: "Japanese Yen" },
] as const;

/** `rate: null` keeps whatever rate the user already entered. */
export const TAX_PRESETS: Record<TaxType, { label: string; rate: number | null; short: string }> = {
  none: { label: "No tax", rate: 0, short: "Tax" },
  gst: { label: "GST", rate: 10, short: "GST" },
  vat: { label: "VAT", rate: 20, short: "VAT" },
  sales_tax: { label: "Sales tax", rate: null, short: "Sales Tax" },
  custom: { label: "Custom / other", rate: null, short: "Tax" },
};

export const TAX_ID_LABELS = ["Tax ID", "ABN", "VAT No.", "GSTIN", "GST/HST No.", "EIN", "NZBN"] as const;

export const PAYMENT_TERMS = ["Due on Receipt", "Net 7", "Net 14", "Net 30", "Net 60"] as const;

export const PAYMENT_METHODS = [
  "Bank transfer",
  "Card",
  "Cash",
  "PayPal",
  "Cheque",
  "Other",
] as const;

// ---------- dates (always local time, never UTC) ----------

export function toISODateLocal(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function addDays(isoDate: string, days: number): string {
  const [y, m, d] = isoDate.split("-").map(Number);
  if (!y || !m || !d) return isoDate;
  return toISODateLocal(new Date(y, m - 1, d + days));
}

/** Days implied by a payment-terms string ("Net 30" → 30, "Due on Receipt" → 0). */
export function termsToDays(terms: string): number | null {
  if (terms === "Due on Receipt") return 0;
  const match = /^Net (\d+)$/.exec(terms);
  return match ? Number(match[1]) : null;
}

export function formatDate(isoDate: string, currency: string): string {
  if (!isoDate) return "";
  const [y, m, d] = isoDate.split("-").map(Number);
  if (!y || !m || !d) return isoDate;
  return new Date(y, m - 1, d).toLocaleDateString(currency === "USD" ? "en-US" : "en-GB", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

// ---------- ids ----------

export function newId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    try {
      return crypto.randomUUID();
    } catch {
      // randomUUID throws outside secure contexts (plain http) — fall through
    }
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

export function blankItem(): LineItem {
  return { id: newId(), description: "", quantity: 1, rate: 0 };
}

// ---------- maths ----------

export function calculateLineTotal(item: LineItem): number {
  return (Number(item.quantity) || 0) * (Number(item.rate) || 0);
}

export function calculateSubtotal(items: LineItem[]): number {
  return items.reduce((sum, item) => sum + calculateLineTotal(item), 0);
}

export function calculateTotal(invoice: InvoiceData): {
  subtotal: number;
  discountAmount: number;
  taxAmount: number;
  total: number;
} {
  const subtotal = calculateSubtotal(invoice.items);
  const discountPct = clamp(invoice.discount, 0, 100);
  const taxPct = invoice.taxType === "none" ? 0 : clamp(invoice.taxRate, 0, 100);
  const discountAmount = subtotal * (discountPct / 100);
  const afterDiscount = subtotal - discountAmount;
  const taxAmount = invoice.taxInclusive
    ? afterDiscount - afterDiscount / (1 + taxPct / 100)
    : afterDiscount * (taxPct / 100);
  const total = invoice.taxInclusive ? afterDiscount : afterDiscount + taxAmount;
  return { subtotal, discountAmount, taxAmount, total };
}

export function effectiveTaxRate(invoice: InvoiceData): number {
  return invoice.taxType === "none" ? 0 : clamp(invoice.taxRate, 0, 100);
}

export function taxLabel(invoice: InvoiceData): string {
  return TAX_PRESETS[invoice.taxType]?.short ?? "Tax";
}

/** Tax rows for the totals block — one row, or CGST + SGST halves for split Indian GST. */
export function taxLines(invoice: InvoiceData, taxAmount: number): { label: string; amount: number }[] {
  const rate = effectiveTaxRate(invoice);
  if (rate <= 0) return [];
  const incl = invoice.taxInclusive ? ", included" : "";
  if (invoice.splitGst && invoice.taxType === "gst") {
    const half = Math.round((rate / 2) * 1000) / 1000;
    return [
      { label: `CGST (${half}%${incl})`, amount: taxAmount / 2 },
      { label: `SGST (${half}%${incl})`, amount: taxAmount / 2 },
    ];
  }
  // Indian GST that isn't split is inter-state, which is IGST.
  const label = invoice.taxType === "gst" && invoice.currency === "INR" ? "IGST" : taxLabel(invoice);
  return [{ label: `${label} (${rate}%${incl})`, amount: taxAmount }];
}

export function clamp(value: number, min: number, max: number): number {
  const n = Number(value);
  if (!Number.isFinite(n)) return min;
  return Math.min(max, Math.max(min, n));
}

// ---------- formatting ----------

export function formatCurrency(amount: number, currencyCode: string): string {
  try {
    return new Intl.NumberFormat("en-US", { style: "currency", currency: currencyCode }).format(
      Number.isFinite(amount) ? amount : 0
    );
  } catch {
    return `${currencyCode} ${(Number.isFinite(amount) ? amount : 0).toFixed(2)}`;
  }
}

/**
 * The built-in PDF fonts (Helvetica) only cover Latin-1 + a few symbols such as €.
 * Fall back to the ISO code ("INR 1,000.00") when the symbol can't be drawn.
 */
export function formatCurrencyForPdf(amount: number, currencyCode: string): string {
  const withSymbol = formatCurrency(amount, currencyCode);
  if (!/[^\u0000-ÿ€]/.test(withSymbol)) return withSymbol;
  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: currencyCode,
      currencyDisplay: "code",
    })
      .format(Number.isFinite(amount) ? amount : 0)
      .replace(/ /g, " ");
  } catch {
    return `${currencyCode} ${amount.toFixed(2)}`;
  }
}
