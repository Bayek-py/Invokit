import { Document, Image, Page, StyleSheet, Text, View } from "@react-pdf/renderer";
import { DOC_CONFIG, type DocType } from "@/lib/documents";
import {
  type InvoiceData,
  calculateLineTotal,
  calculateTotal,
  effectiveTaxRate,
  formatCurrencyForPdf as money,
  formatDate,
  taxLabel,
} from "@/types/invoice";

const MUTED = "#6b7280";

const styles = StyleSheet.create({
  page: {
    paddingTop: 40,
    paddingHorizontal: 40,
    paddingBottom: 56,
    fontSize: 10,
    fontFamily: "Helvetica",
    color: "#111827",
  },
  header: { flexDirection: "row", justifyContent: "space-between", marginBottom: 28 },
  headerLeft: { maxWidth: "60%" },
  logo: { maxHeight: 48, maxWidth: 160, objectFit: "contain", marginBottom: 8 },
  businessName: { fontSize: 16, fontFamily: "Helvetica-Bold", marginBottom: 4 },
  docTitle: {
    fontSize: 22,
    fontFamily: "Helvetica-Bold",
    textTransform: "uppercase",
    letterSpacing: 1.5,
    textAlign: "right",
  },
  docNumber: { fontSize: 10, color: MUTED, marginTop: 4, textAlign: "right" },
  muted: { color: MUTED, fontSize: 9, lineHeight: 1.4 },
  sectionTitle: {
    fontSize: 8,
    fontFamily: "Helvetica-Bold",
    color: MUTED,
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: 6,
  },
  row: { flexDirection: "row", justifyContent: "space-between", marginBottom: 22 },
  metaRow: { flexDirection: "row", marginBottom: 4, justifyContent: "flex-end" },
  metaLabel: { color: MUTED, fontSize: 9, width: 90 },
  metaValue: { fontFamily: "Helvetica-Bold", fontSize: 10, minWidth: 80, textAlign: "right" },
  banner: {
    borderRadius: 4,
    paddingVertical: 6,
    paddingHorizontal: 10,
    marginBottom: 16,
    fontFamily: "Helvetica-Bold",
    fontSize: 10,
  },
  tableHeader: { flexDirection: "row", paddingBottom: 6, paddingHorizontal: 4 },
  tableHeaderText: {
    fontSize: 8,
    fontFamily: "Helvetica-Bold",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  tableRow: { flexDirection: "row", paddingVertical: 7, paddingHorizontal: 4 },
  colDesc: { flex: 1, paddingRight: 8 },
  colQty: { width: 44, textAlign: "right" },
  colRate: { width: 84, textAlign: "right" },
  colAmount: { width: 90, textAlign: "right" },
  totals: { marginTop: 18, alignItems: "flex-end" },
  totalsRow: { flexDirection: "row", justifyContent: "space-between", width: 230, marginBottom: 4 },
  totalFinal: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: 230,
    paddingTop: 8,
    marginTop: 4,
  },
  totalText: { fontSize: 13, fontFamily: "Helvetica-Bold" },
  notes: { marginTop: 26, paddingTop: 14, borderTopWidth: 1, borderTopColor: "#e5e7eb" },
  footer: {
    position: "absolute",
    bottom: 24,
    left: 40,
    right: 40,
    flexDirection: "row",
    justifyContent: "space-between",
    fontSize: 8,
    color: "#9ca3af",
  },
});

export default function DocumentPDF({ invoice, docType }: { invoice: InvoiceData; docType: DocType }) {
  const cfg = DOC_CONFIG[docType];
  const { subtotal, discountAmount, taxAmount, total } = calculateTotal(invoice);
  const rate = effectiveTaxRate(invoice);
  const curr = invoice.currency;
  const title = invoice.documentTitle.trim() || cfg.defaultTitle;

  return (
    <Document
      title={`${title} ${invoice.invoiceNumber}`.trim()}
      author={invoice.businessName || undefined}
      creator="InvoKit"
      producer="InvoKit"
    >
      <Page size="A4" style={styles.page}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            {invoice.businessLogo ? (
              // eslint-disable-next-line jsx-a11y/alt-text -- react-pdf Image has no alt prop
              <Image src={invoice.businessLogo} style={styles.logo} />
            ) : null}
            <Text style={styles.businessName}>{invoice.businessName || "Your Business Name"}</Text>
            {invoice.businessEmail ? <Text style={styles.muted}>{invoice.businessEmail}</Text> : null}
            {invoice.businessPhone ? <Text style={styles.muted}>{invoice.businessPhone}</Text> : null}
            {invoice.businessAddress ? <Text style={styles.muted}>{invoice.businessAddress}</Text> : null}
            {invoice.businessTaxId ? (
              <Text style={[styles.muted, { marginTop: 4 }]}>
                {invoice.taxIdLabel}: {invoice.businessTaxId}
              </Text>
            ) : null}
          </View>
          <View>
            <Text style={[styles.docTitle, { color: cfg.accent }]}>{title}</Text>
            <Text style={styles.docNumber}># {invoice.invoiceNumber}</Text>
          </View>
        </View>

        {/* Party + dates */}
        <View style={styles.row}>
          <View style={{ maxWidth: "50%" }}>
            <Text style={styles.sectionTitle}>{cfg.partyLabel}</Text>
            <Text style={{ fontFamily: "Helvetica-Bold", marginBottom: 2 }}>
              {invoice.clientName || "Client Name"}
            </Text>
            {invoice.clientEmail ? <Text style={styles.muted}>{invoice.clientEmail}</Text> : null}
            {invoice.clientAddress ? <Text style={styles.muted}>{invoice.clientAddress}</Text> : null}
          </View>
          <View>
            <Meta label={cfg.dateLabel} value={formatDate(invoice.invoiceDate, curr)} />
            {cfg.secondDateLabel ? (
              <Meta label={cfg.secondDateLabel} value={formatDate(invoice.dueDate, curr)} />
            ) : null}
            {cfg.termsLabel ? <Meta label={cfg.termsLabel} value={invoice.paymentTerms} /> : null}
            {docType === "receipt" ? <Meta label="Payment method" value={invoice.paymentMethod} /> : null}
          </View>
        </View>

        {docType === "receipt" ? (
          <Text style={[styles.banner, { backgroundColor: cfg.accentSoft, color: cfg.accent }]}>
            Payment received - thank you!
          </Text>
        ) : null}

        {/* Table */}
        <View style={[styles.tableHeader, { borderBottomWidth: 2, borderBottomColor: cfg.accent }]} fixed>
          <Text style={[styles.tableHeaderText, styles.colDesc]}>Description</Text>
          <Text style={[styles.tableHeaderText, styles.colQty]}>Qty</Text>
          <Text style={[styles.tableHeaderText, styles.colRate]}>Rate</Text>
          <Text style={[styles.tableHeaderText, styles.colAmount]}>Amount</Text>
        </View>
        {invoice.items.map((item, idx) => (
          <View
            key={item.id}
            wrap={false}
            style={[styles.tableRow, idx % 2 === 0 ? { backgroundColor: cfg.accentSoft } : {}]}
          >
            <Text style={styles.colDesc}>{item.description || "Item description"}</Text>
            <Text style={styles.colQty}>{String(item.quantity)}</Text>
            <Text style={styles.colRate}>{money(item.rate, curr)}</Text>
            <Text style={[styles.colAmount, { fontFamily: "Helvetica-Bold" }]}>
              {money(calculateLineTotal(item), curr)}
            </Text>
          </View>
        ))}

        {/* Totals */}
        <View style={styles.totals} wrap={false}>
          <View style={styles.totalsRow}>
            <Text style={styles.muted}>Subtotal</Text>
            <Text style={{ fontFamily: "Helvetica-Bold" }}>{money(subtotal, curr)}</Text>
          </View>
          {invoice.discount > 0 ? (
            <View style={styles.totalsRow}>
              <Text style={styles.muted}>Discount ({invoice.discount}%)</Text>
              <Text style={{ fontFamily: "Helvetica-Bold", color: "#16a34a" }}>
                -{money(discountAmount, curr)}
              </Text>
            </View>
          ) : null}
          {rate > 0 ? (
            <View style={styles.totalsRow}>
              <Text style={styles.muted}>
                {taxLabel(invoice)} ({rate}%{invoice.taxInclusive ? " incl." : ""})
              </Text>
              <Text style={{ fontFamily: "Helvetica-Bold" }}>{money(taxAmount, curr)}</Text>
            </View>
          ) : null}
          <View style={[styles.totalFinal, { borderTopWidth: 2, borderTopColor: cfg.accent }]}>
            <Text style={styles.totalText}>{cfg.totalLabel}</Text>
            <Text style={[styles.totalText, { color: cfg.accent }]}>{money(total, curr)}</Text>
          </View>
        </View>

        {invoice.notes ? (
          <View style={styles.notes} wrap={false}>
            <Text style={styles.sectionTitle}>Notes</Text>
            <Text style={styles.muted}>{invoice.notes}</Text>
          </View>
        ) : null}

        {/* Footer on every page */}
        <View style={styles.footer} fixed>
          <Text>{invoice.showCredit ? `Made with InvoKit - ${cfg.creditTagline}` : ""}</Text>
          <Text
            render={({ pageNumber, totalPages }) =>
              totalPages > 1 ? `Page ${pageNumber} of ${totalPages}` : ""
            }
          />
        </View>
      </Page>
    </Document>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.metaRow}>
      <Text style={styles.metaLabel}>{label}:</Text>
      <Text style={styles.metaValue}>{value}</Text>
    </View>
  );
}
