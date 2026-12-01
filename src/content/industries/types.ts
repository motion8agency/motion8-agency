import type { Faq } from "@/content/faqs";

/**
 * "AI consulting for <industry>" pages, served at /ai-consulting/<slug>.
 * Each page must be genuinely specific to its industry: real workflows,
 * real systems, real regulations — never a template with the noun swapped.
 * Content rules: no invented statistics, client names, results, certifications,
 * vendor partnerships or guarantees; prices only from the approved list;
 * regulatory work is readiness alongside the client's legal counsel.
 */
export type IndustryUseCase = {
  /** Short, specific name, e.g. "Matter intake triage". */
  title: string;
  /** The workflow pain in this industry, 1–2 sentences. */
  problem: string;
  /** What AI does and where a human stays in the loop, 1–2 sentences. */
  approach: string;
  /** Data/systems it needs, e.g. "Intake forms, conflict database (Clio)". */
  dataNeeded: string;
  /** Effort/risk to start: low | medium | high. */
  effort: "Low" | "Medium" | "High";
};

export type IndustryPage = {
  /** URL slug, e.g. "law-firms". */
  slug: string;
  /** Display name, e.g. "Law firms". */
  name: string;
  metaTitle: string;
  metaDescription: string;
  /** Keyword-led H1, e.g. "AI Consulting for Law Firms". */
  h1: string;
  lede: string;
  /** 40–60 word direct answer to "how can AI help a <industry> business?". */
  answer: string;
  /** Who this page is for (sub-segments, sizes, regions), 3–4 bullets. */
  whoFor: string[];
  /** 5–6 industry-specific use cases. */
  useCases: IndustryUseCase[];
  /** Regulations/standards that shape AI use here, with a one-line note each. */
  regulations: { name: string; note: string }[];
  /** Industry-specific risks and how we handle them, 3–4. */
  risks: { title: string; body: string }[];
  /** Systems commonly used in the industry that AI must work with (≤10). */
  systems: string[];
  /** 3 steps: how an engagement starts, each tied to a real service/price. */
  howWeStart: { title: string; body: string; href: string }[];
  /** 6 answer-first FAQs, 40–70 words each. */
  faqs: Faq[];
  /** Existing blog slugs only. */
  relatedPosts: string[];
  /** Existing case-study slugs only, if genuinely relevant. */
  relatedCases: string[];
};
