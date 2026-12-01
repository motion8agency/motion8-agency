/** Content models for the free AI tools (quiz, ROI calculator, policy template). */

export type ToolPageMeta = {
  slug: string; // e.g. "ai-readiness-score"
  metaTitle: string; // ≤60 chars, ends "| Motion 8 Agency"
  metaDescription: string; // 140–160 chars
  h1: string;
  lede: string;
  /** 40–60 word direct answer shown above the tool (citable). */
  answer: string;
  /** Explanatory sections rendered as server HTML below the tool. */
  sections: { heading: string; body: string[] }[];
  faqs: { question: string; answer: string }[];
  /** Internal links. */
  related: { name: string; href: string }[];
};

export type QuizOption = { label: string; points: number };
export type QuizQuestion = {
  id: string;
  dimension: "Data" | "Processes" | "Tools" | "People" | "Risk & policy" | "Budget & goals";
  question: string;
  help?: string;
  options: QuizOption[]; // 4 options, points 0..3
};
export type QuizBand = {
  /** Inclusive score range as a percentage of the max score. */
  min: number;
  max: number;
  label: string; // e.g. "Getting started"
  summary: string;
  nextSteps: string[];
  /** Recommended service slug under /ai-automation/. */
  recommendedService: string;
};
export type ReadinessQuiz = ToolPageMeta & {
  questions: QuizQuestion[];
  bands: QuizBand[];
};

export type RoiCalculator = ToolPageMeta & {
  /** Defaults for the inputs (USD). */
  defaults: {
    people: number;
    hoursPerWeekEach: number;
    hourlyCost: number;
    automationShare: number; // 0..1
    implementationCost: number;
    monthlyRunningCost: number;
  };
  /** Plain-English explanation of the formula. */
  formula: string[];
};

export type PolicyTemplate = ToolPageMeta & {
  /** The template itself, rendered on the page and offered as a download. */
  title: string;
  disclaimer: string;
  clauses: { heading: string; body: string[] }[];
};
