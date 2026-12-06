"use client";

import { useId, useState } from "react";

const GST_PRESETS = [
  { key: "au", label: "Australia", rate: 10, symbol: "$" },
  { key: "nz", label: "New Zealand", rate: 15, symbol: "$" },
  { key: "sg", label: "Singapore", rate: 9, symbol: "$" },
  { key: "in5", label: "India", rate: 5, symbol: "₹" },
  { key: "in18", label: "India", rate: 18, symbol: "₹" },
  { key: "in40", label: "India", rate: 40, symbol: "₹" },
] as const;

const fmt = (n: number) =>
  n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function GSTCalculatorClient() {
  const amountId = useId();
  const rateId = useId();
  const [amount, setAmount] = useState("100");
  const [gstRate, setGstRate] = useState(10);
  const [presetKey, setPresetKey] = useState<string | null>("au");
  const [mode, setMode] = useState<"add" | "remove">("add");

  const symbol = GST_PRESETS.find((p) => p.key === presetKey)?.symbol ?? "$";
  const numAmount = Math.max(0, parseFloat(amount) || 0);
  const rate = Math.min(100, Math.max(0, gstRate));
  const gstAmount = mode === "add" ? numAmount * (rate / 100) : numAmount - numAmount / (1 + rate / 100);
  const preTaxAmount = mode === "add" ? numAmount : numAmount - gstAmount;
  const totalAmount = mode === "add" ? numAmount + gstAmount : numAmount;

  return (
    <div className="bg-white border border-[var(--border)] rounded-2xl p-6 sm:p-8 shadow-sm mb-12">
      <div className="flex bg-[var(--muted)] rounded-xl p-1 mb-6" role="group" aria-label="Calculation mode">
        {(["add", "remove"] as const).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMode(m)}
            aria-pressed={mode === m}
            className={`flex-1 py-3 px-4 rounded-lg text-sm font-semibold transition-colors ${
              mode === m
                ? "bg-[var(--brand)] text-white shadow-sm"
                : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
            }`}
          >
            {m === "add" ? "Add GST" : "Remove GST"}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <div>
          <label
            htmlFor={amountId}
            className="block text-xs font-medium text-[var(--muted-foreground)] mb-1.5 uppercase tracking-wide"
          >
            {mode === "add" ? "Amount (excl. GST)" : "Amount (incl. GST)"}
          </label>
          <div className="relative">
            <span
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)] font-medium"
              aria-hidden="true"
            >
              {symbol}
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
            GST rate
          </label>
          <div className="relative">
            <input
              id={rateId}
              type="number"
              inputMode="decimal"
              value={gstRate}
              onChange={(e) => {
                setGstRate(parseFloat(e.target.value) || 0);
                setPresetKey(null);
              }}
              className="w-full px-4 py-3.5 border border-[var(--border)] rounded-xl text-lg font-semibold focus:outline-none focus:ring-2 focus:ring-[var(--brand)] focus:border-transparent pr-8"
              min="0"
              max="100"
              step="0.1"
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

      <div className="flex flex-wrap gap-2 mb-8" role="group" aria-label="GST rate presets">
        {GST_PRESETS.map((preset) => (
          <button
            key={preset.key}
            type="button"
            onClick={() => {
              setGstRate(preset.rate);
              setPresetKey(preset.key);
            }}
            aria-pressed={presetKey === preset.key}
            className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${
              presetKey === preset.key
                ? "bg-[var(--brand)] text-white border-[var(--brand)]"
                : "border-[var(--border)] text-[var(--muted-foreground)] hover:border-[var(--brand)] hover:text-[var(--brand)]"
            }`}
          >
            {preset.label} ({preset.rate}%)
          </button>
        ))}
      </div>

      <dl className="bg-[var(--muted)] rounded-xl p-6 space-y-4" aria-live="polite">
        <div className="flex justify-between items-center">
          <dt className="text-sm text-[var(--muted-foreground)]">Amount excl. GST</dt>
          <dd className="text-lg font-semibold text-[var(--foreground)] tabular-nums">
            {symbol}
            {fmt(preTaxAmount)}
          </dd>
        </div>
        <div className="flex justify-between items-center">
          <dt className="text-sm text-[var(--muted-foreground)]">GST ({rate}%)</dt>
          <dd className="text-lg font-semibold text-[var(--brand)] tabular-nums">
            {symbol}
            {fmt(gstAmount)}
          </dd>
        </div>
        <div className="border-t-2 border-[var(--brand)] pt-4 flex justify-between items-center">
          <dt className="text-base font-bold text-[var(--foreground)]">Total incl. GST</dt>
          <dd className="text-2xl font-bold text-[var(--brand)] tabular-nums">
            {symbol}
            {fmt(totalAmount)}
          </dd>
        </div>
      </dl>
    </div>
  );
}
