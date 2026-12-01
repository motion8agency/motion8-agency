import type { ReadinessQuiz } from "./types";

export const readinessQuiz: ReadinessQuiz = {
  slug: "ai-readiness-score",
  metaTitle: "AI Readiness Assessment Quiz: Free Score | Motion 8 Agency",
  metaDescription:
    "Take the free AI readiness assessment: 12 quick questions across data, processes, tools, people, risk and budget. Get your score and clear next steps.",
  h1: "Free AI Readiness Assessment Quiz: Get Your Score",
  lede:
    "Answer 12 plain-language questions about how your business runs today. In about three minutes you’ll see where you stand on data, processes, tools, people, risk and budget, and what to do next.",
  answer:
    "An AI readiness assessment measures how prepared a business is to adopt AI successfully. It scores the foundations that decide whether AI projects pay off: data quality and access, documented processes, current tools, team skills, risk and policy controls, and budget tied to clear goals. The result shows your gaps and the sensible next step.",
  sections: [
    {
      heading: "What this AI readiness quiz measures",
      body: [
        "The quiz looks at six dimensions, with two questions each. Data covers whether your information is organised, accurate and reachable. Processes covers whether the work you want to improve is written down and repeatable. Tools covers the software you already use and whether it can connect to other systems.",
        "People covers skills, appetite and ownership: who will drive AI work and whether staff are already experimenting. Risk & policy covers rules for using AI safely with customer and company data. Budget & goals covers whether there is money set aside and a measurable outcome you are aiming for.",
      ],
    },
    {
      heading: "How your score is calculated",
      body: [
        "Each answer is worth 0 to 3 points, so the maximum is 36. Your total is shown as a percentage and placed in one of four bands: Getting started (0–30%), Foundations in place (31–55%), Ready to pilot (56–80%) and Ready to scale (81–100%).",
        "The score is a self-assessment, so it is only as accurate as your answers. Treat it as a conversation starter for your leadership team rather than a formal audit. The dimension breakdown is often more useful than the total, because one weak area, such as data or policy, can hold back everything else.",
      ],
    },
    {
      heading: "Why readiness matters more than the AI tool you pick",
      body: [
        "Most AI projects that stall do so for ordinary reasons: the data is scattered, nobody owns the process, staff are unsure what they are allowed to do, or success was never defined. None of these are solved by choosing a different model or vendor.",
        "Fixing the foundations first means your first pilot is more likely to deliver something measurable, and the second and third projects get cheaper because the groundwork is already done.",
      ],
    },
    {
      heading: "What to do with your result",
      body: [
        "Share the score and the dimension breakdown with the people who would own an AI project. Agree on the one or two weakest areas and the single process you would most like to improve. That shortlist is the starting point for any sensible plan.",
        "If you want an outside view, Motion 8 Agency runs a fixed-scope AI Readiness Audit ($2,500 for small businesses) that reviews your data, processes, tools and risks in detail and ends with a prioritised list of use cases and a practical roadmap.",
      ],
    },
  ],
  faqs: [
    {
      question: "What does an AI readiness score tell you?",
      answer:
        "It shows how prepared your business is to adopt AI across six areas: data, processes, tools, people, risk and policy, and budget and goals. This free quiz gives a directional, self-assessed score; a full readiness assessment adds interviews, system reviews and a written roadmap with priorities. The breakdown by area usually matters more than the total.",
    },
    {
      question: "How long does the AI readiness quiz take?",
      answer:
        "Most people finish the 12 questions in about three minutes. There is no sign-up needed to see your score. Answer based on how things work today rather than how you would like them to work, because an honest baseline is far more useful when you plan your first AI project or compare progress later on.",
    },
    {
      question: "Is a low AI readiness score a bad sign?",
      answer:
        "No. A low score simply means the foundations need work before a larger AI investment is likely to pay off. Many businesses start there. The useful part is knowing which dimension is weakest, such as data organisation or a missing AI policy, so you can fix that first instead of spending money on tools that cannot deliver yet.",
    },
    {
      question: "Does this quiz work for both small businesses and enterprises?",
      answer:
        "Yes. The questions are written in plain language and apply to a ten-person firm or a large organisation. Enterprises may want to take the quiz separately for each department or region, because readiness often varies widely across teams. Comparing those results quickly shows where to pilot first and where groundwork is still needed.",
    },
    {
      question: "What should I do after getting my AI readiness score?",
      answer:
        "Review the next steps for your band, share the result with your leadership team and agree on one process to improve first. Then address the weakest dimension, whether that is data, policy or skills. If you want expert help, book a call with Motion 8 Agency to turn the result into a prioritised, costed plan.",
    },
  ],
  related: [
    { name: "AI Readiness Audit", href: "/ai-automation/ai-readiness-audit" },
    { name: "AI readiness checklist for small businesses", href: "/blog/ai-readiness-checklist-small-business" },
    { name: "AI consulting services", href: "/ai-automation/ai-consulting" },
    { name: "AI governance and policy", href: "/ai-automation/ai-governance-policy" },
  ],
  questions: [
    {
      id: "data-organisation",
      dimension: "Data",
      question: "How organised is the information your team relies on every day?",
      help: "Think customer records, documents, spreadsheets and emails.",
      options: [
        { label: "Scattered across inboxes, personal drives and paper", points: 0 },
        { label: "Mostly in a few shared folders, but inconsistent", points: 1 },
        { label: "Kept in core systems, with some duplicates or gaps", points: 2 },
        { label: "Centralised, consistent and kept up to date", points: 3 },
      ],
    },
    {
      id: "data-access",
      dimension: "Data",
      question: "If you needed a report on last quarter’s customers or jobs, how easily could you get it?",
      options: [
        { label: "It would take days of manual work, if possible at all", points: 0 },
        { label: "Someone could pull it together by hand in a few hours", points: 1 },
        { label: "We can export it from our systems with a little clean-up", points: 2 },
        { label: "It’s available on demand in a dashboard or report", points: 3 },
      ],
    },
    {
      id: "process-documentation",
      dimension: "Processes",
      question: "How well are your repeatable tasks written down?",
      help: "For example onboarding a client, sending quotes or handling support requests.",
      options: [
        { label: "Nothing is written down; it lives in people’s heads", points: 0 },
        { label: "A few tasks have notes or checklists", points: 1 },
        { label: "Most key tasks have documented steps", points: 2 },
        { label: "Documented, owned and reviewed regularly", points: 3 },
      ],
    },
    {
      id: "process-bottlenecks",
      dimension: "Processes",
      question: "Do you know which tasks take up the most time or cause the most errors?",
      options: [
        { label: "Not really; we feel busy but can’t say where time goes", points: 0 },
        { label: "We have a general sense, but nothing measured", points: 1 },
        { label: "We can name the main bottlenecks with rough time estimates", points: 2 },
        { label: "We track time or volume on key tasks and know the costs", points: 3 },
      ],
    },
    {
      id: "tools-stack",
      dimension: "Tools",
      question: "How would you describe the software your business runs on?",
      options: [
        { label: "Mostly email, paper and standalone spreadsheets", points: 0 },
        { label: "A few cloud apps that don’t talk to each other", points: 1 },
        { label: "Core cloud systems (CRM, accounting, etc.) with some connections", points: 2 },
        { label: "Well-connected systems with integrations or APIs in use", points: 3 },
      ],
    },
    {
      id: "tools-ai-usage",
      dimension: "Tools",
      question: "How is AI used in your business today?",
      options: [
        { label: "Not at all, as far as we know", points: 0 },
        { label: "Some people use free AI chat tools on their own", points: 1 },
        { label: "We pay for business AI tools that a few teams use", points: 2 },
        { label: "AI is built into at least one workflow with measured results", points: 3 },
      ],
    },
    {
      id: "people-skills",
      dimension: "People",
      question: "How confident is your team using AI tools for work?",
      options: [
        { label: "Most people haven’t tried them or are wary of them", points: 0 },
        { label: "A few enthusiasts experiment; most don’t", points: 1 },
        { label: "Many use AI for everyday tasks like drafting and summarising", points: 2 },
        { label: "The team has had training and shares good practices", points: 3 },
      ],
    },
    {
      id: "people-ownership",
      dimension: "People",
      question: "Who would own an AI project in your business?",
      options: [
        { label: "No one; there’s no obvious person", points: 0 },
        { label: "The owner or CEO, on top of everything else", points: 1 },
        { label: "A named manager with some time set aside", points: 2 },
        { label: "A clear lead with time, authority and leadership backing", points: 3 },
      ],
    },
    {
      id: "risk-policy",
      dimension: "Risk & policy",
      question: "Do you have written rules on how staff may use AI tools?",
      options: [
        { label: "No rules, and we don’t know what staff are using", points: 0 },
        { label: "Informal guidance shared verbally or by email", points: 1 },
        { label: "A written AI policy exists, but it isn’t widely known", points: 2 },
        { label: "A written policy that staff have read and acknowledged", points: 3 },
      ],
    },
    {
      id: "risk-data-protection",
      dimension: "Risk & policy",
      question: "How well do you control who can access sensitive customer and company data?",
      help: "Consider privacy rules that apply to you, such as GDPR, CCPA, PIPEDA or the Australian Privacy Act.",
      options: [
        { label: "Most people can access most things; we rarely review it", points: 0 },
        { label: "Some restrictions, but no regular review", points: 1 },
        { label: "Role-based access with occasional reviews", points: 2 },
        { label: "Role-based access, regular reviews and clear data classification", points: 3 },
      ],
    },
    {
      id: "budget-funding",
      dimension: "Budget & goals",
      question: "Is there budget available for AI or automation in the next 12 months?",
      options: [
        { label: "No budget, and none planned", points: 0 },
        { label: "Possibly, if we can see a strong business case", points: 1 },
        { label: "A modest budget is set aside for a first project", points: 2 },
        { label: "A defined budget with approval to invest in a programme", points: 3 },
      ],
    },
    {
      id: "budget-goals",
      dimension: "Budget & goals",
      question: "How clear are you on what AI should achieve for the business?",
      options: [
        { label: "We just feel we should be doing something with AI", points: 0 },
        { label: "We have broad ideas like ‘save time’ or ‘grow faster’", points: 1 },
        { label: "We’ve named specific processes we want to improve", points: 2 },
        { label: "We have specific goals with targets and a way to measure them", points: 3 },
      ],
    },
  ],
  bands: [
    {
      min: 0,
      max: 30,
      label: "Getting started",
      summary:
        "Your business is at the beginning of its AI journey, and that’s a perfectly normal place to be. The priority now is groundwork: getting key information in order, naming an owner and setting simple rules so any early experiments are safe and useful.",
      nextSteps: [
        "Pick one person to own AI exploration and give them a few hours a week for it.",
        "List the five tasks that take your team the most time and note roughly how many hours each takes.",
        "Set basic rules on what data staff must never paste into AI tools; our free AI policy template is a quick start.",
        "Move key customer and job information out of inboxes and personal drives into one shared system.",
      ],
      recommendedService: "ai-readiness-audit",
    },
    {
      min: 31,
      max: 55,
      label: "Foundations in place",
      summary:
        "You have some of the basics in place, but gaps in data, process documentation or ownership could slow down or derail a first project. Focus on choosing the right first use case and closing the gaps around it.",
      nextSteps: [
        "Run a short session with team leads to shortlist three AI use cases and rank them by value and effort.",
        "Document the steps of your top-ranked process so it can be measured before and after.",
        "Write and share an AI acceptable use policy so staff know what is allowed.",
        "Estimate the potential savings of your top use case with the AI ROI calculator.",
      ],
      recommendedService: "ai-use-case-workshop",
    },
    {
      min: 56,
      max: 80,
      label: "Ready to pilot",
      summary:
        "Your foundations are solid enough to run a focused AI pilot with a real chance of measurable results. The key now is choosing a well-defined process, agreeing how success will be measured and keeping the scope tight.",
      nextSteps: [
        "Choose one process with a clear owner, available data and a measurable outcome for a 6–8 week pilot.",
        "Record a baseline now (time taken, error rate or volume) so you can prove the result later.",
        "Agree in advance what result would justify rolling the pilot out more widely.",
        "Train the people involved in the pilot on the tools and on your AI policy.",
      ],
      recommendedService: "ai-strategy-roadmap",
    },
    {
      min: 81,
      max: 100,
      label: "Ready to scale",
      summary:
        "Your business has strong data, processes, skills and controls, and is well placed to move beyond one-off pilots. The challenge now is scaling AI across teams with consistent governance, shared tooling and clear measurement of value.",
      nextSteps: [
        "Build a portfolio of AI use cases across departments, ranked by value, risk and effort.",
        "Set up a light governance group to approve new use cases and review risks and results.",
        "Standardise shared tools, integrations and prompt libraries so teams don’t start from scratch.",
        "Report AI outcomes to leadership quarterly against the goals you set.",
      ],
      recommendedService: "enterprise-ai-consulting",
    },
  ],
};
