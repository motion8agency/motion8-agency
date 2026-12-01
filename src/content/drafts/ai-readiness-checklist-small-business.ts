import type { Post } from "@/content/posts";

export const post: Post = {
  slug: "ai-readiness-checklist-small-business",
  title: "AI readiness checklist for small businesses",
  metaTitle: "AI Readiness Checklist for Small Business | Motion 8 Agency",
  metaDescription:
    "A practical AI readiness checklist for small businesses: data, processes, tools, people, policy, budget and success metrics to check before you spend on AI.",
  excerpt:
    "Seven things to check before a small business spends money on AI, each with a quick test you can run this week.",
  published: "2026-12-01",
  readingMinutes: 7,
  category: "AI",
  intro: [
    "An AI readiness checklist tests whether your business can use AI usefully before you spend on it. Check seven things: data you can find and trust, processes written down, tools and licences that allow AI use, people with time to adopt it, a basic policy, a realistic budget and a success metric agreed up front.",
    "None of these needs a data team, and they are the same areas Motion 8 Agency reviews in a formal readiness audit. Each section below opens with the question to ask and ends with a test you can run yourself. Where most answers come back “not yet”, that is a useful result: it tells you what to fix before buying anything.",
  ],
  sections: [
    {
      heading: "What does an AI readiness checklist cover?",
      body: [
        "An AI readiness checklist is a self-check of whether your data, processes, tools, people and controls can support a specific AI use. It answers “what would get in the way?” before you spend on software or a build, and you can run it without outside help.",
        "The point is not a score. It is a short, prioritised list: the use cases worth trying first, the gaps that would sink them, and the order to fix things in. A small business can run a first pass internally using the checklist below; an outside audit adds a second opinion and the detail of a proper review.",
        "Keep it tied to real work. “Are we ready for AI?” has no useful answer. “Are we ready to draft quote responses from our past proposals?” does.",
      ],
    },
    {
      heading: "Is your data ready for AI?",
      body: [
        "Your data is ready when you can name where it lives, who owns it, and whether it is current and consistent enough that you would trust a new employee to work from it. If a person could not use it, a model cannot either.",
        "Check where the information for your first use case actually sits: a shared drive, a CRM, an accounting package, email threads or someone’s head. Information that only exists in someone’s head has to be written down before anything can use it.",
        "Check quality. Duplicate customer records, three versions of the price list and outdated policy documents are the most common reasons an AI tool gives confident wrong answers.",
        "Check sensitivity. Note which sources contain personal, financial or confidential client information, because that decides which tools you may use with them.",
        "Quick test: pick ten real questions your team answered last month and see whether the source material for each can be found in under five minutes.",
      ],
    },
    {
      heading: "Are your processes documented well enough to automate?",
      body: [
        "A process is ready when the steps, the decision points and the definition of a good outcome are written down and broadly followed. AI speeds up a clear process; applied to an unclear one, it spreads the confusion faster.",
        "List the three or four tasks that consume the most repetitive time: answering similar emails, preparing quotes, summarising calls, chasing invoices, sorting enquiries. For each, write the steps as they really happen, not as the handbook says they should.",
        "Mark where judgement comes in. Those points are where a person should stay in the loop, at least at first.",
        "Quick test: could someone new follow your written version and produce an acceptable result? If not, document it first. That work pays off whether or not you use AI.",
      ],
    },
    {
      heading: "Do your tools and licences support AI use?",
      body: [
        "Your tools are ready when you know which AI features you already pay for, which plans keep your data out of model training, and which systems can connect to each other. Many small businesses already own more capability than they use.",
        "Audit your current subscriptions. Office suites, CRMs, help desks and accounting tools increasingly include AI features, sometimes only on higher plans. Using what you already have is often the cheapest first step.",
        "Check the terms. Consumer and free tiers of AI tools can handle your data differently from business tiers. Confirm, in the provider’s own documentation, how inputs are stored and whether they are used for training.",
        "Check connections. If the use case needs data from two systems, find out whether they integrate directly, through a connector, or not at all.",
        "Quick test: list every AI tool staff use today, including personal accounts. The answer is often longer than leadership expects.",
      ],
    },
    {
      heading: "Are your people ready to use AI?",
      body: [
        "People are ready when someone owns the initiative, the team affected has time set aside to learn, and staff understand what the tools are for and what they are not for. Adoption fails more often on time and ownership than on skills.",
        "Name an owner. In a small business this is usually an operator or manager, not necessarily the most technical person. Their job is to keep the pilot moving and collect honest feedback.",
        "Budget learning time. A tool that saves hours later costs hours first. If the team is already at capacity, plan the rollout for a quieter period.",
        "Address the worry directly. Staff will wonder what AI means for their roles. Being specific about which tasks change, and which do not, does more than general reassurance.",
        "Quick test: ask who would own an AI pilot if it started next week. If nobody comes to mind, that is the first gap.",
      ],
    },
    {
      heading: "Do you have an AI policy and a view of the risks?",
      body: [
        "You need at least a short written policy covering approved tools, what data may go into them, when a person must review the output, and who to ask. Treat it as readiness and process work, done alongside your legal counsel where regulated data or client contracts are involved.",
        "Start with the risks that are specific to you: client confidentiality clauses, personal data, regulated advice, and anything published under your name. Each needs a rule about which tools may be used and who checks the result.",
        "Keep a simple register of AI uses: what the tool does, which data it touches, who owns it and when it was last reviewed. It takes an hour to set up and makes every later conversation with clients, insurers or advisers easier.",
        "Quick test: could a new hire find out, in writing, whether they may paste a client email into an AI assistant?",
      ],
    },
    {
      heading: "How much budget should you set aside for AI?",
      body: [
        "Budget for four things, not one: software licences or usage, any build or integration work, outside help if you need it, and your own team’s time. Set the number from the value of the problem you are solving, not from what a tool costs.",
        "Estimate the value first. If a task takes a set number of hours a week, put a rough cost on those hours and on the errors or delays it causes. That figure is the ceiling for what solving it is worth.",
        "Then price the options honestly. An off-the-shelf feature you already pay for may cost nothing extra. A connected workflow or custom assistant involves build and running costs. Usage-based pricing grows with adoption, so forecast it.",
        "Quick test: can you state, in one sentence, what the first use case is worth to the business per month?",
      ],
    },
    {
      heading: "How will you know whether AI worked?",
      body: [
        "Agree one or two success metrics and measure the current baseline before anything changes. Without a baseline, every result is an opinion.",
        "Pick measures tied to the process: time to respond, hours spent per week, error or rework rate, turnaround on quotes, or customer satisfaction on a specific interaction type. Avoid vague goals such as “being more efficient”.",
        "Decide the review point and the decision rule in advance. For example: after eight weeks, keep and expand if the metric improved and quality held; stop or change course if it did not. Writing this down beforehand stops a pilot running indefinitely on enthusiasm.",
        "Quick test: record the baseline this week, even roughly. It is the one step that cannot be done retrospectively.",
      ],
    },
    {
      heading: "When should a small business get an outside AI readiness audit?",
      body: [
        "Get an outside audit when the checklist raises questions you cannot answer internally, when you are about to commit real money to a tool or build, or when sensitive data is involved. An independent review costs far less than a stalled project.",
        "It is also worth it when the team disagrees about where to start. A short, structured review with interviews, a look at your systems and a prioritised list of use cases tends to settle that faster than another internal meeting.",
        "Motion 8 Agency runs a two-week AI Readiness Audit for small businesses at $2,500. It covers every area on this checklist, ends with a prioritised plan you keep whatever you decide, and the fee is credited against a build started within 90 days.",
        "If you work through the checklist and the answers are mostly “yes”, you may not need an audit at all. Pick the use case with the clearest metric and run a small pilot.",
      ],
    },
  ],
  faqs: [
    {
      question: "How long does an AI readiness assessment take?",
      answer:
        "An internal first pass using a checklist like this takes a few hours spread over a week, mainly to gather answers from the people who run each process. A structured outside audit for a small business typically runs about two weeks, including interviews, a review of your systems and a written, prioritised plan.",
    },
    {
      question: "Do we need clean data before we start with AI?",
      answer:
        "You need the data for your first use case to be findable and trustworthy, not your whole business to be tidy. Scope the first project narrowly, clean the sources it depends on, and leave the rest for later. Trying to fix every dataset before starting is a common way to never start.",
    },
    {
      question: "What is the best first AI use case for a small business?",
      answer:
        "Pick a repetitive, text-heavy task with a clear owner and a measurable outcome, where a person can check the output before it reaches a customer. Drafting replies, summarising calls and preparing first-draft quotes are common examples. Avoid starting with anything that makes unreviewed decisions about money, eligibility or regulated advice.",
    },
    {
      question: "Is free ChatGPT safe for business data?",
      answer:
        "Check the provider’s current terms before using any free or consumer tier with client or personal data, because data handling and training settings differ between consumer and business plans. The safer default is an approved business-tier tool, a written rule about what may be pasted in, and a named person to ask when unsure.",
    },
    {
      question: "Who should own AI in a small business?",
      answer:
        "One named person with authority over the process being changed, usually an operations lead or the owner. They do not need to be technical. Their job is choosing the use case, keeping the pilot on schedule, collecting feedback from staff and making the keep-or-stop decision against the success metric you agreed.",
    },
  ],
  related: [
    { name: "AI Readiness Audit", href: "/ai-automation/ai-readiness-audit" },
    { name: "AI Consulting for Small Business", href: "/ai-automation/ai-consulting-for-small-business" },
    { name: "AI Training for Teams", href: "/ai-automation/ai-training-for-teams" },
  ],
};
