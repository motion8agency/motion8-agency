import type { RoiCalculator } from "./types";

export const roiCalculator: RoiCalculator = {
  slug: "ai-roi-calculator",
  metaTitle: "AI ROI Calculator: Estimate Savings | Motion 8 Agency",
  metaDescription:
    "Free AI ROI calculator: estimate hours saved, annual savings, first-year net return and payback period from automating a task. Plain formula, no sign-up.",
  h1: "AI ROI Calculator: Estimate Savings and Payback From Automation",
  lede:
    "Enter a few numbers about one task your team does repeatedly. The calculator estimates the hours AI could save, what that’s worth each year, your first-year net return and how many months it takes to pay back.",
  answer:
    "To calculate AI ROI, estimate the hours a task takes each year, multiply by the share AI can realistically automate, and value those hours at your loaded hourly cost. Subtract implementation and ongoing running costs to get net return. Payback is implementation cost divided by monthly savings minus monthly running cost.",
  sections: [
    {
      heading: "How the AI ROI calculator works",
      body: [
        "The calculator focuses on time saved on one specific task, because that is the most common and most measurable benefit of AI and automation for most businesses. You enter how many people do the task, how many hours a week each spends on it, what an hour of their time costs, and what share of that work AI could realistically take over.",
        "It then subtracts the one-off cost of setting the solution up and the monthly cost of running it (software licences, usage fees, hosting and support) to show net first-year return and payback period. All figures are estimates based on your inputs, not a forecast or guarantee.",
      ],
    },
    {
      heading: "A worked example using the default inputs",
      body: [
        "With the defaults, 5 people each spend 6 hours a week on a task, an hour costs $45, and AI handles 40% of the work. That is 5 × 6 × 48 × 0.4 = 576 hours saved a year, worth 576 × $45 = $25,920.",
        "Subtracting $10,000 implementation and 12 × $300 running costs gives a net first-year return of $12,320. Monthly savings are $2,160, so payback is $10,000 ÷ ($2,160 − $300), or roughly 5.4 months. Change any input to see how sensitive the result is.",
      ],
    },
    {
      heading: "Choosing realistic inputs",
      body: [
        "Hourly cost should be the loaded cost, not just the wage: include payroll taxes, benefits, pension or superannuation contributions and overheads. If you don’t know it, a common shortcut is to add a reasonable uplift to the base hourly rate and agree the figure with your finance lead.",
        "Automation share is the input most people overestimate. AI rarely removes a task entirely; people still review outputs, handle exceptions and fix errors. Start conservatively, measure the real figure during a pilot, and come back to update the calculation with actual numbers.",
      ],
    },
    {
      heading: "What this calculator does not include",
      body: [
        "The estimate only counts time saved. It does not include benefits that are harder to price, such as faster response times, fewer errors, better customer experience or the ability to grow without hiring. It also leaves out costs such as staff training time, change management and internal project hours.",
        "For a decision that involves significant spend, treat this as a first sense-check and build a fuller business case with measured baselines. Motion 8 Agency can help with that through a structured AI ROI audit, and for small businesses our AI Readiness Audit ($2,500) identifies which use cases are worth calculating in the first place.",
      ],
    },
  ],
  faqs: [
    {
      question: "How do you calculate the ROI of AI?",
      answer:
        "Compare the value AI creates with what it costs. For time savings, multiply the hours a task takes per year by the share AI can automate and by your loaded hourly cost. Then subtract implementation and running costs. Dividing net return by total cost gives an ROI percentage, and implementation cost divided by net monthly savings gives payback.",
    },
    {
      question: "What is a good payback period for an AI project?",
      answer:
        "It depends on your budget, cash flow and risk appetite, so there is no universal benchmark. Many owners prefer projects that pay back within the first year, because the estimate is easier to verify and less exposed to changes in tools or pricing. Longer paybacks can still make sense for strategic projects with benefits beyond time saved.",
    },
    {
      question: "Why does the calculator use 48 weeks a year?",
      answer:
        "Using 48 working weeks rather than 52 allows for public holidays, annual leave and sick days, which gives a more realistic figure for hours actually worked on the task. If your team works noticeably more or fewer weeks, for example in countries with longer statutory leave, adjust your weekly hours to reflect the difference.",
    },
    {
      question: "What should I include in AI implementation and running costs?",
      answer:
        "Implementation covers one-off costs: consulting or development, integration with your existing systems, data clean-up, testing and initial training. Running costs are recurring: software subscriptions, per-use AI model fees, hosting, monitoring and ongoing support or maintenance. Include internal staff time spent on the project if you want a stricter estimate of the true cost.",
    },
    {
      question: "How accurate is this AI ROI estimate?",
      answer:
        "It is only as accurate as the numbers you enter, and it counts time savings alone. Treat it as a directional estimate for comparing options, not a forecast. The most reliable way to firm it up is to measure a baseline, run a small pilot, and replace the assumed automation share with the figure you actually observe.",
    },
  ],
  related: [
    { name: "AI ROI audit", href: "/ai-automation/ai-roi-audit" },
    { name: "AI Readiness Audit", href: "/ai-automation/ai-readiness-audit" },
    { name: "How much does AI consulting cost?", href: "/blog/ai-consulting-cost" },
    { name: "AI consulting services", href: "/ai-automation/ai-consulting" },
  ],
  defaults: {
    people: 5,
    hoursPerWeekEach: 6,
    hourlyCost: 45,
    automationShare: 0.4,
    implementationCost: 10000,
    monthlyRunningCost: 300,
  },
  formula: [
    "Annual hours saved = people × hours per week each × 48 working weeks × automation share.",
    "Annual savings = annual hours saved × loaded hourly cost.",
    "Net first-year return = annual savings − implementation cost − (12 × monthly running cost).",
    "Payback period in months = implementation cost ÷ (monthly savings − monthly running cost), where monthly savings = annual savings ÷ 12. If running costs are equal to or higher than monthly savings, the project does not pay back.",
    "All results are estimates based on the figures you enter. They are not a forecast or a guarantee of savings.",
  ],
};
