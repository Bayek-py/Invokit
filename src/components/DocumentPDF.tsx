import { Document, Font, Image, Page, StyleSheet, Text, View } from "@react-pdf/renderer";
import { DOC_CONFIG, type DocType } from "@/lib/documents";
import {
  type InvoiceData,
  calculateLineTotal,
  calculateTotal,
  formatCurrencyForPdf as money,
  formatDate,
  isHexColor,
  taxLines,
  tint,
} from "@/types/invoice";

export type PdfFont = "Inter" | "Helvetica";

let fontsRegistered = false;

/** Inter (SIL OFL) is served from /public/fonts. Registered lazily, in the browser only. */
export function registerPdfFonts() {
  if (fontsRegistered || typeof window === "undefined") return;
  const base = `${window.location.origin}/fonts`;
  Font.register({
    family: "Inter",
    fonts: [
      { src: `${base}/inter-latin-400-normal.woff`, fontWeight: 400 },
      { src: `${base}/inter-latin-500-normal.woff`, fontWeight: 500 },
      { src: `${base}/inter-latin-600-normal.woff`, fontWeight: 600 },
      { src: `${base}/inter-latin-700-normal.woff`, fontWeight: 700 },
    ],
  });
  // Never split words with hyphens — it reads as machine-made.
  Font.registerHyphenationCallback((word) => [word]);
  fontsRegistered = true;
}

const INK = "#111827";
const BODY = "#374151";
const MUTED = "#6b7280";
const HAIRLINE = "#e5e7eb";

function makeStyles(font: PdfFont, accent: string) {
  // Weight helper that also works with the built-in Helvetica fallback.
  const w = (weight: 400 | 500 | 600 | 700) =>
    font === "Inter"
      ? { fontFamily: "Inter", fontWeight: weight }
      : { fontFamily: weight >= 600 ? "Helvetica-Bold" : "Helvetica" };

  return StyleSheet.create({
    page: {
      paddingTop: 44,
      paddingHorizontal: 48,
      paddingBottom: 70,
      fontSize: 9.5,
      color: BODY,
      lineHeight: 1.4,
      ...w(400),
    },
    header: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" },
    headerLeft: { maxWidth: "58%" },
    logo: { maxHeight: 46, maxWidth: 160, objectFit: "contain", marginBottom: 10 },
    businessName: { fontSize: 15, lineHeight: 1.25, color: INK, marginBottom: 4, ...w(600) },
    small: { fontSize: 8.5, color: MUTED, lineHeight: 1.5 },
    headerRight: { alignItems: "flex-end" },
    docTitle: { fontSize: 22, lineHeight: 1.15, color: accent, letterSpacing: 2.4, textTransform: "uppercase", ...w(700) },
    docNumber: { fontSize: 9.5, lineHeight: 1.3, color: MUTED, marginTop: 5 },
    paidStamp: {
      marginTop: 8,
      borderWidth: 1.5,
      borderColor: accent,
      borderRadius: 3,
      paddingVertical: 2,
      paddingHorizontal: 9,
      color: accent,
      fontSize: 8,
      lineHeight: 1.3,
      letterSpacing: 2.2,
      ...w(700),
    },
    rule: { height: 2, backgroundColor: accent, marginTop: 18, marginBottom: 22 },
    info: { flexDirection: "row", justifyContent: "space-between", marginBottom: 26 },
    party: { width: "52%" },
    label: {
      fontSize: 7.5,
      color: MUTED,
      letterSpacing: 1.1,
      textTransform: "uppercase",
      marginBottom: 5,
      ...w(600),
    },
    clientName: { fontSize: 11, lineHeight: 1.3, color: INK, marginBottom: 3, ...w(600) },
    metaCol: { width: "42%" },
    metaRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 4 },
    metaLabel: { fontSize: 8.5, color: MUTED },
    metaValue: { fontSize: 9, color: INK, ...w(500) },
    duePanel: {
      marginTop: 8,
      backgroundColor: tint(accent, 0.92),
      borderRadius: 4,
      paddingVertical: 9,
      paddingHorizontal: 12,
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },
    duePanelLabel: { fontSize: 7.5, lineHeight: 1.2, color: accent, letterSpacing: 1, textTransform: "uppercase", ...w(600) },
    duePanelValue: { fontSize: 14, lineHeight: 1.2, color: accent, ...w(700) },
    tableHead: {
      flexDirection: "row",
      backgroundColor: tint(accent, 0.94),
      borderRadius: 3,
      paddingVertical: 7,
      paddingHorizontal: 10,
    },
    th: { fontSize: 7.5, color: "#1f2937", letterSpacing: 0.9, textTransform: "uppercase", ...w(600) },
    row: {
      flexDirection: "row",
      paddingVertical: 9,
      paddingHorizontal: 10,
      borderBottomWidth: 0.75,
      borderBottomColor: HAIRLINE,
    },
    td: { fontSize: 9.5, color: BODY },
    tdStrong: { fontSize: 9.5, color: INK, ...w(600) },
    colDesc: { flex: 1, paddingRight: 10 },
    colQty: { width: 46, textAlign: "right" },
    colRate: { width: 86, textAlign: "right" },
    colAmount: { width: 92, textAlign: "right" },
    totals: { marginTop: 16, alignItems: "flex-end" },
    totalsBox: { width: 250 },
    totalsRow: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 4, paddingHorizontal: 10 },
    totalsLabel: { fontSize: 9, color: MUTED },
    totalsValue: { fontSize: 9.5, color: INK, ...w(500) },
    grand: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginTop: 6,
      backgroundColor: accent,
      borderRadius: 4,
      paddingVertical: 9,
      paddingHorizontal: 10,
    },
    grandLabel: { fontSize: 9, lineHeight: 1.2, color: "#ffffff", letterSpacing: 0.9, textTransform: "uppercase", ...w(600) },
    grandValue: { fontSize: 13, lineHeight: 1.2, color: "#ffffff", ...w(700) },
    extras: { flexDirection: "row", marginTop: 30, paddingTop: 16, borderTopWidth: 0.75, borderTopColor: HAIRLINE },
    extraCol: { flex: 1 },
    extraText: { fontSize: 9, color: BODY, lineHeight: 1.55 },
    footer: {
      position: "absolute",
      bottom: 30,
      left: 48,
      right: 48,
      flexDirection: "row",
      justifyContent: "space-between",
      paddingTop: 8,
      borderTopWidth: 0.75,
      borderTopColor: HAIRLINE,
      fontSize: 7.5,
      color: "#9ca3af",
    },
  });
}

export default function DocumentPDF({
  invoice,
  docType,
  font = "Inter",
}: {
  invoice: InvoiceData;
  docType: DocType;
  font?: PdfFont;
}) {
  const cfg = DOC_CONFIG[docType];
  const accent = isHexColor(invoice.accentColor) ? invoice.accentColor : cfg.defaultDocAccent;
  const s = makeStyles(font, accent);
  const { subtotal, discountAmount, taxAmount, total } = calculateTotal(invoice);
  const curr = invoice.currency;
  const title = invoice.documentTitle.trim() || cfg.defaultTitle;
  const contact = [invoice.businessName, invoice.businessEmail, invoice.businessPhone].filter(Boolean).join("   ·   ");
  const hasPayment = docType !== "receipt" && invoice.paymentDetails.trim() !== "";
  const hasNotes = invoice.notes.trim() !== "";

  return (
    <Document
      title={`${title} ${invoice.invoiceNumber}`.trim()}
      author={invoice.businessName || undefined}
      subject={invoice.clientName ? `${title} for ${invoice.clientName}` : title}
      creator={invoice.businessName || undefined}
      producer={invoice.businessName || undefined}
    >
      <Page size="A4" style={s.page}>
        {/* Header */}
        <View style={s.header}>
          <View style={s.headerLeft}>
            {invoice.businessLogo ? (
              // eslint-disable-next-line jsx-a11y/alt-text -- react-pdf Image has no alt prop
              <Image src={invoice.businessLogo} style={s.logo} />
            ) : null}
            <Text style={s.businessName}>{invoice.businessName || "Your Business Name"}</Text>
            {invoice.businessAddress ? <Text style={s.small}>{invoice.businessAddress}</Text> : null}
            {invoice.businessTaxId ? (
              <Text style={s.small}>
                {invoice.taxIdLabel} {invoice.businessTaxId}
              </Text>
            ) : null}
          </View>
          <View style={s.headerRight}>
            <Text style={s.docTitle}>{title}</Text>
            <Text style={s.docNumber}>No. {invoice.invoiceNumber}</Text>
            {docType === "receipt" ? <Text style={s.paidStamp}>PAID</Text> : null}
          </View>
        </View>

        <View style={s.rule} />

        {/* Party + key facts */}
        <View style={s.info}>
          <View style={s.party}>
            <Text style={s.label}>{cfg.partyLabel}</Text>
            <Text style={s.clientName}>{invoice.clientName || "Client Name"}</Text>
            {invoice.clientAddress ? <Text style={s.small}>{invoice.clientAddress}</Text> : null}
            {invoice.clientEmail ? <Text style={s.small}>{invoice.clientEmail}</Text> : null}
          </View>
          <View style={s.metaCol}>
            <Meta s={s} label={cfg.dateLabel} value={formatDate(invoice.invoiceDate, curr)} />
            {invoice.supplyDate && docType !== "receipt" ? (
              <Meta s={s} label="Supply date" value={formatDate(invoice.supplyDate, curr)} />
            ) : null}
            {cfg.secondDateLabel ? (
              <Meta s={s} label={cfg.secondDateLabel} value={formatDate(invoice.dueDate, curr)} />
            ) : null}
            {cfg.termsLabel ? <Meta s={s} label={cfg.termsLabel} value={invoice.paymentTerms} /> : null}
            {docType === "receipt" ? <Meta s={s} label="Payment method" value={invoice.paymentMethod} /> : null}
            <View style={s.duePanel}>
              <Text style={s.duePanelLabel}>{cfg.totalLabel}</Text>
              <Text style={s.duePanelValue}>{money(total, curr)}</Text>
            </View>
          </View>
        </View>

        {/* Line items */}
        <View style={s.tableHead} fixed>
          <Text style={[s.th, s.colDesc]}>Description</Text>
          <Text style={[s.th, s.colQty]}>Qty</Text>
          <Text style={[s.th, s.colRate]}>Rate</Text>
          <Text style={[s.th, s.colAmount]}>Amount</Text>
        </View>
        {invoice.items.map((item) => (
          <View key={item.id} style={s.row} wrap={false}>
            <Text style={[s.td, s.colDesc]}>{item.description || "Item description"}</Text>
            <Text style={[s.td, s.colQty]}>{String(item.quantity)}</Text>
            <Text style={[s.td, s.colRate]}>{money(item.rate, curr)}</Text>
            <Text style={[s.tdStrong, s.colAmount]}>{money(calculateLineTotal(item), curr)}</Text>
          </View>
        ))}

        {/* Totals */}
        <View style={s.totals} wrap={false}>
          <View style={s.totalsBox}>
            <View style={s.totalsRow}>
              <Text style={s.totalsLabel}>Subtotal</Text>
              <Text style={s.totalsValue}>{money(subtotal, curr)}</Text>
            </View>
            {invoice.discount > 0 ? (
              <View style={s.totalsRow}>
                <Text style={s.totalsLabel}>Discount ({invoice.discount}%)</Text>
                <Text style={s.totalsValue}>-{money(discountAmount, curr)}</Text>
              </View>
            ) : null}
            {taxLines(invoice, taxAmount).map((t) => (
              <View key={t.label} style={s.totalsRow}>
                <Text style={s.totalsLabel}>{t.label}</Text>
                <Text style={s.totalsValue}>{money(t.amount, curr)}</Text>
              </View>
            ))}
            <View style={s.grand}>
              <Text style={s.grandLabel}>{cfg.totalLabel}</Text>
              <Text style={s.grandValue}>{money(total, curr)}</Text>
            </View>
          </View>
        </View>

        {/* Payment details + notes */}
        {hasPayment || hasNotes ? (
          <View style={s.extras} wrap={false}>
            {hasPayment ? (
              <View style={[s.extraCol, hasNotes ? { paddingRight: 18 } : {}]}>
                <Text style={s.label}>Payment details</Text>
                <Text style={s.extraText}>{invoice.paymentDetails}</Text>
              </View>
            ) : null}
            {hasNotes ? (
              <View style={s.extraCol}>
                <Text style={s.label}>Notes</Text>
                <Text style={s.extraText}>{invoice.notes}</Text>
              </View>
            ) : null}
          </View>
        ) : null}

        {/* Footer on every page */}
        <View style={s.footer} fixed>
          <Text>{contact}</Text>
          <Text render={({ pageNumber, totalPages }) => (totalPages > 1 ? `Page ${pageNumber} of ${totalPages}` : "")} />
        </View>
      </Page>
    </Document>
  );
}

function Meta({ s, label, value }: { s: ReturnType<typeof makeStyles>; label: string; value: string }) {
  return (
    <View style={s.metaRow}>
      <Text style={s.metaLabel}>{label}</Text>
      <Text style={s.metaValue}>{value}</Text>
    </View>
  );
}
