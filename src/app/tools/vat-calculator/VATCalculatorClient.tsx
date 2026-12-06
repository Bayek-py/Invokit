"use client";

import { useId, useState } from "react";

const VAT_PRESETS = [
  { region: "UK", label: "UK standard", rate: 20 },
  { region: "UK", label: "UK reduced", rate: 5 },
  { region: "EU", label: "Germany", rate: 19 },
  { region: "EU", label: "France", rate: 20 },
  { region: "EU", label: "Netherlands", rate: 21 },
  { region: "EU", label: "Spain", rate: 21 },
  { region: "EU", label: "Italy", rate: 22 },
  { region: "EU", label: "Ireland", rate: 23 },
  { region: "US", label: "California", rate: 7.25 },
  { region: "US", label: "New York", rate: 4 },
  { region: "US", label: "Texas", rate: 6.25 },
  { region: "US", label: "Florida", rate: 6 },
] as const;

const REGIONS = ["UK", "EU", "US"] as const;
type Region = (typeof REGIONS)[number];
const SYMBOL: Record<Region, string> = { UK: "£", EU: "€", US: "$" };

const fmt = (n: number) =>
  n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function VATCalculatorClient() {
  const amountId = useId();
  const rateId = useId();
  const [amount, setAmount] = useState("100");
  const [rate, setRate] = useState(20);
  const [preset, setPreset] = useState<string | null>("UK standard");
  const [mode, setMode] = useState<"add" | "remove">("add");
  const [activeRegion, setActiveRegion] = useState<Region>("UK");

  const numAmount = Math.max(0, parseFloat(amount) || 0);
  const r = Math.min(100, Math.max(0, rate));
  const taxAmount = mode === "add" ? numAmount * (r / 100) : numAmount - numAmount / (1 + r / 100);
  const preTax = mode === "add" ? numAmount : numAmount - taxAmount;
  const total = mode === "add" ? numAmount + taxAmount : numAmount;
  const taxLabel = activeRegion === "US" ? "Sales Tax" : "VAT";
  const sym = SYMBOL[activeRegion];

  return (
    <div className="bg-white border border-[var(--border)] rounded-2xl p-6 sm:p-8 shadow-sm mb-12">
      <div className="flex bg-[var(--muted)] rounded-xl p-1 mb-6" role="group" aria-label="Region">
        {REGIONS.map((reg) => (
          <button
            key={reg}
            type="button"
            aria-pressed={activeRegion === reg}
            onClick={() => {
              setActiveRegion(reg);
              const first = VAT_PRESETS.find((p) => p.region === reg);
              if (first) {
                setRate(first.rate);
                setPreset(first.label);
              }
            }}
            className={`flex-1 py-2.5 px-3 rounded-lg text-sm font-semibold transition-colors ${
              activeRegion === reg
                ? "bg-[var(--brand)] text-white shadow-sm"
                : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
            }`}
          >
            {reg}
          </button>
        ))}
      </div>

      <div className="flex bg-[var(--muted)] rounded-xl p-1 mb-6" role="group" aria-label="Calculation mode">
        {(["add", "remove"] as const).map((m) => (
          <button
            key={m}
            type="button"
            aria-pressed={mode === m}
            onClick={() => setMode(m)}
            className={`flex-1 py-3 px-4 rounded-lg text-sm font-semibold transition-colors ${
              mode === m ? "bg-white shadow-sm text-[var(--foreground)]" : "text-[var(--muted-foreground)]"
            }`}
          >
            {m === "add" ? "Add" : "Remove"} {taxLabel}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <div>
          <label
            htmlFor={amountId}
            className="block text-xs font-medium text-[var(--muted-foreground)] mb-1.5 uppercase tracking-wide"
          >
            {mode === "add" ? `Amount (excl. ${taxLabel})` : `Amount (incl. ${taxLabel})`}
          </label>
          <div className="relative">
            <span
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)] font-medium"
              aria-hidden="true"
            >
              {sym}
            </span>
            <input
              id={amountId}
              type="number"
              inputMode="decimal"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full pl-8 pr-4 py-3.5 border border-[var(--border)] rounded-xl text-lg font-semibold focus:outline-none focus:ring-2 focus:ring-[var(--brand)] focus:border-transparent"
              placeholder="0.00"
              min="0"
              step="0.01"
            />
          </div>
        </div>
        <div>
          <label
            htmlFor={rateId}
            className="block text-xs font-medium text-[var(--muted-foreground)] mb-1.5 uppercase tracking-wide"
          >
            {taxLabel} rate
          </label>
          <div className="relative">
            <input
              id={rateId}
              type="number"
              inputMode="decimal"
              value={rate}
              onChange={(e) => {
                setRate(parseFloat(e.target.value) || 0);
                setPreset(null);
              }}
              className="w-full px-4 pr-8 py-3.5 border border-[var(--border)] rounded-xl text-lg font-semibold focus:outline-none focus:ring-2 focus:ring-[var(--brand)] focus:border-transparent"
              min="0"
              max="100"
              step="0.01"
            />
            <span
              className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)] font-medium"
              aria-hidden="true"
            >
              %
            </span>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-8" role="group" aria-label={`${taxLabel} rate presets`}>
        {VAT_PRESETS.filter((p) => p.region === activeRegion).map((p) => (
          <button
            key={p.label}
            type="button"
            aria-pressed={preset === p.label}
            onClick={() => {
              setRate(p.rate);
              setPreset(p.label);
            }}
            className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${
              preset === p.label
                ? "bg-[var(--brand)] text-white border-[var(--brand)]"
                : "border-[var(--border)] text-[var(--muted-foreground)] hover:border-[var(--brand)] hover:text-[var(--brand)]"
            }`}
          >
            {p.label} ({p.rate}%)
          </button>
        ))}
      </div>

      <dl className="bg-[var(--muted)] rounded-xl p-6 space-y-4" aria-live="polite">
        <div className="flex justify-between items-center">
          <dt className="text-sm text-[var(--muted-foreground)]">Amount excl. {taxLabel}</dt>
          <dd className="text-lg font-semibold tabular-nums">
            {sym}
            {fmt(preTax)}
          </dd>
        </div>
        <div className="flex justify-between items-center">
          <dt className="text-sm text-[var(--muted-foreground)]">
            {taxLabel} ({r}%)
          </dt>
          <dd className="text-lg font-semibold text-[var(--brand)] tabular-nums">
            {sym}
            {fmt(taxAmount)}
          </dd>
        </div>
        <div className="border-t-2 border-[var(--brand)] pt-4 flex justify-between items-center">
          <dt className="font-bold text-[var(--foreground)]">Total incl. {taxLabel}</dt>
          <dd className="text-2xl font-bold text-[var(--brand)] tabular-nums">
            {sym}
            {fmt(total)}
          </dd>
        </div>
      </dl>
      {activeRegion === "US" && (
        <p className="mt-4 text-xs text-[var(--muted-foreground)]">
          US presets are statewide base rates. Most states add county or city sales tax — enter your combined local
          rate for an exact figure.
        </p>
      )}
    </div>
  );
}
