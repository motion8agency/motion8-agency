/** The three free AI tools, linked from the footer, the AI consulting hub and each other. */
export const FREE_AI_TOOLS = [
  {
    name: "AI Readiness Score",
    href: "/ai-readiness-score",
    blurb: "A short quiz with an instant score, a per-area breakdown and next steps.",
    kind: "Quiz",
  },
  {
    name: "AI ROI Calculator",
    href: "/ai-roi-calculator",
    blurb: "Hours saved, annual savings and payback months from your own numbers.",
    kind: "Calculator",
  },
  {
    name: "AI Policy Template",
    href: "/ai-policy-template",
    blurb: "A free AI acceptable use policy you can copy, download or print.",
    kind: "Template",
  },
] as const;
