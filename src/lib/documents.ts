import {
  type InvoiceData,
  type TaxType,
  addDays,
  blankItem,
  clamp,
  isHexColor,
  termsToDays,
  toISODateLocal,
  CURRENCIES,
  TAX_PRESETS,
} from "@/types/invoice";

export type DocType = "invoice" | "estimate" | "receipt";

export interface DocConfig {
  defaultTitle: string;
  numberLabel: string;
  numberPrefix: string;
  dateLabel: string;
  /** null hides the second date (receipts). */
  secondDateLabel: string | null;
  partyLabel: string;
  totalLabel: string;
  /** null hides payment terms (receipts show payment method instead). */
  termsLabel: string | null;
  /** Site UI colour for this generator (buttons). */
  accent: string;
  /** Default colour printed on the document; the user can change it. */
  defaultDocAccent: string;
  filePrefix: string;
  downloadLabel: string;
  storageKey: string;
}

export const DOC_CONFIG: Record<DocType, DocConfig> = {
  invoice: {
    defaultTitle: "Invoice",
    numberLabel: "Invoice number",
    numberPrefix: "INV-",
    dateLabel: "Invoice date",
    secondDateLabel: "Due date",
    partyLabel: "Bill to",
    totalLabel: "Total due",
    termsLabel: "Payment terms",
    accent: "#2563eb",
    defaultDocAccent: "#1e3a8a",
    filePrefix: "invoice",
    downloadLabel: "Download PDF",
    storageKey: "invokit:v1:invoice",
  },
  estimate: {
    defaultTitle: "Estimate",
    numberLabel: "Estimate number",
    numberPrefix: "EST-",
    dateLabel: "Estimate date",
    secondDateLabel: "Valid until",
    partyLabel: "Prepared for",
    totalLabel: "Estimate total",
    termsLabel: "Payment terms",
    accent: "#d97706",
    defaultDocAccent: "#b45309",
    filePrefix: "estimate",
    downloadLabel: "Download Estimate PDF",
    storageKey: "invokit:v1:estimate",
  },
  receipt: {
    defaultTitle: "Receipt",
    numberLabel: "Receipt number",
    numberPrefix: "REC-",
    dateLabel: "Date paid",
    secondDateLabel: null,
    partyLabel: "Received from",
    totalLabel: "Amount paid",
    termsLabel: null,
    accent: "#16a34a",
    defaultDocAccent: "#047857",
    filePrefix: "receipt",
    downloadLabel: "Download Receipt PDF",
    storageKey: "invokit:v1:receipt",
  },
};

// ---------- region presets (from landing pages: /invoice-generator/?region=au) ----------

interface RegionPreset {
  splitGst?: boolean;
  currency: string;
  taxType: TaxType;
  taxRate: number;
  taxIdLabel: string;
  /** Invoice heading for this region; estimates/receipts keep their own. */
  invoiceTitle?: string;
}

export const REGION_PRESETS: Record<string, RegionPreset> = {
  au: { currency: "AUD", taxType: "gst", taxRate: 10, taxIdLabel: "ABN", invoiceTitle: "Tax Invoice" },
  nz: { currency: "NZD", taxType: "gst", taxRate: 15, taxIdLabel: "NZBN", invoiceTitle: "Tax Invoice" },
  uk: { currency: "GBP", taxType: "vat", taxRate: 20, taxIdLabel: "VAT No." },
  us: { currency: "USD", taxType: "sales_tax", taxRate: 0, taxIdLabel: "EIN" },
  ca: { currency: "CAD", taxType: "gst", taxRate: 5, taxIdLabel: "GST/HST No." },
  in: { currency: "INR", taxType: "gst", taxRate: 18, taxIdLabel: "GSTIN", invoiceTitle: "Tax Invoice", splitGst: true },
};

export function applyRegionPreset(data: InvoiceData, region: string, docType: DocType): InvoiceData {
  const preset = REGION_PRESETS[region];
  if (!preset) return data;
  return {
    ...data,
    currency: preset.currency,
    taxType: preset.taxType,
    taxRate: preset.taxRate,
    taxIdLabel: preset.taxIdLabel,
    splitGst: preset.splitGst ?? false,
    documentTitle:
      docType === "invoice" && preset.invoiceTitle ? preset.invoiceTitle : data.documentTitle,
  };
}

// ---------- defaults & persistence ----------

export function createDefaultInvoice(docType: DocType): InvoiceData {
  const cfg = DOC_CONFIG[docType];
  const today = toISODateLocal(new Date());
  return {
    documentTitle: cfg.defaultTitle,
    invoiceNumber: `${cfg.numberPrefix}0001`,
    invoiceDate: today,
    dueDate: docType === "receipt" ? today : addDays(today, 30),
    supplyDate: "",
    businessName: "",
    businessEmail: "",
    businessPhone: "",
    businessAddress: "",
    businessTaxId: "",
    taxIdLabel: "Tax ID",
    businessLogo: null,
    clientName: "",
    clientEmail: "",
    clientAddress: "",
    items: [blankItem()],
    taxType: "none",
    taxRate: 0,
    taxInclusive: false,
    splitGst: false,
    discount: 0,
    notes: "",
    paymentDetails: "",
    paymentTerms: "Net 30",
    paymentMethod: "Bank transfer",
    currency: "USD",
    accentColor: cfg.defaultDocAccent,
  };
}

/** Merge untrusted saved JSON over fresh defaults so old/partial drafts can't break the app. */
export function sanitizeInvoice(raw: unknown, docType: DocType): InvoiceData | null {
  if (!raw || typeof raw !== "object") return null;
  const base = createDefaultInvoice(docType);
  const r = raw as Record<string, unknown>;
  const out: InvoiceData = { ...base };

  const strKeys = [
    "documentTitle",
    "invoiceNumber",
    "invoiceDate",
    "dueDate",
    "supplyDate",
    "businessName",
    "businessEmail",
    "businessPhone",
    "businessAddress",
    "businessTaxId",
    "taxIdLabel",
    "clientName",
    "clientEmail",
    "clientAddress",
    "notes",
    "paymentDetails",
    "paymentTerms",
    "paymentMethod",
  ] as const;
  for (const k of strKeys) {
    if (typeof r[k] === "string") out[k] = r[k] as string;
  }
  if (typeof r.currency === "string" && CURRENCIES.some((c) => c.code === r.currency)) {
    out.currency = r.currency;
  }
  if (typeof r.taxType === "string" && r.taxType in TAX_PRESETS) {
    out.taxType = r.taxType as TaxType;
  }
  if (typeof r.taxRate === "number") out.taxRate = clamp(r.taxRate, 0, 100);
  if (typeof r.discount === "number") out.discount = clamp(r.discount, 0, 100);
  if (typeof r.taxInclusive === "boolean") out.taxInclusive = r.taxInclusive;
  if (typeof r.splitGst === "boolean") out.splitGst = r.splitGst;
  if (isHexColor(r.accentColor)) out.accentColor = r.accentColor;
  if (typeof r.businessLogo === "string" && r.businessLogo.startsWith("data:image/")) {
    out.businessLogo = r.businessLogo;
  }
  if (Array.isArray(r.items) && r.items.length > 0) {
    out.items = r.items
      .filter((i): i is Record<string, unknown> => !!i && typeof i === "object")
      .slice(0, 200)
      .map((i) => ({
        id: typeof i.id === "string" ? i.id : blankItem().id,
        description: typeof i.description === "string" ? i.description : "",
        quantity: typeof i.quantity === "number" && Number.isFinite(i.quantity) ? i.quantity : 0,
        rate: typeof i.rate === "number" && Number.isFinite(i.rate) ? i.rate : 0,
      }));
    if (out.items.length === 0) out.items = [blankItem()];
  }
  return out;
}

export function loadDraft(docType: DocType): InvoiceData | null {
  try {
    const raw = window.localStorage.getItem(DOC_CONFIG[docType].storageKey);
    return raw ? sanitizeInvoice(JSON.parse(raw), docType) : null;
  } catch {
    return null;
  }
}

export function saveDraft(docType: DocType, data: InvoiceData): void {
  try {
    window.localStorage.setItem(DOC_CONFIG[docType].storageKey, JSON.stringify(data));
  } catch {
    // Storage full or blocked (private mode) — the editor keeps working without autosave.
  }
}

export function clearDraft(docType: DocType): void {
  try {
    window.localStorage.removeItem(DOC_CONFIG[docType].storageKey);
  } catch {
    // ignore
  }
}

/** Turn an approved estimate into an invoice draft (used by "Convert to invoice"). */
export function estimateToInvoice(estimate: InvoiceData): InvoiceData {
  const today = toISODateLocal(new Date());
  const days = termsToDays(estimate.paymentTerms) ?? 30;
  const number = estimate.invoiceNumber.startsWith("EST-")
    ? `INV-${estimate.invoiceNumber.slice(4)}`
    : estimate.invoiceNumber;
  const title = /estimate|quote/i.test(estimate.documentTitle) ? "Invoice" : estimate.documentTitle;
  return {
    ...estimate,
    accentColor:
      estimate.accentColor === DOC_CONFIG.estimate.defaultDocAccent
        ? DOC_CONFIG.invoice.defaultDocAccent
        : estimate.accentColor,
    documentTitle: title || "Invoice",
    invoiceNumber: number,
    invoiceDate: today,
    dueDate: addDays(today, days),
  };
}
