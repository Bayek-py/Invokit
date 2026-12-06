"use client";

import { useSearchParams } from "next/navigation";
import {
  Suspense,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  type InvoiceData,
  type LineItem,
  addDays,
  blankItem,
  clamp,
  termsToDays,
  TAX_PRESETS,
} from "@/types/invoice";
import {
  type DocType,
  applyRegionPreset,
  clearDraft,
  createDefaultInvoice,
  loadDraft,
  saveDraft,
} from "@/lib/documents";
import { applyTemplatePreset } from "@/lib/templates";

interface InvoiceContextType {
  docType: DocType;
  invoice: InvoiceData;
  updateField: <K extends keyof InvoiceData>(key: K, value: InvoiceData[K]) => void;
  updateItem: (id: string, field: Exclude<keyof LineItem, "id">, value: string | number) => void;
  addItem: () => void;
  removeItem: (id: string) => void;
  resetInvoice: () => void;
}

const InvoiceContext = createContext<InvoiceContextType | null>(null);

const noopSubscribe = () => () => {};

/** false during SSR/hydration, true afterwards — without a setState-in-effect round trip. */
function useHydrated(): boolean {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false
  );
}

/**
 * Editor state for one document type. Children only mount in the browser, because the
 * initial state depends on today's local date, the saved draft and the ?region= preset —
 * none of which exist at build time. `fallback` is rendered in the static HTML instead.
 */
export function InvoiceProvider({
  docType,
  children,
  fallback = null,
}: {
  docType: DocType;
  children: ReactNode;
  fallback?: ReactNode;
}) {
  const hydrated = useHydrated();
  if (!hydrated) return <>{fallback}</>;
  return (
    <Suspense fallback={fallback}>
      <InvoiceStateProvider docType={docType}>{children}</InvoiceStateProvider>
    </Suspense>
  );
}

function initialState(docType: DocType, region: string | null, template: string | null): InvoiceData {
  let data = loadDraft(docType) ?? createDefaultInvoice(docType);
  if (region) data = applyRegionPreset(data, region.toLowerCase(), docType);
  if (template) {
    data = applyTemplatePreset(data, template.toLowerCase());
    const days = termsToDays(data.paymentTerms);
    if (docType === "invoice" && days !== null && data.invoiceDate) data.dueDate = addDays(data.invoiceDate, days);
  }
  return data;
}

function InvoiceStateProvider({ docType, children }: { docType: DocType; children: ReactNode }) {
  // Read from the router, not window.location: during client-side navigation the
  // address bar only updates after this first render.
  const params = useSearchParams();
  const region = params.get("region");
  const template = params.get("template");
  const [invoice, setInvoice] = useState<InvoiceData>(() => initialState(docType, region, template));

  // ?region= / ?template= presets apply once; drop them so a refresh doesn't undo the user's edits.
  useEffect(() => {
    const url = new URL(window.location.href);
    if (url.searchParams.has("region") || url.searchParams.has("template")) {
      url.searchParams.delete("region");
      url.searchParams.delete("template");
      window.history.replaceState(window.history.state, "", url.pathname + url.search + url.hash);
    }
  }, []);

  // Autosave the draft on this device only.
  useEffect(() => {
    const t = window.setTimeout(() => saveDraft(docType, invoice), 300);
    return () => window.clearTimeout(t);
  }, [docType, invoice]);

  const updateField = useCallback(
    <K extends keyof InvoiceData>(key: K, value: InvoiceData[K]) => {
      setInvoice((prev) => {
        const next: InvoiceData = { ...prev, [key]: value };

        if (key === "taxType") {
          const preset = TAX_PRESETS[value as InvoiceData["taxType"]];
          if (preset && preset.rate !== null) next.taxRate = preset.rate;
        }
        if (key === "taxRate") next.taxRate = clamp(value as number, 0, 100);
        if (key === "discount") next.discount = clamp(value as number, 0, 100);

        // Keep the due date consistent with the payment terms.
        if ((key === "paymentTerms" || key === "invoiceDate") && docType === "invoice") {
          const days = termsToDays(next.paymentTerms);
          if (days !== null && next.invoiceDate) next.dueDate = addDays(next.invoiceDate, days);
        }
        if (key === "invoiceDate" && docType === "receipt") next.dueDate = next.invoiceDate;

        return next;
      });
    },
    [docType]
  );

  const updateItem = useCallback(
    (id: string, field: Exclude<keyof LineItem, "id">, value: string | number) => {
      setInvoice((prev) => ({
        ...prev,
        items: prev.items.map((item) => (item.id === id ? { ...item, [field]: value } : item)),
      }));
    },
    []
  );

  const addItem = useCallback(() => {
    setInvoice((prev) => ({ ...prev, items: [...prev.items, blankItem()] }));
  }, []);

  const removeItem = useCallback((id: string) => {
    setInvoice((prev) =>
      prev.items.length <= 1 ? prev : { ...prev, items: prev.items.filter((i) => i.id !== id) }
    );
  }, []);

  const resetInvoice = useCallback(() => {
    clearDraft(docType);
    setInvoice(createDefaultInvoice(docType));
  }, [docType]);

  const value = useMemo(
    () => ({ docType, invoice, updateField, updateItem, addItem, removeItem, resetInvoice }),
    [docType, invoice, updateField, updateItem, addItem, removeItem, resetInvoice]
  );

  return <InvoiceContext.Provider value={value}>{children}</InvoiceContext.Provider>;
}

export function useInvoice() {
  const ctx = useContext(InvoiceContext);
  if (!ctx) throw new Error("useInvoice must be used within InvoiceProvider");
  return ctx;
}
