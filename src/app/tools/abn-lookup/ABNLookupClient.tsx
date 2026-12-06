"use client";

import { useId, useState } from "react";
import { AlertCircle, CheckCircle, ExternalLink, Loader2, Search, XCircle } from "lucide-react";

/**
 * Free ABR web-services GUID (register at abr.business.gov.au → Tools → Web services).
 * Set NEXT_PUBLIC_ABR_GUID at build time to enable in-page registry results.
 * Without it the tool still validates the checksum and links to the official ABR record.
 */
const ABR_GUID = process.env.NEXT_PUBLIC_ABR_GUID ?? "";

interface AbrResponse {
  Abn?: string;
  AbnStatus?: string;
  AbnStatusEffectiveFrom?: string;
  Acn?: string;
  AddressPostcode?: string;
  AddressState?: string;
  BusinessName?: string[];
  EntityName?: string;
  EntityTypeName?: string;
  Gst?: string | null;
  Message?: string;
}

type Result =
  | { kind: "invalid" }
  | { kind: "valid"; digits: string }
  | { kind: "found"; digits: string; data: AbrResponse }
  | { kind: "not_found"; digits: string }
  | { kind: "error"; digits: string; message: string };

function formatABN(raw: string): string {
  const d = raw.replace(/\D/g, "").slice(0, 11);
  if (d.length <= 2) return d;
  if (d.length <= 5) return `${d.slice(0, 2)} ${d.slice(2)}`;
  if (d.length <= 8) return `${d.slice(0, 2)} ${d.slice(2, 5)} ${d.slice(5)}`;
  return `${d.slice(0, 2)} ${d.slice(2, 5)} ${d.slice(5, 8)} ${d.slice(8)}`;
}

/** ATO checksum: subtract 1 from the first digit, weight, sum, divisible by 89. */
function isValidABN(abn: string): boolean {
  const digits = abn.replace(/\D/g, "");
  if (digits.length !== 11) return false;
  const weights = [10, 1, 3, 5, 7, 9, 11, 13, 15, 17, 19];
  const arr = digits.split("").map(Number);
  arr[0] -= 1;
  return arr.reduce((acc, d, i) => acc + d * weights[i], 0) % 89 === 0;
}

const abrRecordUrl = (digits: string) => `https://abr.business.gov.au/ABN/View?abn=${digits}`;

/** The ABR JSON service is JSONP-only, which is what lets a static site call it directly. */
function abrLookup(digits: string): Promise<AbrResponse> {
  return new Promise((resolve, reject) => {
    const cbName = `__invokitAbr${Date.now()}${Math.floor(Math.random() * 1e6)}`;
    const w = window as unknown as Record<string, unknown>;
    const script = document.createElement("script");
    const cleanup = () => {
      window.clearTimeout(timer);
      delete w[cbName];
      script.remove();
    };
    const timer = window.setTimeout(() => {
      cleanup();
      reject(new Error("The ABR didn't respond in time."));
    }, 10_000);
    w[cbName] = (data: AbrResponse) => {
      cleanup();
      resolve(data);
    };
    script.onerror = () => {
      cleanup();
      reject(new Error("Couldn't reach the ABR."));
    };
    script.src =
      `https://abr.business.gov.au/json/AbnDetails.aspx?abn=${digits}` +
      `&callback=${cbName}&guid=${encodeURIComponent(ABR_GUID)}`;
    document.head.appendChild(script);
  });
}

export default function ABNLookupClient() {
  const inputId = useId();
  const hintId = useId();
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const digitsTyped = input.replace(/\D/g, "");

  const handleLookup = async () => {
    const digits = digitsTyped;
    if (!isValidABN(digits)) {
      setResult({ kind: "invalid" });
      return;
    }
    if (!ABR_GUID) {
      setResult({ kind: "valid", digits });
      return;
    }
    setLoading(true);
    setResult(null);
    try {
      const data = await abrLookup(digits);
      if (data.Message) setResult({ kind: "error", digits, message: data.Message });
      else if (!data.Abn) setResult({ kind: "not_found", digits });
      else setResult({ kind: "found", digits, data });
    } catch (e) {
      setResult({ kind: "error", digits, message: e instanceof Error ? e.message : "Lookup failed." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <form
        className="bg-white border border-[var(--border)] rounded-2xl p-6 sm:p-8 shadow-sm mb-8"
        onSubmit={(e) => {
          e.preventDefault();
          void handleLookup();
        }}
      >
        <label
          htmlFor={inputId}
          className="block text-xs font-medium text-[var(--muted-foreground)] mb-2 uppercase tracking-wide"
        >
          Enter ABN
        </label>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            id={inputId}
            type="text"
            inputMode="numeric"
            autoComplete="off"
            value={input}
            onChange={(e) => setInput(formatABN(e.target.value))}
            placeholder="51 824 753 556"
            maxLength={14}
            aria-describedby={hintId}
            className="flex-1 min-w-0 px-4 py-3.5 border border-[var(--border)] rounded-xl text-lg font-mono focus:outline-none focus:ring-2 focus:ring-[var(--brand)] focus:border-transparent"
          />
          <button
            type="submit"
            disabled={loading || digitsTyped.length !== 11}
            className="flex items-center justify-center gap-2 bg-[var(--brand)] text-white font-semibold px-6 py-3.5 rounded-xl hover:bg-[var(--brand-dark)] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? <Loader2 size={18} className="animate-spin" aria-hidden="true" /> : <Search size={18} aria-hidden="true" />}
            {loading ? "Checking…" : ABR_GUID ? "Look up" : "Check ABN"}
          </button>
        </div>
        <p id={hintId} className="text-xs text-[var(--muted-foreground)] mt-2">
          Enter the 11-digit ABN, e.g. XX XXX XXX XXX.
        </p>
      </form>

      <div aria-live="polite">
        {result?.kind === "invalid" && (
          <Notice tone="red" icon={<XCircle size={20} />} title="Not a valid ABN">
            This number fails the official ABN checksum, so it can&apos;t be a real ABN. Check for a typo.
          </Notice>
        )}

        {result?.kind === "valid" && (
          <Notice tone="green" icon={<CheckCircle size={20} />} title="Valid ABN format">
            <span className="block">
              {formatABN(result.digits)} passes the official checksum. A valid format doesn&apos;t prove the ABN is
              registered or active — confirm the business name, status and GST registration on the Australian
              Business Register:
            </span>
            <RecordLink digits={result.digits} />
          </Notice>
        )}

        {result?.kind === "not_found" && (
          <Notice tone="amber" icon={<AlertCircle size={20} />} title="No ABR record found">
            <span className="block">
              The checksum is valid, but the Australian Business Register returned no record for this ABN.
            </span>
            <RecordLink digits={result.digits} />
          </Notice>
        )}

        {result?.kind === "error" && (
          <Notice tone="amber" icon={<AlertCircle size={20} />} title="Couldn't complete the live lookup">
            <span className="block">
              The checksum is valid. {result.message} You can still check the record directly:
            </span>
            <RecordLink digits={result.digits} />
          </Notice>
        )}

        {result?.kind === "found" && <AbrCard digits={result.digits} data={result.data} />}
      </div>
    </>
  );
}

function AbrCard({ digits, data }: { digits: string; data: AbrResponse }) {
  const active = data.AbnStatus === "Active";
  const gst = !!data.Gst;
  const tradingNames = (data.BusinessName ?? []).filter(Boolean);
  return (
    <div className="bg-white border border-[var(--border)] rounded-xl overflow-hidden mb-8">
      <div
        className={`px-6 py-4 flex flex-wrap gap-3 items-center justify-between border-b ${
          active ? "bg-green-50 border-green-200" : "bg-red-50 border-red-200"
        }`}
      >
        <div className="flex items-center gap-2">
          {active ? (
            <CheckCircle size={20} className="text-green-600" aria-hidden="true" />
          ) : (
            <XCircle size={20} className="text-red-500" aria-hidden="true" />
          )}
          <span className={`font-bold text-lg ${active ? "text-green-700" : "text-red-600"}`}>
            ABN {data.AbnStatus || "status unknown"}
          </span>
        </div>
        <span
          className={`text-sm font-semibold px-3 py-1 rounded-full ${
            gst ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-600"
          }`}
        >
          {gst ? `Registered for GST from ${data.Gst}` : "Not registered for GST"}
        </span>
      </div>
      <dl className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Row label="ABN" value={formatABN(data.Abn || digits)} />
        <Row label="Entity name" value={data.EntityName || "—"} />
        <Row label="Entity type" value={data.EntityTypeName || "—"} />
        {data.AbnStatusEffectiveFrom && <Row label="Status since" value={data.AbnStatusEffectiveFrom} />}
        {data.Acn && <Row label="ACN" value={data.Acn} />}
        {(data.AddressState || data.AddressPostcode) && (
          <Row label="Location" value={`${data.AddressState ?? ""} ${data.AddressPostcode ?? ""}`.trim()} />
        )}
        {tradingNames.length > 0 && <Row label="Business names" value={tradingNames.join(", ")} />}
      </dl>
      <div className="px-6 pb-5 text-xs text-[var(--muted-foreground)]">
        Source: Australian Business Register. <RecordLink digits={digits} inline />
      </div>
    </div>
  );
}

function RecordLink({ digits, inline = false }: { digits: string; inline?: boolean }) {
  return (
    <a
      href={abrRecordUrl(digits)}
      target="_blank"
      rel="noopener noreferrer"
      className={`${inline ? "" : "mt-3"} inline-flex items-center gap-1 font-semibold underline underline-offset-2`}
    >
      View the official ABR record
      <ExternalLink size={14} aria-hidden="true" />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

const TONES = {
  red: "bg-red-50 border-red-200 text-red-700",
  amber: "bg-amber-50 border-amber-200 text-amber-800",
  green: "bg-green-50 border-green-200 text-green-800",
} as const;

function Notice({
  tone,
  icon,
  title,
  children,
}: {
  tone: keyof typeof TONES;
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`border rounded-xl p-5 flex items-start gap-3 mb-8 ${TONES[tone]}`}>
      <span className="flex-shrink-0 mt-0.5" aria-hidden="true">
        {icon}
      </span>
      <div>
        <p className="font-semibold">{title}</p>
        <div className="text-sm mt-0.5">{children}</div>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs font-medium text-[var(--muted-foreground)] uppercase tracking-wide mb-1">{label}</dt>
      <dd className="font-semibold text-[var(--foreground)] break-words">{value}</dd>
    </div>
  );
}
