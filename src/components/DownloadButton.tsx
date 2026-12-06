"use client";

import { useState } from "react";
import { Download, Loader2 } from "lucide-react";
import { useInvoice } from "@/context/InvoiceContext";
import { DOC_CONFIG } from "@/lib/documents";

function safeFileName(name: string): string {
  return name.replace(/[^\w.-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80) || "document";
}

export default function DownloadButton() {
  const { docType, invoice } = useInvoice();
  const cfg = DOC_CONFIG[docType];
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleDownload = async () => {
    setLoading(true);
    setError(null);
    try {
      // Loaded on demand: the PDF engine is large and only needed at download time.
      const [{ pdf }, { default: DocumentPDF, registerPdfFonts }] = await Promise.all([
        import("@react-pdf/renderer"),
        import("./DocumentPDF"),
      ]);
      registerPdfFonts();
      let blob: Blob;
      try {
        blob = await pdf(<DocumentPDF invoice={invoice} docType={docType} font="Inter" />).toBlob();
      } catch (fontErr) {
        // Font files unreachable (offline, blocked) — fall back to the built-in PDF font.
        console.warn("Falling back to Helvetica:", fontErr);
        blob = await pdf(<DocumentPDF invoice={invoice} docType={docType} font="Helvetica" />).toBlob();
      }
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${safeFileName(`${cfg.filePrefix}-${invoice.invoiceNumber}`)}.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      // Revoking immediately can cancel the download in some browsers.
      window.setTimeout(() => URL.revokeObjectURL(url), 10_000);
    } catch (err) {
      console.error("PDF generation failed:", err);
      setError("Sorry — the PDF couldn't be created. Please try again, or use a different browser.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <button
        type="button"
        onClick={handleDownload}
        disabled={loading}
        style={{ backgroundColor: cfg.accent }}
        className="w-full flex items-center justify-center gap-2 text-white font-medium py-3 px-6 rounded-xl hover:brightness-95 disabled:opacity-60 transition text-sm"
      >
        {loading ? (
          <>
            <Loader2 size={18} className="animate-spin" aria-hidden="true" />
            Generating PDF…
          </>
        ) : (
          <>
            <Download size={18} aria-hidden="true" />
            {cfg.downloadLabel}
          </>
        )}
      </button>
      {error && (
        <p role="alert" className="mt-2 text-sm text-[var(--danger)]">
          {error}
        </p>
      )}
    </div>
  );
}
