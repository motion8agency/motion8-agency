"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { RoiCalculator as RoiContent } from "@/content/tools/types";

type Defaults = RoiContent["defaults"];
type Key = keyof Defaults;

/** Working weeks per year used for the hours maths. */
export const WEEKS_PER_YEAR = 48;

const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});
const num = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });
const oneDp = new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 });

const FIELDS: {
  key: Exclude<Key, "automationShare">;
  label: string;
  hint: string;
  prefix?: string;
  step: number;
  max: number;
}[] = [
  { key: "people", label: "People doing the work", hint: "Headcount on the task", step: 1, max: 100000 },
  { key: "hoursPerWeekEach", label: "Hours per week, each", hint: "Time each person spends on it", step: 0.5, max: 80 },
  { key: "hourlyCost", label: "Loaded hourly cost", hint: "Salary plus overheads, per hour", prefix: "$", step: 1, max: 10000 },
  { key: "implementationCost", label: "One-off implementation cost", hint: "Build, setup and training", prefix: "$", step: 500, max: 100000000 },
  { key: "monthlyRunningCost", label: "Monthly running cost", hint: "Licences, API usage and upkeep", prefix: "$", step: 50, max: 10000000 },
];

const toNumber = (raw: string, max: number) => {
  const n = parseFloat(raw);
  if (!Number.isFinite(n) || n < 0) return 0;
  return Math.min(n, max);
};

export function computeRoi(v: Defaults) {
  const annualHoursSaved = v.people * v.hoursPerWeekEach * WEEKS_PER_YEAR * v.automationShare;
  const annualSavings = annualHoursSaved * v.hourlyCost;
  const annualRunning = v.monthlyRunningCost * 12;
  const firstYearNet = annualSavings - annualRunning - v.implementationCost;
  const monthlyGain = annualSavings / 12 - v.monthlyRunningCost;
  const paybackMonths = monthlyGain > 0 ? v.implementationCost / monthlyGain : null;
  return { annualHoursSaved, annualSavings, annualRunning, firstYearNet, monthlyGain, paybackMonths };
}

export function RoiCalculator({ defaults }: { defaults: Defaults }) {
  const id = useId();
  const initial = useMemo(
    () => ({
      people: String(defaults.people),
      hoursPerWeekEach: String(defaults.hoursPerWeekEach),
      hourlyCost: String(defaults.hourlyCost),
      implementationCost: String(defaults.implementationCost),
      monthlyRunningCost: String(defaults.monthlyRunningCost),
      automationShare: String(Math.round(defaults.automationShare * 100)),
    }),
    [defaults],
  );
  const [raw, setRaw] = useState<Record<Key, string>>(initial);

  const values: Defaults = {
    people: toNumber(raw.people, 100000),
    hoursPerWeekEach: toNumber(raw.hoursPerWeekEach, 80),
    hourlyCost: toNumber(raw.hourlyCost, 10000),
    implementationCost: toNumber(raw.implementationCost, 100000000),
    monthlyRunningCost: toNumber(raw.monthlyRunningCost, 10000000),
    automationShare: toNumber(raw.automationShare, 100) / 100,
  };
  const r = computeRoi(values);

  const payback =
    r.paybackMonths === null
      ? "No payback at these numbers"
      : r.paybackMonths === 0
        ? "Immediate"
        : `${oneDp.format(r.paybackMonths)} months`;

  const summary = `Annual hours saved ${num.format(r.annualHoursSaved)}. Annual savings ${usd.format(
    r.annualSavings,
  )}. First-year net ${usd.format(Math.round(r.firstYearNet) || 0)}. Payback: ${payback}.`;

  /* Announce politely once typing settles, not on every keystroke. */
  const [announced, setAnnounced] = useState("");
  const firstRun = useRef(true);
  useEffect(() => {
    if (firstRun.current) {
      firstRun.current = false;
      return;
    }
    const t = window.setTimeout(() => setAnnounced(summary), 700);
    return () => window.clearTimeout(t);
  }, [summary]);

  const set = (key: Key) => (value: string) => setRaw((s) => ({ ...s, [key]: value }));
  const isDefault = (Object.keys(initial) as Key[]).every((k) => raw[k] === initial[k]);
  const share = Math.round(values.automationShare * 100);

  const input =
    "h-12 w-full min-w-0 rounded-[10px] border-[1.5px] border-edge-card bg-white px-4 text-[16px] font-bold tabular-nums text-light-body transition-colors focus:border-terracotta focus:outline-none focus-visible:outline-none";

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_440px] lg:gap-8">
      <form
        onSubmit={(e) => e.preventDefault()}
        className="rounded-card border border-edge-card bg-white p-6 shadow-caseLight sm:p-8 md:p-10"
        aria-labelledby={`${id}-inputs`}
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 id={`${id}-inputs`} className="m-0 text-[22px] tracking-[-0.02em] md:text-[24px]">
            Your numbers
          </h2>
          <button
            type="button"
            onClick={() => setRaw(initial)}
            disabled={isDefault}
            className="inline-flex min-h-11 items-center rounded-pill border-[1.5px] border-edge-stone px-5 text-[13px] font-bold transition-colors hover:border-light-body disabled:cursor-default disabled:opacity-40"
          >
            Reset to defaults
          </button>
        </div>

        <div className="mt-7 grid gap-x-6 gap-y-6 sm:grid-cols-2">
          {FIELDS.slice(0, 3).map((f) => (
            <Field key={f.key} f={f} id={`${id}-${f.key}`} value={raw[f.key]} onChange={set(f.key)} input={input} />
          ))}

          <div className="sm:col-span-2">
            <div className="flex items-baseline justify-between gap-4">
              <label htmlFor={`${id}-share`} className="text-[14px] font-extrabold">
                Share of that work AI can take on
              </label>
              <span className="shrink-0 whitespace-nowrap text-[13px] text-light-muted">0–100%</span>
            </div>
            <div className="mt-3 grid grid-cols-[1fr_96px] items-center gap-4">
              <input
                id={`${id}-share-range`}
                type="range"
                min={0}
                max={100}
                step={1}
                value={share}
                onChange={(e) => set("automationShare")(e.target.value)}
                aria-label="Share of work AI can take on, slider"
                aria-valuetext={`${share}%`}
                className="h-11 w-full cursor-pointer accent-terracotta"
              />
              <div className="relative">
                <input
                  id={`${id}-share`}
                  type="number"
                  inputMode="decimal"
                  min={0}
                  max={100}
                  step={1}
                  value={raw.automationShare}
                  onChange={(e) => set("automationShare")(e.target.value)}
                  aria-describedby={`${id}-share-hint`}
                  className={`${input} pr-8`}
                />
                <span aria-hidden className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[14px] font-bold text-light-muted">
                  %
                </span>
              </div>
            </div>
            <p id={`${id}-share-hint`} className="m-0 mt-2 text-[13px] leading-[1.5] text-light-muted">
              Be conservative: 20–40% is typical for a first automation.
            </p>
          </div>

          {FIELDS.slice(3).map((f) => (
            <Field key={f.key} f={f} id={`${id}-${f.key}`} value={raw[f.key]} onChange={set(f.key)} input={input} />
          ))}
        </div>
      </form>

      <section
        aria-labelledby={`${id}-results`}
        className="relative overflow-hidden rounded-card bg-ink p-6 text-dark-body sm:p-8 md:p-10 lg:sticky lg:top-32 lg:self-start"
      >
        <h2 id={`${id}-results`} className="m-0 text-[22px] tracking-[-0.02em] text-white md:text-[24px]">
          Your estimate
        </h2>
        <dl className="m-0 mt-6">
          <Result label="Annual hours saved" value={num.format(r.annualHoursSaved)} />
          <Result label="Annual savings" value={usd.format(r.annualSavings)} note="Value of the hours saved" />
          <Result
            label="First-year net"
            value={usd.format(Math.round(r.firstYearNet) || 0)}
            note="Savings minus running and implementation costs"
            tone={Math.round(r.firstYearNet) < 0 ? "negative" : "positive"}
          />
          <Result
            label="Payback"
            value={payback}
            note={r.paybackMonths === null ? "Running costs meet or beat the monthly savings" : undefined}
            emphasis
          />
        </dl>
        <p className="m-0 mt-6 text-[12.5px] leading-[1.6] text-dark-faint">
          Estimates only, based on {WEEKS_PER_YEAR} working weeks a year. Real savings depend on adoption and data quality.
        </p>
        <p aria-live="polite" aria-atomic="true" className="sr-only">
          {announced}
        </p>
      </section>
    </div>
  );
}

function Field({
  f,
  id,
  value,
  onChange,
  input,
}: {
  f: (typeof FIELDS)[number];
  id: string;
  value: string;
  onChange: (v: string) => void;
  input: string;
}) {
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="block text-[14px] font-extrabold">
        {f.label}
      </label>
      <p id={`${id}-hint`} className="m-0 mt-1 text-[13px] leading-[1.5] text-light-muted">
        {f.hint}
      </p>
      <div className="relative mt-2.5">
        {f.prefix && (
          <span aria-hidden className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[16px] font-bold text-light-muted">
            {f.prefix}
          </span>
        )}
        <input
          id={id}
          type="number"
          inputMode="decimal"
          min={0}
          max={f.max}
          step={f.step}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-describedby={`${id}-hint`}
          className={`${input} ${f.prefix ? "pl-8" : ""}`}
        />
      </div>
    </div>
  );
}

function Result({
  label,
  value,
  note,
  tone,
  emphasis = false,
}: {
  label: string;
  value: string;
  note?: string;
  tone?: "positive" | "negative";
  emphasis?: boolean;
}) {
  return (
    <div className="border-t border-edge-rule py-4">
      <dt className="text-[11.5px] font-extrabold uppercase tracking-[.14em] text-terracotta-light">{label}</dt>
      <dd className="m-0 mt-1.5">
        <span
          className={`block break-words font-extrabold tabular-nums leading-[1.1] tracking-[-0.025em] ${
            emphasis ? "text-[clamp(26px,3.4vw,36px)]" : "text-[clamp(24px,3vw,32px)]"
          } ${tone === "negative" ? "text-[#f2a07a]" : "text-white"}`}
        >
          {value}
        </span>
        {note && <span className="mt-1 block text-[12.5px] leading-[1.5] text-dark-muted">{note}</span>}
      </dd>
    </div>
  );
}
