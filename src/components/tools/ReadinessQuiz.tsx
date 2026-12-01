"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { MagneticButton } from "@/components/MagneticButton";
import type { QuizBand, QuizQuestion } from "@/content/tools/types";

const STORAGE_KEY = "m8-ai-readiness-v1";

type Saved = { answers: Record<string, number>; step: number; done: boolean };

function load(): Saved | null {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Saved;
    if (!parsed || typeof parsed !== "object" || typeof parsed.answers !== "object") return null;
    return parsed;
  } catch {
    return null;
  }
}

function save(state: Saved | null) {
  try {
    if (state) window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    else window.sessionStorage.removeItem(STORAGE_KEY);
  } catch {
    /* Private mode or blocked storage: progress just won't survive a refresh. */
  }
}

type Gtag = (command: "event", name: string, params?: Record<string, unknown>) => void;
function trackQuizComplete(score: number, band: string) {
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  if (typeof gtag === "function") gtag("event", "quiz_complete", { score, band });
}

/** Band whose inclusive range holds the score; falls back to the nearest band below. */
function bandFor(bands: QuizBand[], score: number): QuizBand {
  const sorted = [...bands].sort((a, b) => a.min - b.min);
  return (
    sorted.find((b) => score >= b.min && score <= b.max) ??
    [...sorted].reverse().find((b) => score >= b.min) ??
    sorted[0]
  );
}

export function ReadinessQuiz({
  questions,
  bands,
  serviceNames = {},
}: {
  questions: QuizQuestion[];
  bands: QuizBand[];
  /** slug → display name for each band's recommended service. */
  serviceNames?: Record<string, string>;
}) {
  const total = questions.length;
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  /* Only move focus after the visitor acts, never on first load. */
  const moved = useRef(false);
  const questionRef = useRef<HTMLLegendElement>(null);
  const resultRef = useRef<HTMLHeadingElement>(null);
  const tracked = useRef(false);

  useEffect(() => {
    const saved = load();
    if (saved) {
      const valid: Record<string, number> = {};
      for (const q of questions) {
        const v = saved.answers[q.id];
        if (typeof v === "number" && v >= 0 && v < q.options.length) valid[q.id] = v;
      }
      setAnswers(valid);
      const allAnswered = questions.every((q) => q.id in valid);
      setDone(Boolean(saved.done) && allAnswered);
      setStep(Math.min(Math.max(0, saved.step | 0), total - 1));
      /* A restored result was already counted in the session that finished it. */
      if (saved.done && allAnswered) tracked.current = true;
    }
    setHydrated(true);
  }, [questions, total]);

  useEffect(() => {
    if (hydrated) save({ answers, step, done });
  }, [answers, step, done, hydrated]);

  useEffect(() => {
    if (!moved.current) return;
    (done ? resultRef.current : questionRef.current)?.focus({ preventScroll: true });
    const target = document.getElementById("quiz");
    if (target && target.getBoundingClientRect().top < 0) {
      target.scrollIntoView({
        block: "start",
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      });
    }
  }, [step, done]);

  const result = useMemo(() => {
    const max = (q: QuizQuestion) => Math.max(...q.options.map((o) => o.points));
    let got = 0;
    let possible = 0;
    const dims = new Map<string, { got: number; possible: number }>();
    for (const q of questions) {
      const idx = answers[q.id];
      const pts = typeof idx === "number" ? (q.options[idx]?.points ?? 0) : 0;
      const m = max(q);
      got += pts;
      possible += m;
      const d = dims.get(q.dimension) ?? { got: 0, possible: 0 };
      d.got += pts;
      d.possible += m;
      dims.set(q.dimension, d);
    }
    const score = possible ? Math.round((got / possible) * 100) : 0;
    return {
      score,
      band: bandFor(bands, score),
      dimensions: [...dims.entries()].map(([name, d]) => ({
        name,
        pct: d.possible ? Math.round((d.got / d.possible) * 100) : 0,
      })),
    };
  }, [answers, bands, questions]);

  useEffect(() => {
    if (done && !tracked.current) {
      tracked.current = true;
      trackQuizComplete(result.score, result.band.label);
    }
  }, [done, result]);

  const question = questions[step];
  const selected = question ? answers[question.id] : undefined;
  const isLast = step === total - 1;

  const next = (event?: FormEvent) => {
    event?.preventDefault();
    if (selected === undefined) return;
    moved.current = true;
    if (isLast) setDone(true);
    else setStep((s) => Math.min(s + 1, total - 1));
  };

  const back = () => {
    moved.current = true;
    setStep((s) => Math.max(0, s - 1));
  };

  const restart = () => {
    moved.current = true;
    tracked.current = false;
    setAnswers({});
    setStep(0);
    setDone(false);
  };

  const review = () => {
    moved.current = true;
    setDone(false);
    setStep(total - 1);
  };

  if (!question) return null;

  const service = result.band.recommendedService;
  const serviceName = serviceNames[service] ?? "AI Readiness Audit";

  return (
    <div className="rounded-card border border-edge-card bg-white p-6 shadow-caseLight sm:p-8 md:p-12">
      {done ? (
        <div>
          <p className={`m-0 text-[11.5px] font-extrabold uppercase tracking-[.16em] text-terracotta-dark`}>
            Your result
          </p>
          <h2
            ref={resultRef}
            tabIndex={-1}
            className="mt-3 text-[clamp(26px,4vw,38px)] leading-[1.15] tracking-[-0.025em] outline-none focus-visible:outline-none"
          >
            Your AI readiness score: {result.score}%
          </h2>

          <div className="mt-8 grid gap-8 lg:grid-cols-[260px_1fr] lg:gap-14">
            <div>
              <div
                aria-hidden
                className="text-[clamp(72px,12vw,128px)] font-extrabold leading-[.9] tracking-[-0.05em] text-terracotta"
              >
                {result.score}
                <span className="text-[0.45em] tracking-[-0.02em]">%</span>
              </div>
              <p className="m-0 mt-4 inline-block rounded-pill bg-ink px-4 py-2 text-[13px] font-extrabold uppercase tracking-[.1em] text-white">
                {result.band.label}
              </p>
            </div>
            <div className="min-w-0">
              <p className="m-0 text-[17px] font-bold leading-[1.6] md:text-[19px]">
                {result.band.summary}
              </p>
              {result.band.nextSteps.length > 0 && (
                <>
                  <h3 className="mt-8 text-[18px] tracking-[-0.015em]">Your next steps</h3>
                  <ol className="m-0 mt-4 list-none p-0">
                    {result.band.nextSteps.map((item, i) => (
                      <li
                        key={item}
                        className="grid grid-cols-[40px_1fr] gap-3 border-t border-edge-card py-4 text-[15.5px] leading-[1.65] text-light-muted"
                      >
                        <span className="text-[12px] font-extrabold tracking-[.14em] text-terracotta-dark">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ol>
                </>
              )}
            </div>
          </div>

          <h3 className="mt-12 text-[18px] tracking-[-0.015em]">Score by area</h3>
          <ul className="m-0 mt-5 grid list-none gap-x-12 gap-y-5 p-0 md:grid-cols-2">
            {result.dimensions.map((d) => (
              <li key={d.name}>
                <div className="flex items-baseline justify-between gap-4 text-[14.5px] font-bold">
                  <span>{d.name}</span>
                  <span className="tabular-nums text-light-muted">{d.pct}%</span>
                </div>
                <div aria-hidden className="mt-2 h-2.5 overflow-hidden rounded-pill bg-edge-track">
                  <div
                    className="h-full rounded-pill bg-terracotta transition-[width] duration-700 ease-brand"
                    style={{ width: `${d.pct}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-12 flex flex-col items-start gap-6 border-t border-edge-card pt-8 sm:flex-row sm:flex-wrap sm:items-center">
            <MagneticButton
              href={`/contact?service=${encodeURIComponent(service)}`}
              variant="primary"
            >
              {service === "ai-readiness-audit" ? "Book the AI Readiness Audit" : `Talk to us about ${serviceName}`}
            </MagneticButton>
            <Link
              href={`/ai-automation/${service}`}
              className="group inline-flex min-h-11 items-center py-2 text-[14px] font-bold underline decoration-edge-stone decoration-1 underline-offset-[6px] transition-colors hover:text-terracotta-dark"
            >
              {service === "ai-readiness-audit" ? "See the audit" : `See ${serviceName}`}{" "}
              <span aria-hidden className="ml-1 inline-block transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
            <div className="flex flex-wrap gap-x-6 sm:ml-auto">
              <button
                type="button"
                onClick={review}
                className="min-h-11 text-[13.5px] font-bold text-light-muted underline decoration-edge-stone underline-offset-4 hover:text-terracotta-dark"
              >
                Review answers
              </button>
              <button
                type="button"
                onClick={restart}
                className="min-h-11 text-[13.5px] font-bold text-light-muted underline decoration-edge-stone underline-offset-4 hover:text-terracotta-dark"
              >
                Start over
              </button>
            </div>
          </div>
        </div>
      ) : (
        <form onSubmit={next} noValidate>
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
            <p className="m-0 text-[12px] font-extrabold uppercase tracking-[.16em] text-terracotta-dark">
              Question {step + 1} of {total}
            </p>
            <p className="m-0 text-[12.5px] font-bold text-light-muted">{question.dimension}</p>
          </div>
          <div
            role="progressbar"
            aria-label="Quiz progress"
            aria-valuemin={0}
            aria-valuemax={total}
            aria-valuenow={step + 1}
            aria-valuetext={`Question ${step + 1} of ${total}`}
            className="mt-3 h-1.5 overflow-hidden rounded-pill bg-edge-track"
          >
            <div
              className="h-full rounded-pill bg-terracotta transition-[width] duration-500 ease-brand"
              style={{ width: `${((step + 1) / total) * 100}%` }}
            />
          </div>

          <fieldset key={question.id} className="m-0 mt-8 min-w-0 border-0 p-0">
            <legend
              ref={questionRef}
              tabIndex={-1}
              className="float-left w-full p-0 text-[clamp(21px,2.8vw,30px)] font-extrabold leading-[1.25] tracking-[-0.02em] outline-none focus-visible:outline-none"
            >
              {question.question}
            </legend>
            {question.help && (
              <p id={`help-${question.id}`} className="clear-left m-0 pt-3 text-[15px] leading-[1.7] text-light-muted">
                {question.help}
              </p>
            )}
            <div className="clear-left grid gap-3 pt-7 md:grid-cols-2">
              {question.options.map((option, i) => {
                const checked = selected === i;
                return (
                  <label
                    key={option.label}
                    className={`flex min-h-[64px] cursor-pointer items-center gap-4 rounded-card border-[1.5px] px-5 py-4 text-[15.5px] font-bold leading-[1.45] transition-colors duration-200 focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-terracotta-light ${
                      checked
                        ? "border-terracotta bg-[rgba(195,72,17,.07)]"
                        : "border-edge-card bg-cream/50 hover:border-edge-stone"
                    }`}
                  >
                    <input
                      type="radio"
                      name={question.id}
                      value={i}
                      checked={checked}
                      onChange={() => setAnswers((a) => ({ ...a, [question.id]: i }))}
                      aria-describedby={question.help ? `help-${question.id}` : undefined}
                      className="peer sr-only"
                    />
                    <span
                      aria-hidden
                      className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 ${
                        checked ? "border-terracotta" : "border-edge-stone"
                      }`}
                    >
                      <span
                        className={`h-2.5 w-2.5 rounded-full bg-terracotta transition-transform duration-200 ${
                          checked ? "scale-100" : "scale-0"
                        }`}
                      />
                    </span>
                    <span>{option.label}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <div className="mt-9 flex items-center justify-between gap-4 border-t border-edge-card pt-7">
            <button
              type="button"
              onClick={back}
              disabled={step === 0}
              className="inline-flex min-h-12 items-center rounded-pill border-[1.5px] border-edge-stone px-6 text-[14px] font-bold transition-colors hover:border-light-body disabled:cursor-not-allowed disabled:opacity-40"
            >
              <span aria-hidden className="mr-2">←</span>Back
            </button>
            <MagneticButton type="submit" variant="primary" disabled={selected === undefined}>
              {isLast ? "See my score" : "Next"}
              {!isLast && <span aria-hidden> →</span>}
            </MagneticButton>
          </div>
          {selected === undefined && (
            <p className="m-0 mt-3 text-right text-[12.5px] text-light-muted">
              Choose an answer to continue.
            </p>
          )}
        </form>
      )}
    </div>
  );
}
