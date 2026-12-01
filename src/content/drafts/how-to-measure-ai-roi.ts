import type { Post } from "@/content/posts";

export const post: Post = {
  slug: "how-to-measure-ai-roi",
  title: "How to measure AI ROI (and when it isn’t worth it)",
  metaTitle: "How to Measure AI ROI: A Worked Example | Motion 8 Agency",
  metaDescription:
    "How to measure AI ROI: set a baseline, separate time saved from value created, count running costs and adoption, and find payback. Free calculator included.",
  excerpt:
    "AI ROI is measured against a baseline, not a demo. Here is how to count time saved, value created, running costs and adoption, with a worked example and the cases where it does not add up.",
  published: "2026-12-03",
  readingMinutes: 8,
  category: "AI",
  intro: [
    "To measure AI ROI, record how long a task takes and what it costs before AI, measure the same task after, and value the difference at your loaded hourly cost. Subtract implementation and running costs, adjust for how many people actually use it, and divide the upfront cost by monthly net savings to get payback.",
    "Below is how to set a baseline, why time saved and value created are different numbers, which costs people forget, how adoption changes the result, a worked example, and the situations where an AI project is not worth doing. Our free AI ROI calculator uses the same formula.",
  ],
  sections: [
    {
      heading: "Why do you need a baseline before measuring AI ROI?",
      body: [
        "You need a baseline because AI ROI is a comparison: without a measured “before”, any “after” figure is a guess. Record how long the task takes, how often it happens, who does it and how good the output is before anything changes.",
        "Pick one specific task rather than a department. “Answering supplier invoice queries” can be measured; “finance productivity” cannot. Note the volume per week, the average time per item, the people involved and their loaded hourly cost.",
        "Capture quality as well as time. Error rates, rework, response times or customer complaints are often where the real value sits, and they are impossible to prove later if you did not record them at the start.",
        "A couple of weeks of honest measurement is usually enough. Time-tracking a sample of real work beats asking people to estimate from memory, which tends to produce round numbers.",
      ],
    },
    {
      heading: "What is the difference between time saved and value created?",
      body: [
        "Time saved is the hours AI removes from a task; value created is what the business gains from those hours or from better outcomes. They are only the same if the saved time is used for something worth at least as much.",
        "If an assistant saves each person three hours a week but nothing else changes, the saving is real but hard to see on the books. If those hours go into more client work, faster turnaround or avoiding a planned hire, the value becomes measurable.",
        "Some value is not about time at all: fewer errors, faster responses to customers, better compliance records or the ability to handle more volume without adding staff. Count these separately and be explicit about how you estimated them.",
        "Be careful with double counting. If faster responses are the reason you won more business, do not also count the hours saved by the same people as separate value.",
      ],
    },
    {
      heading: "Which AI costs should you include in an ROI calculation?",
      body: [
        "Include one-off implementation costs and recurring running costs, plus the internal time your own team spends. Leaving out any of the three makes the ROI look better than it is.",
        "Implementation covers consulting or development, integration with existing systems, data clean-up, testing and initial training. Integration and data work are the items most often underestimated.",
        "Running costs are recurring: per-seat licences, usage-based model fees, hosting, monitoring and support. Usage-based fees grow as adoption grows, so forecast them at the usage level you expect, not the pilot level.",
        "Internal time is the hidden cost: staff hours in workshops, testing, reviewing outputs and learning new workflows. It is fine to leave it out of a quick estimate, but say so, and include it in any business case that goes to a budget holder.",
      ],
    },
    {
      heading: "How does adoption change AI ROI?",
      body: [
        "Adoption changes AI ROI directly, because savings only happen for people who actually use the tool on the task. A projection that assumes everyone with a licence uses it every day will overstate the return.",
        "Measure the real share of people using the tool for the target task after the first few weeks, not just whether they have logged in. Then scale your savings estimate by that share.",
        "Low adoption is usually a fixable problem: unclear use cases, missing training, a clumsy workflow or a policy nobody has explained. It is worth diagnosing before concluding that the AI does not work.",
        "Review outputs too. If people use the tool but spend nearly as long correcting its work as they would doing the task themselves, the automation share in your calculation should come down accordingly.",
      ],
    },
    {
      heading: "What does a worked AI ROI example look like?",
      body: [
        "Here is an illustrative example using the default inputs in our AI ROI calculator. The figures are assumptions chosen to show the method, not results from a real project.",
        "Five people each spend 6 hours a week on a task, over 48 working weeks a year. AI handles 40% of the work. That is 5 × 6 × 48 × 0.4 = 576 hours saved a year.",
        "At a loaded hourly cost of $45, those hours are worth 576 × $45 = $25,920 a year, or $2,160 a month.",
        "Implementation costs $10,000 and the solution costs $300 a month to run. First-year net return is $25,920 − $10,000 − (12 × $300) = $12,320.",
        "Payback is $10,000 ÷ ($2,160 − $300) = $10,000 ÷ $1,860, or roughly 5.4 months. Change any one input, particularly the 40% automation share or the hourly cost, and the result moves noticeably, which is why both should come from measurement rather than optimism.",
      ],
    },
    {
      heading: "When is an AI project not worth it?",
      body: [
        "An AI project is not worth it when the task is too small, too rare or too variable for savings to cover the cost, or when running costs match or exceed the monthly savings. In that last case, it never pays back.",
        "Small volume is often the deciding factor. Automating a task that takes one person an hour a week rarely justifies a custom build, though an off-the-shelf tool might.",
        "High-stakes tasks with mandatory human review can also disappoint. If every output must be checked in full, the time saved may be modest, and the value has to come from quality or speed instead.",
        "Messy data and unstable processes are a warning sign. If the process changes every month or the inputs are unreliable, fix those first; automating a broken process makes the problems faster, not smaller.",
        "Some projects are still worth doing on strategic grounds, such as learning, customer experience or preparing for growth. That is a legitimate decision, but call it what it is rather than stretching the ROI numbers to fit.",
      ],
    },
    {
      heading: "How do you check AI ROI after launch?",
      body: [
        "Check AI ROI after launch by repeating your baseline measurement on the same task, at the same volume, and comparing actual costs with the estimate. Do it a few weeks after launch and again after a few months.",
        "Replace the assumed automation share with the figure you observe, update running costs with real invoices, and adjust for actual adoption. The revised payback figure is the one to report.",
        "If the numbers disappoint, find out why before cutting the project: low usage, poor output quality and higher-than-expected costs each have different fixes. Motion 8 Agency’s AI ROI audit measures this for you, and for small businesses our AI Readiness Audit ($2,500) identifies which use cases are worth calculating in the first place.",
      ],
    },
  ],
  faqs: [
    {
      question: "What is a good ROI for an AI project?",
      answer:
        "There is no universal benchmark, because it depends on your budget, cash flow and risk appetite. Many businesses prefer projects that pay back within the first year, as the estimate is easier to verify and less exposed to changes in tools or pricing. Strategic projects can justify longer paybacks if the other benefits are clearly stated.",
    },
    {
      question: "How do you calculate AI payback period?",
      answer:
        "Divide the one-off implementation cost by the monthly net saving, which is monthly savings minus monthly running cost. If a project costs $10,000 to implement and saves a net $1,860 a month, payback is roughly 5.4 months. If running costs equal or exceed monthly savings, the project never pays back.",
    },
    {
      question: "Should AI ROI include hours saved if nobody’s workload changes?",
      answer:
        "Include them, but label them honestly. Hours saved are real capacity, yet they only become financial value if they are used for something productive, such as more client work or avoiding a hire. Report time saved and value created as separate lines so decision-makers can see which part of the return is already realised.",
    },
    {
      question: "How long should you wait before measuring AI ROI?",
      answer:
        "Take a first measurement a few weeks after launch, once people are past the learning curve, and a fuller one after a few months. Early figures are often distorted by training time and teething problems. Compare against the same baseline task and volume each time so the results are genuinely comparable.",
    },
    {
      question: "What costs do people forget when measuring AI ROI?",
      answer:
        "The usual omissions are integration work, data clean-up, usage-based fees that grow with adoption, ongoing monitoring and support, and internal staff time spent on workshops, testing and reviewing outputs. Leaving these out makes the return look better on paper than it will be in practice, especially for anything beyond an off-the-shelf tool.",
    },
  ],
  related: [
    { name: "AI ROI Calculator", href: "/ai-roi-calculator" },
    { name: "AI ROI Audit", href: "/ai-automation/ai-roi-audit" },
    { name: "AI Readiness Audit", href: "/ai-automation/ai-readiness-audit" },
    { name: "How much does AI consulting cost?", href: "/blog/ai-consulting-cost" },
  ],
};
