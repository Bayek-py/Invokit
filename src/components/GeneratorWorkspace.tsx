"use client";

import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { InvoiceProvider, useInvoice } from "@/context/InvoiceContext";
import { estimateToInvoice, loadDraft, saveDraft, type DocType } from "@/lib/documents";
import InvoiceEditor from "./InvoiceEditor";
import DocumentPreview from "./DocumentPreview";
import DownloadButton from "./DownloadButton";

/** Editor + live preview + download for one document type. */
export default function GeneratorWorkspace({ docType }: { docType: DocType }) {
  return (
    <InvoiceProvider docType={docType} fallback={<WorkspaceSkeleton />}>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="min-w-0">
          <InvoiceEditor />
        </div>
        <div className="min-w-0 lg:sticky lg:top-24 lg:self-start space-y-4">
          <DownloadButton />
          {docType === "estimate" && <ConvertToInvoiceButton />}
          <DocumentPreview />
        </div>
      </div>
    </InvoiceProvider>
  );
}

function ConvertToInvoiceButton() {
  const { invoice } = useInvoice();
  const router = useRouter();
  const convert = () => {
    const existing = loadDraft("invoice");
    const hasWork =
      !!existing &&
      (!!existing.clientName || existing.items.some((i) => i.description.trim() !== ""));
    if (hasWork && !window.confirm("This replaces the invoice draft you already have. Continue?")) {
      return;
    }
    saveDraft("invoice", estimateToInvoice(invoice));
    router.push("/invoice-generator/");
  };
  return (
    <button
      type="button"
      onClick={convert}
      className="w-full flex items-center justify-center gap-2 border-2 border-[var(--border)] text-[var(--foreground)] font-medium py-2.5 px-6 rounded-xl hover:border-[var(--brand)] hover:text-[var(--brand)] transition-colors text-sm"
    >
      Convert to invoice
      <ArrowRight size={16} aria-hidden="true" />
    </button>
  );
}

/** Static placeholder in the prerendered HTML until the editor mounts in the browser. */
function WorkspaceSkeleton() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8" aria-busy="true" aria-label="Loading editor">
      <div className="space-y-6">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-48 rounded-xl border border-[var(--border)] bg-[var(--muted)] animate-pulse" />
        ))}
      </div>
      <div className="space-y-4">
        <div className="h-11 rounded-xl bg-[var(--muted)] animate-pulse" />
        <div className="h-[600px] rounded-xl border border-[var(--border)] bg-[var(--muted)] animate-pulse" />
      </div>
    </div>
  );
}
