"use client";

import { useInvoice } from "@/context/InvoiceContext";
import DocumentView from "./DocumentView";

/** Live preview of the document being edited. */
export default function DocumentPreview() {
  const { docType, invoice } = useInvoice();
  return <DocumentView invoice={invoice} docType={docType} />;
}
