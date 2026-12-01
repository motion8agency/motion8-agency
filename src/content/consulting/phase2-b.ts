import type { Faq } from "@/content/faqs";
import type { Service } from "@/content/pillars";
import type { ServiceDetailMap } from "@/content/service-details/types";

/** Phase 2 AI consulting offers (group b). Wired into the ai-automation pillar in pillars.ts. */
export const services: Service[] = [
  {
    slug: "copilot-chatgpt-enterprise-rollout",
    name: "Microsoft 365 Copilot & ChatGPT Enterprise Rollout",
    blurb:
      "Adoption plans, permission clean-up and training so the AI licences you bought actually get used.",
    metaTitle: "Microsoft Copilot & ChatGPT Rollout | Motion 8 Agency",
    metaDescription:
      "Microsoft 365 Copilot, ChatGPT Enterprise, Gemini or Claude licences sitting unused? Get a rollout plan, permission clean-up, use-case playbooks and training.",
    h1: "AI licences people actually use.",
    lede: "Buying Copilot or ChatGPT Enterprise seats is the easy part. Usage stalls when nobody knows what the assistant is for, files are overshared, and the only training was a launch webinar.",
    includes: [
      "Adoption plan with pilot teams, named champions and a measurement baseline",
      "Permission and sharing clean-up before the assistant can surface the wrong files",
      "Use-case playbooks and prompt libraries built from each team’s real work",
      "Training, usage reporting and a 90-day review of who uses what",
    ],
    faqs: [
      {
        question: "Why aren’t staff using our AI licences?",
        answer:
          "Usually because nobody showed them which of their own tasks the assistant is for. Adoption follows role-specific playbooks, training on real work and a champion in each team.",
      },
      {
        question: "Do we need to fix file permissions first?",
        answer:
          "For the riskiest content, yes. Workplace assistants can surface anything a user can already open, so overshared sites and folders should be tightened before a wide rollout.",
      },
      {
        question: "Does this cover Gemini and Claude as well?",
        answer:
          "Yes. Admin settings differ by platform, but the method — baseline, clean-up, playbooks, training and measurement — stays the same.",
      },
    ],
  },
  {
    slug: "ai-agent-strategy",
    name: "AI Agent Strategy",
    blurb:
      "Which workflows to hand to agents, how much autonomy to give them, and how to keep them in check.",
    metaTitle: "AI Agent Strategy & Consulting | Motion 8 Agency",
    metaDescription:
      "AI agent strategy for business: which workflows to hand to agents, how much autonomy to allow, guardrails, human review and evaluation before you build.",
    h1: "Decide what agents may do before they do it.",
    lede: "Agents can now act inside your systems, not just answer questions. The strategy question is which workflows deserve that, how far each agent goes on its own, and who checks its work.",
    includes: [
      "Workflow inventory scored for agent suitability, risk and value",
      "An autonomy level for each workflow, from draft-only to act-and-report",
      "Guardrails, permissions and human-in-the-loop checkpoints",
      "Evaluation plan and success measures agreed before any build",
    ],
    faqs: [
      {
        question: "What is an AI agent strategy?",
        answer:
          "A plan for which workflows to hand to agents, how much each may do on its own, which guardrails apply and how results are measured — written before anything is built.",
      },
      {
        question: "Do agents need human review?",
        answer:
          "On anything consequential, yes. Each workflow gets an autonomy level and moves up only when evaluation results justify it.",
      },
      {
        question: "Can you build the agents too?",
        answer:
          "Yes, through our Custom AI Agents & Chatbots service, though the plan is written so any competent team could deliver it.",
      },
    ],
  },
  {
    slug: "ai-data-readiness",
    name: "AI Data Readiness",
    blurb:
      "Knowledge bases, documents, CRM records and permissions put in order so AI can use them safely.",
    metaTitle: "AI Data Readiness Consulting | Motion 8 Agency",
    metaDescription:
      "AI data readiness: get documents, knowledge bases, CRM records and permissions into shape so AI tools and RAG systems give accurate, permission-safe answers.",
    h1: "Fix the data before the model reads it.",
    lede: "AI answers are only as good as what they can find. Outdated documents, duplicate CRM records and loose permissions turn into confident wrong answers — or answers the wrong person shouldn’t see.",
    includes: [
      "Inventory of knowledge sources, owners, freshness and access rules",
      "Document and knowledge-base clean-up plan, from duplicates to dead pages",
      "CRM and structured-data hygiene review against the fields AI will use",
      "Permission mapping so AI respects who can see what",
    ],
    faqs: [
      {
        question: "What is AI data readiness?",
        answer:
          "Getting the documents, knowledge bases, CRM records and permissions an AI system depends on accurate, current, owned and access-controlled before it reads them.",
      },
      {
        question: "Do we need to clean everything?",
        answer:
          "No. Only the sources your first use cases depend on; the rest can wait until a use case needs them.",
      },
      {
        question: "What comes after the clean-up?",
        answer:
          "Usually a retrieval build through our LLM Fine-Tuning & RAG service, or a workplace assistant rollout on the tidied content.",
      },
    ],
  },
  {
    slug: "ai-vendor-tool-selection",
    name: "AI Vendor & Tool Selection",
    blurb:
      "Build-or-buy decisions, shortlists, pilots and contract questions, with total cost on the table.",
    metaTitle: "AI Vendor Selection & Tool Evaluation | Motion 8 Agency",
    metaDescription:
      "Independent AI vendor selection: build vs buy, shortlists, structured pilots, data and contract questions, and total cost of ownership before you sign.",
    h1: "Choose the AI tool on evidence, not the demo.",
    lede: "Every AI vendor demos well. The differences show up in a pilot on your own data, in the contract’s data terms, and in what the tool costs once every seat, connector and usage fee is counted.",
    includes: [
      "Build-versus-buy analysis for each use case",
      "Requirements, shortlist and a weighted vendor scorecard",
      "Side-by-side pilot on your data with pass criteria agreed in advance",
      "Contract and data-terms questions, plus total cost over three years",
    ],
    faqs: [
      {
        question: "Build or buy?",
        answer:
          "Buy when a mature product fits your process; build when the workflow is distinctive, the data sensitive or seat pricing scales badly. Often the answer is a mix.",
      },
      {
        question: "How do you compare vendors fairly?",
        answer:
          "A weighted scorecard agreed in advance and a side-by-side pilot on the same real tasks and data for every finalist.",
      },
      {
        question: "Do you give legal advice on contracts?",
        answer:
          "No. We prepare the commercial and data-terms questions; your counsel advises on the legal position.",
      },
    ],
  },
  {
    slug: "ai-roi-audit",
    name: "AI ROI Audit",
    blurb:
      "For companies already paying for AI tools: what’s used, what it returns, and what to cut or scale.",
    metaTitle: "AI ROI Audit: Measure Your AI Spend | Motion 8 Agency",
    metaDescription:
      "An AI ROI audit for companies already paying for AI tools: usage, value and waste measured across seats and projects, with a list of what to cut or scale.",
    h1: "Find out what your AI spend is actually buying.",
    lede: "Seats, subscriptions, API bills and pilot budgets add up quickly, and it is rarely clear what each one returns. This audit measures it and tells you what to cut, fix or scale.",
    includes: [
      "Inventory of AI tools, seats, API usage and projects, sanctioned or not",
      "Usage and value measured against the cost of each line",
      "Waste identified: idle seats, overlapping tools, stalled pilots",
      "A cut, fix or scale recommendation for every line of AI spend",
    ],
    faqs: [
      {
        question: "Who is the AI ROI audit for?",
        answer:
          "Companies already paying for AI tools, seats or API usage that want to know what it returns before the next renewal.",
      },
      {
        question: "What does it usually find?",
        answer:
          "Idle seats, overlapping tools, oversized plans, unmonitored API spend and stalled pilots — and what is working well enough to expand.",
      },
      {
        question: "Is there a free option?",
        answer:
          "Yes. The free AI ROI calculator on our site gives a quick first estimate; the audit replaces its assumptions with your real data.",
      },
    ],
  },
  {
    slug: "ai-for-sales-marketing",
    name: "AI for Sales & Marketing Teams",
    blurb:
      "Prospect research, content operations, CRM enrichment and lead scoring with AI, and people still in charge.",
    metaTitle: "AI for Sales & Marketing Teams | Motion 8 Agency",
    metaDescription:
      "AI for sales and marketing teams: prospect research, content operations, CRM enrichment and lead scoring in the tools you use, with SEO and AEO support.",
    h1: "Less admin for revenue teams, more selling.",
    lede: "Sales and marketing teams carry a lot of research, writing and data entry that AI handles well. The work is choosing the right tasks, wiring them into your CRM, and keeping a person on anything a customer sees.",
    includes: [
      "Prospect and account research workflows with sources attached",
      "Content operations: briefs, drafts, repurposing and review steps",
      "CRM enrichment, de-duplication and lead scoring agreed with sales",
      "Support for SEO and AEO content alongside our digital marketing team",
    ],
    faqs: [
      {
        question: "What can AI do for a sales team?",
        answer:
          "Account research, call preparation, CRM updates and first drafts — the preparation around selling, with a rep owning every message a prospect reads.",
      },
      {
        question: "Will AI-written content hurt our SEO?",
        answer:
          "Unreviewed generic content can. Drafts with a named editor, real expertise and checked facts are what rank and get cited.",
      },
      {
        question: "Do you work in our CRM?",
        answer:
          "Yes — HubSpot and Salesforce most often — so workflows live where your team already works.",
      },
    ],
  },
];

export const details: ServiceDetailMap = {
  "ai-automation/copilot-chatgpt-enterprise-rollout": {
    h1: "Microsoft Copilot & ChatGPT Enterprise Rollout",
    tagline: "AI licences people actually use.",
    intro: [
      "A Microsoft Copilot or ChatGPT Enterprise rollout is the work that turns purchased AI licences into daily use: deciding which teams and tasks come first, tightening file permissions, building role-based playbooks, training staff on their own work and measuring adoption against a baseline. The same method applies to Gemini for Workspace and Claude for Work.",
      "Stalled rollouts tend to share the same causes. Seats were assigned to everyone at once, nobody was told which tasks the assistant is for, and the only training was a launch webinar. There is also a data problem that surfaces quickly: Copilot and Gemini work across the files, mail and chats a user can already reach, so years of overshared SharePoint sites, Drive folders and Teams channels become searchable in a sentence. Permission clean-up comes before wider rollout, not after the first awkward answer.",
      "Motion 8 Agency runs the rollout in waves: a pilot group with named champions, playbooks written from the tasks that group actually does, then wider release once usage and feedback justify it. The plan works across Microsoft, OpenAI, Google and Anthropic tools rather than for one of them, and it allows for the honest outcome when a team gets little from its seats — reassigning or cancelling them is a valid result. Every playbook, prompt library and report belongs to you.",
    ],
    deliverables: [
      {
        title: "Licence and usage baseline",
        body: "Who has seats, who uses them and for what, taken from the platform’s admin usage reports, plus short interviews to find where the assistant helps and where people gave up.",
      },
      {
        title: "Permission and sharing clean-up",
        body: "A review of overshared sites, folders, channels and open links, sensitivity labels and retention settings, with fixes prioritised so the assistant only surfaces what each person should see.",
      },
      {
        title: "Role-based use-case playbooks",
        body: "For each pilot team, the handful of tasks where the assistant earns its place, with tested prompts, examples from your own documents and the checks a person should make before using the output.",
      },
      {
        title: "Training and champions network",
        body: "Hands-on sessions built on each team’s playbook, plus a small group of internal champions who answer questions and collect new use cases after we step back.",
      },
      {
        title: "Adoption reporting and 90-day review",
        body: "Active use by team, tasks now done with the assistant and staff feedback tracked against the baseline, ending in a recommendation on where to expand, retrain or reassign seats.",
      },
    ],
    timeline: [
      {
        phase: "Baseline",
        duration: "Weeks 1–2",
        body: "Usage reports, interviews and a permissions review across the content the assistant can reach. Pilot teams and champions are chosen.",
      },
      {
        phase: "Prepare",
        duration: "Weeks 2–4",
        body: "Fix the highest-risk sharing issues, write the pilot playbooks and agree the adoption measures with team leads.",
      },
      {
        phase: "Pilot",
        duration: "Weeks 4–8",
        body: "Training for the pilot teams, weekly champion check-ins, and playbooks updated from what people actually use.",
      },
      {
        phase: "Expand",
        duration: "Weeks 8–12",
        body: "Wider release in waves, with the 90-day review deciding where seats are expanded, retrained or reassigned.",
      },
    ],
    goodFit: [
      "Organisations that bought Microsoft 365 Copilot, ChatGPT Enterprise, Gemini or Claude seats and see low or uneven use",
      "IT leads who suspect years of overshared files will surface the moment an assistant can search them",
      "Companies about to buy seats that want a pilot and a rollout plan before licensing every user",
      "Leadership teams that need to show the licence spend is returning something",
    ],
    notFit: [
      "Organisations with only a handful of seats, where a single training session will do more than a rollout plan",
      "Teams wanting a one-off launch webinar rather than a staged rollout",
      "Companies that need a custom assistant built over their own systems — Custom AI Agents & Chatbots fits better",
    ],
    stack: [
      "Microsoft 365 Copilot",
      "ChatGPT Enterprise",
      "Gemini for Workspace",
      "Claude for Work",
      "SharePoint and OneDrive",
      "Microsoft Purview",
      "Google Drive",
      "Notion and Confluence",
    ],
    engagement:
      "Rollouts are scoped after a short call, because the number of seats, teams and platforms drives the effort. Many start with the AI Readiness Audit ($2,500 small business, $7,500 growth, from $25,000 enterprise). Team training is priced per session: $2,500 for a half day, $4,500 for a full day or $9,000 for a six-week cohort, and hourly advisory is $200 an hour. All prices in USD.",
    relatedCases: [],
    relatedPosts: [
      "ai-readiness-checklist-small-business",
      "how-to-choose-an-ai-consultant",
    ],
    relatedLinks: [
      {
        label: "AI Training for Teams",
        href: "/ai-automation/ai-training-for-teams",
        blurb: "Hands-on sessions so your team uses AI tools well and safely.",
      },
      {
        label: "Free AI policy template",
        href: "/ai-policy-template",
        blurb: "A ready-to-adapt AI acceptable use policy for your team.",
      },
      {
        label: "AI Data Readiness",
        href: "/ai-automation/ai-data-readiness",
        blurb: "Get documents, CRM and permissions ready for AI to use.",
      },
    ],
  },

  "ai-automation/ai-agent-strategy": {
    h1: "AI Agent Strategy: Workflows, Autonomy & Guardrails",
    tagline: "Decide what agents may do before they do it.",
    intro: [
      "An AI agent strategy decides which of your workflows should be handed to AI agents, how much each agent may do without asking, which guardrails and human checkpoints apply, and how performance will be measured. It is the planning step before any agent is built, so autonomy is granted deliberately rather than by default.",
      "Not every workflow suits an agent. The good candidates are frequent, follow a recognisable pattern, draw on information the agent can actually reach, and carry a cost of error you can live with or catch. We score each candidate on those terms and assign an autonomy level: draft for a person to send, act with approval, act and report, or — for low-risk, well-tested tasks — act alone. Workflows that fail the scoring stay with people, and the plan says why. Starting lower on that ladder than vendors suggest, and moving up only when evaluation results justify it, is the safer path.",
      "The output is a written plan you own: the shortlisted workflows, the autonomy level and guardrails for each, the permissions each agent needs and nothing more, escalation rules, and the evaluation set a build must pass. If you go ahead, Motion 8 Agency’s Custom AI Agents & Chatbots team can build the first agent on that plan; it is written so your own engineers or another provider could do the same.",
    ],
    deliverables: [
      {
        title: "Workflow inventory and scoring",
        body: "Candidate workflows mapped step by step and scored on frequency, data access, cost of error and value, with a shortlist and the reasons others were set aside.",
      },
      {
        title: "Autonomy levels by workflow",
        body: "A decision for each shortlisted workflow on how far the agent goes alone — draft only, act with approval, act and report, or act alone — and what evidence would justify moving it up a level.",
      },
      {
        title: "Guardrails and permissions design",
        body: "The tools and systems each agent may use, read and write access separated, spending or volume limits, and the actions that always need a person’s confirmation.",
      },
      {
        title: "Human-in-the-loop and escalation rules",
        body: "Where a person reviews, approves or takes over, what the agent passes along when it stops, and who owns the queue it hands work to.",
      },
      {
        title: "Evaluation plan",
        body: "Test cases built from real examples of each workflow, pass thresholds agreed with the process owner, and the live measures — accuracy, escalation rate, cost per run — that decide whether an agent scales or stops.",
      },
    ],
    timeline: [
      {
        phase: "Discover",
        duration: "Weeks 1–2",
        body: "Interviews with process owners, a walk-through of candidate workflows and the systems they touch, and a first pass at scoring.",
      },
      {
        phase: "Design",
        duration: "Weeks 2–4",
        body: "Autonomy levels, guardrails, permissions and escalation rules drafted for the shortlist and reviewed with IT and the process owners.",
      },
      {
        phase: "Plan",
        duration: "Weeks 4–5",
        body: "Evaluation sets and success measures agreed, the build sequence set, and a readout where the written plan is handed over.",
      },
    ],
    goodFit: [
      "Leaders hearing pitches for “agentic” products who need a way to judge them",
      "Operations and support teams with high-volume workflows that cross several systems",
      "Companies that tried a chatbot and now want agents that take actions, with controls",
      "IT and risk owners who need to agree permissions and oversight before a build starts",
    ],
    notFit: [
      "Teams with one well-defined agent use case already — a build is the quicker route",
      "Organisations wanting fully autonomous agents on consequential decisions with no human review",
      "Businesses without repeatable workflows yet, where there is nothing stable to hand over",
    ],
    stack: [
      "Anthropic Claude",
      "OpenAI GPT models",
      "Google Gemini",
      "Microsoft Copilot Studio",
      "LangGraph",
      "Model Context Protocol (MCP)",
      "n8n",
      "Python",
    ],
    engagement:
      "Scoped after a short call, because the number of workflows and systems drives the effort. Many teams start with the AI Readiness Audit ($2,500 small business, $7,500 growth, from $25,000 enterprise), or use hourly advisory at $200 an hour to review a single agent proposal. Agent builds are quoted separately.",
    relatedCases: ["support-automation-with-escalation"],
    relatedPosts: [
      "ai-customer-support-agent-build-vs-buy",
      "how-to-choose-an-ai-consultant",
    ],
    relatedLinks: [
      {
        label: "AI Agents & Chatbots",
        href: "/ai-automation/ai-agents-chatbots",
        blurb: "We build the agents your strategy calls for, with guardrails.",
      },
      {
        label: "AI Governance & Policy",
        href: "/ai-automation/ai-governance-policy",
        blurb:
          "The rules, roles and records for how your organisation uses AI.",
      },
      {
        label: "AI Security & LLM Testing",
        href: "/ai-automation/ai-security-llm-testing",
        blurb:
          "Test LLM apps for prompt injection, data leakage and access gaps.",
      },
    ],
  },

  "ai-automation/ai-data-readiness": {
    h1: "AI Data Readiness: Documents, CRM & Permissions",
    tagline: "Fix the data before the model reads it.",
    intro: [
      "AI data readiness is getting the information an AI system will rely on — documents, knowledge bases, CRM records and the permissions around them — accurate, current, owned and access-controlled before an assistant or retrieval system reads it. It decides whether AI answers are right and whether they reach only the people who should see them.",
      "Many AI projects that disappoint fail here rather than at the model. A help centre with three versions of the returns policy, a shared drive where drafts and signed contracts sit side by side, and a CRM where industry and stage fields are mostly blank will all produce answers that sound confident and are wrong. Retrieval systems and workplace assistants inherit every one of those problems, along with any folder that is shared more widely than it should be.",
      "This engagement produces a source inventory, a prioritised clean-up plan and the rules that keep data usable: who owns each source, how often it is reviewed, which fields are required and how permissions carry through to AI. Your team, ours or both can work through the clean-up; once the data is ready, Motion 8 Agency’s LLM Fine-Tuning & RAG service can build retrieval on top of it. Everything produced is yours.",
    ],
    deliverables: [
      {
        title: "Source inventory",
        body: "Every knowledge source a use case depends on — help centre, wiki, shared drives, CRM, ticketing — with owner, format, freshness, volume and who can access it.",
      },
      {
        title: "Content quality review",
        body: "Duplicates, contradictions, outdated versions and gaps found in the documents that matter, sampled against the questions people actually ask.",
      },
      {
        title: "CRM and structured-data hygiene",
        body: "Field completeness, duplicate records, inconsistent values and missing definitions reviewed for the fields that scoring, enrichment or assistants will rely on, with fixes ranked.",
      },
      {
        title: "Permission mapping",
        body: "How access works today across each source, where it is broader than it should be, and how those rules must carry through to any assistant or retrieval index.",
      },
      {
        title: "Clean-up plan and ownership rules",
        body: "A sequenced plan of fixes with effort against each, named owners for every source, review cadences and the standards new content must meet so it stays AI-ready.",
      },
    ],
    timeline: [
      {
        phase: "Inventory",
        duration: "Week 1",
        body: "Agree the use cases in scope, list the sources each depends on, and confirm owners and access.",
      },
      {
        phase: "Review",
        duration: "Weeks 2–3",
        body: "Sample documents, records and permissions against real questions and workflows, and log the issues by severity.",
      },
      {
        phase: "Plan",
        duration: "Weeks 3–4",
        body: "Clean-up plan, ownership rules and permission fixes agreed with source owners, then a readout to leadership.",
      },
      {
        phase: "Clean-up",
        duration: "From week 4",
        body: "Optional: your team, ours or both work through the plan, with spot checks against the original question set to confirm answers have improved.",
      },
    ],
    goodFit: [
      "Teams planning a knowledge assistant, RAG system or Copilot rollout on top of shared documents",
      "Companies whose AI pilot gave wrong or outdated answers and who want to know why",
      "Revenue teams whose CRM data is too patchy for lead scoring or enrichment to be trusted",
      "IT owners worried that AI will surface files to people who should not see them",
    ],
    notFit: [
      "Large data-warehouse or migration projects, which need a dedicated data-engineering engagement",
      "Teams that have not chosen any AI use case yet — the AI Readiness Audit comes first",
      "Organisations looking for a records-management certification or compliance audit",
    ],
    stack: [
      "SharePoint and OneDrive",
      "Google Drive",
      "Confluence",
      "Notion",
      "HubSpot",
      "Salesforce",
      "Zendesk",
      "Python for data profiling",
    ],
    engagement:
      "Scoped after a short call, because the number of sources and records drives the effort. It often follows, or runs alongside, the AI Readiness Audit ($2,500 small business, $7,500 growth, from $25,000 enterprise); narrower questions can be handled through hourly advisory at $200 an hour. Clean-up work and any retrieval build are quoted separately.",
    relatedCases: ["support-automation-with-escalation"],
    relatedPosts: [
      "rag-vs-fine-tuning",
      "ai-readiness-checklist-small-business",
    ],
    relatedLinks: [
      {
        label: "LLM Fine-Tuning & RAG",
        href: "/ai-automation/llm-fine-tuning-rag",
        blurb: "Connect AI to your documents and data so answers are grounded.",
      },
      {
        label: "Private AI Deployment",
        href: "/ai-automation/private-ai-deployment",
        blurb: "Run models in your own cloud or on-prem, with no data leaving.",
      },
      {
        label: "AI Agent Strategy",
        href: "/ai-automation/ai-agent-strategy",
        blurb:
          "Decide which workflows to hand to agents, and how much autonomy.",
      },
    ],
  },

  "ai-automation/ai-vendor-tool-selection": {
    h1: "AI Vendor Selection: Build vs Buy, Pilots & Cost",
    tagline: "Choose the AI tool on evidence, not the demo.",
    intro: [
      "AI vendor selection is the structured process of deciding whether to build or buy an AI capability, shortlisting tools against your requirements, piloting the leaders on your own data, checking contract and data terms, and comparing total cost of ownership. It replaces a decision made on demos with one made on evidence you can defend.",
      "Build versus buy comes first. Buying wins when a mature product already does the job and your process can bend to fit it; building wins when the workflow is distinctive, the data is sensitive or the per-seat price scales badly with your volume. Often the answer sits in between: a platform you buy, configured or extended for the parts that make your business different. We write that reasoning down for each use case so it can be challenged.",
      "For tools worth buying, we turn requirements into a weighted scorecard, shortlist two or three vendors, and run a time-boxed pilot on real tasks with pass criteria agreed before it starts. Alongside the pilot sits the paperwork many teams skip — where data is stored, whether it trains models, retention, sub-processors, exit terms and price changes at renewal — prepared as questions for your procurement team and counsel. Motion 8 Agency works across vendors rather than for one, and the scorecard shows exactly why the winner won.",
    ],
    deliverables: [
      {
        title: "Build-versus-buy analysis",
        body: "For each use case, the case for buying, building or extending a platform, judged on fit, data sensitivity, volume, internal skills and long-term cost.",
      },
      {
        title: "Requirements and weighted scorecard",
        body: "Functional, security, integration and commercial requirements gathered from the people who will use and support the tool, weighted and agreed before any vendor is contacted.",
      },
      {
        title: "Shortlist and scripted demos",
        body: "A market scan narrowed to two or three credible options, with demos run to your script and your use cases rather than the vendor’s.",
      },
      {
        title: "Structured pilot",
        body: "A time-boxed, side-by-side trial on real tasks and data, scored against pass criteria agreed in advance, with user feedback captured alongside the numbers.",
      },
      {
        title: "Contract and data-terms checklist",
        body: "The questions to settle before signing — data residency, model training, retention, sub-processors, security commitments, exit and renewal terms — prepared for your procurement team and counsel.",
      },
      {
        title: "Total cost of ownership",
        body: "Licences, usage fees, connectors, implementation, training, internal admin time and expected growth modelled over three years for each finalist.",
      },
    ],
    timeline: [
      {
        phase: "Requirements",
        duration: "Weeks 1–2",
        body: "Interviews with users, IT and finance; a build-versus-buy decision for each use case; the scorecard weighted and agreed.",
      },
      {
        phase: "Shortlist",
        duration: "Weeks 2–3",
        body: "Market scan, vendor briefings and scripted demos, narrowed to two or three finalists.",
      },
      {
        phase: "Pilot",
        duration: "Weeks 3–7",
        body: "Side-by-side pilot on real tasks with agreed pass criteria, while contract and data terms are requested from each finalist.",
      },
      {
        phase: "Decide",
        duration: "Weeks 7–8",
        body: "Scored results, a total cost comparison and a written recommendation, ready for procurement and negotiation.",
      },
    ],
    goodFit: [
      "Teams choosing between several AI tools that all claim to do the same thing",
      "Leaders weighing whether to build an AI capability in-house or buy a product",
      "Procurement and IT teams who need a defensible, documented selection for an AI purchase",
      "Companies approaching renewal on an AI tool and wondering whether to switch",
    ],
    notFit: [
      "Decisions already made, where the selection is meant to rubber-stamp a preferred vendor",
      "Buyers needing a legal review of contract terms — we prepare the questions; your counsel advises",
      "Small, low-cost tools where a free trial answers the question faster than a formal process",
    ],
    stack: [
      "ChatGPT Enterprise",
      "Microsoft 365 Copilot",
      "Claude",
      "Google Gemini",
      "Azure OpenAI",
      "Amazon Bedrock",
      "Open-weight models (Llama, Mistral)",
      "n8n",
    ],
    engagement:
      "Scoped after a short call, because the number of use cases, vendors and stakeholders drives the effort. For a single purchase, hourly advisory at $200 an hour to review vendor proposals and data terms is often enough; broader decisions usually start with the AI Readiness Audit ($2,500 small business, $7,500 growth, from $25,000 enterprise). All prices in USD.",
    relatedCases: [],
    relatedPosts: [
      "ai-customer-support-agent-build-vs-buy",
      "how-to-choose-an-ai-consultant",
    ],
    relatedLinks: [
      {
        label: "Free AI ROI calculator",
        href: "/ai-roi-calculator",
        blurb:
          "Estimate hours saved, annual savings and payback for one workflow.",
      },
      {
        label: "Private AI Deployment",
        href: "/ai-automation/private-ai-deployment",
        blurb: "Run models in your own cloud or on-prem, with no data leaving.",
      },
      {
        label: "AI Strategy & Roadmap",
        href: "/ai-automation/ai-strategy-roadmap",
        blurb: "A costed roadmap with owners, budgets and decision gates.",
      },
    ],
  },

  "ai-automation/ai-roi-audit": {
    h1: "AI ROI Audit: Usage, Value & Waste in Your AI Spend",
    tagline: "Find out what your AI spend is actually buying.",
    intro: [
      "An AI ROI audit measures what a company’s existing AI spend returns: which tools and seats are used, what work they change, what they cost in licences, usage fees and staff time, and where money is wasted. It ends with a cut, fix or scale decision for every line, so the next renewal is based on evidence.",
      "AI spend tends to spread before anyone owns it: a Copilot or ChatGPT Enterprise contract here, team subscriptions on expense cards there, API keys on a developer’s account, a pilot that never formally ended. We pull the usage data each platform provides, match it against what you pay, and interview the people who use the tools to find out what has genuinely changed in their work and what has not.",
      "Value is measured honestly, which usually means ranges rather than single numbers: hours returned on specific tasks, quality or speed changes people can show, and costs avoided. Where value cannot be shown, the line becomes a candidate to cut or fix rather than a matter of faith. The free AI ROI calculator on our site gives a rough first estimate; the audit replaces its assumptions with your own invoices, usage data and interviews, and Motion 8 Agency hands over the analysis and a spend tracker so you can repeat the review before each renewal.",
    ],
    deliverables: [
      {
        title: "AI spend inventory",
        body: "Every AI tool, seat, subscription, API account and active project, including those bought on cards outside IT, with owner, cost and renewal date.",
      },
      {
        title: "Usage analysis",
        body: "Active use by tool, team and seat from admin reports and billing data, showing who uses what, how often and for which tasks.",
      },
      {
        title: "Value assessment",
        body: "Interviews and task sampling to estimate hours returned, quality changes and costs avoided, reported as ranges with the evidence behind each.",
      },
      {
        title: "Waste and overlap report",
        body: "Idle seats, duplicate tools doing the same job, oversized plans, unmonitored API usage and pilots still billing after they stopped producing anything.",
      },
      {
        title: "Cut, fix or scale plan",
        body: "A recommendation for every line of spend — the savings from cuts, the fixes that would unlock value, often training or setup, and the cases worth expanding — plus a spend tracker for future reviews.",
      },
    ],
    timeline: [
      {
        phase: "Collect",
        duration: "Week 1",
        body: "Gather contracts, invoices, expense data and admin usage reports, and list every tool and project with an owner.",
      },
      {
        phase: "Measure",
        duration: "Weeks 2–3",
        body: "Analyse usage, interview users and owners, and estimate value and waste line by line.",
      },
      {
        phase: "Recommend",
        duration: "Weeks 3–4",
        body: "The cut, fix or scale plan with costs and savings, walked through with leadership and finance in a readout.",
      },
    ],
    goodFit: [
      "Companies spending on several AI tools, seats or API accounts with no single view of the total",
      "Finance and operations leaders approaching AI renewals who need evidence to cut or expand",
      "Organisations some months into Copilot, ChatGPT Enterprise or Gemini with uneven usage",
      "Boards or owners asking what the AI budget has delivered",
    ],
    notFit: [
      "Companies not yet paying for AI tools — the AI Readiness Audit is the right starting point",
      "Anyone expecting a guaranteed savings figure before the data has been reviewed",
      "Single-tool teams with a handful of seats, where the free calculator will answer the question",
    ],
    stack: [
      "Microsoft 365 admin center",
      "ChatGPT Enterprise admin tools",
      "Google Workspace admin console",
      "OpenAI and Anthropic usage dashboards",
      "Expense and billing exports",
      "Excel or Google Sheets",
      "Python for usage analysis",
    ],
    engagement:
      "Scoped after a short call, because the number of tools, seats and projects drives the effort; companies new to AI usually start with the AI Readiness Audit ($2,500 small business, $7,500 growth, from $25,000 enterprise) instead. A narrow question, such as one renewal decision, can be handled through hourly advisory at $200 an hour.",
    relatedCases: [],
    relatedPosts: ["ai-consulting-cost"],
    relatedLinks: [
      {
        label: "Free AI ROI calculator",
        href: "/ai-roi-calculator",
        blurb:
          "Estimate hours saved, annual savings and payback for one workflow.",
      },
      {
        label: "AI Vendor & Tool Selection",
        href: "/ai-automation/ai-vendor-tool-selection",
        blurb:
          "Build vs buy, shortlists and pilots before you sign a contract.",
      },
      {
        label: "AI Readiness Audit",
        href: "/ai-automation/ai-readiness-audit",
        blurb:
          "A fixed-price review that ends in a ranked, costed AI plan.",
      },
    ],
  },

  "ai-automation/ai-for-sales-marketing": {
    h1: "AI for Sales & Marketing Teams: Research, Content & CRM",
    tagline: "Less admin for revenue teams, more selling.",
    intro: [
      "AI for sales and marketing teams means using AI tools and automations on the research, writing and data work that slows revenue teams down: prospect and account research, content briefs and drafts, CRM enrichment and clean-up, and lead scoring. People keep control of anything a customer sees, and every workflow is measured against the time it used to take.",
      "On the sales side, that usually starts with account research a rep can trust — company news, hiring signals, technology used and past conversations pulled into one brief with sources attached — followed by CRM enrichment and a lead score agreed with the sales team rather than invented by marketing. On the marketing side, it means content operations: briefs built from search and customer data, first drafts, repurposing across channels, and a review step that keeps facts and brand voice in check.",
      "Search is changing too, and AI-assisted content only helps if it is worth citing. Motion 8 Agency’s Digital Marketing team runs SEO and AEO (answer engine optimization) work, so content operations set up here feed the same strategy rather than producing more generic pages. Workflows are built in the tools you already run — HubSpot, Salesforce, Clay, ChatGPT, Claude — and handed over with playbooks your team owns.",
    ],
    deliverables: [
      {
        title: "Revenue workflow review",
        body: "Where reps and marketers lose time — research, data entry, first drafts, reporting — mapped with the people who do the work and ranked by hours and risk.",
      },
      {
        title: "Prospect and account research",
        body: "Research workflows that assemble account briefs from public sources and your CRM history, with every claim linked to its source so reps can check before they use it.",
      },
      {
        title: "Content operations workflow",
        body: "Briefs, outlines, first drafts and repurposing built around your positioning, with a human editing and fact-checking step before anything is published.",
      },
      {
        title: "CRM enrichment and hygiene",
        body: "Automated enrichment of company and contact fields, de-duplication rules and data-entry assists, so records stay usable for scoring and reporting.",
      },
      {
        title: "Lead scoring agreed with sales",
        body: "A scoring model built from closed-won and closed-lost history and signed off by sales, reviewed against outcomes so it is adjusted rather than trusted forever.",
      },
      {
        title: "Playbooks and training",
        body: "Role-based playbooks and hands-on sessions for reps and marketers, covering prompts, output checks and what customer data may go into which tool.",
      },
    ],
    timeline: [
      {
        phase: "Review",
        duration: "Weeks 1–2",
        body: "Interviews with sales and marketing, a look at the CRM and content process, and a ranked list of workflows to change first.",
      },
      {
        phase: "Set up",
        duration: "Weeks 2–5",
        body: "The first two or three workflows built in your existing tools, with review steps and measures agreed.",
      },
      {
        phase: "Train",
        duration: "Weeks 5–6",
        body: "Playbooks handed over and teams trained on the new workflows using their own accounts and content.",
      },
      {
        phase: "Measure",
        duration: "Monthly",
        body: "Time saved, CRM data quality and content output tracked against the baseline, with scoring checked against real outcomes.",
      },
    ],
    goodFit: [
      "B2B sales teams spending hours on account research and CRM updates before every call",
      "Marketing teams that need more content without lowering quality or losing brand voice",
      "Revenue leaders whose lead scoring is not trusted by sales",
      "Companies investing in SEO or AEO that want content operations to support it",
    ],
    notFit: [
      "Teams wanting fully automated outbound at volume with no human review",
      "CRMs with very little closed-deal history, where scoring would be guesswork — fix data capture first",
      "Buyers after a full marketing retainer — our Digital Marketing services cover that separately",
    ],
    stack: [
      "HubSpot",
      "Salesforce",
      "Clay",
      "Apollo",
      "ChatGPT Team and Enterprise",
      "Claude",
      "Zapier and Make",
      "Google Search Console",
    ],
    engagement:
      "Scoped after a short call, because the number of workflows and systems drives the effort. Teams new to AI often start with the AI Readiness Audit ($2,500 small business, $7,500 growth, from $25,000 enterprise), and hands-on training for sales and marketing teams is $2,500 for a half day, $4,500 for a full day or $9,000 for a six-week cohort. Ongoing SEO and AEO work is scoped through Digital Marketing.",
    relatedCases: ["b2b-saas-demand-engine"],
    relatedPosts: [
      "get-cited-by-chatgpt-perplexity",
      "aeo-vs-geo-vs-seo",
      "marketing-automation-stack-by-stage",
    ],
    relatedLinks: [
      {
        label: "Digital Marketing",
        href: "/digital-marketing",
        blurb: "SEO, paid media and content that turn into pipeline.",
      },
      {
        label: "Answer Engine Optimization",
        href: "/digital-marketing/aeo-answer-engine-optimization",
        blurb: "Get cited by ChatGPT, Perplexity, Gemini and AI Overviews.",
      },
      {
        label: "AI Training for Teams",
        href: "/ai-automation/ai-training-for-teams",
        blurb: "Hands-on sessions so your team uses AI tools well and safely.",
      },
    ],
  },
};

/** Keyed "ai-automation/<slug>". */
export const faqs: Record<string, Faq[]> = {
  "ai-automation/copilot-chatgpt-enterprise-rollout": [
    {
      question: "Why aren’t our staff using the Copilot licences we bought?",
      answer:
        "Usually because nobody told them what it is for. Seats are assigned to everyone, a launch email goes out, and people try one vague prompt, get a mediocre answer and stop. Adoption follows when each team has a short list of its own tasks the assistant handles well, examples built from real documents, and a colleague nearby to ask.",
    },
    {
      question:
        "What is oversharing, and why does it matter for a Copilot rollout?",
      answer:
        "Oversharing is content visible to more people than should see it: sites open to the whole company, “anyone with the link” files, old team folders nobody locked down. Copilot respects existing permissions, so anything a user can technically open, including files they never knew they could reach, can turn up in an answer. Fixing the highest-risk sharing before wider rollout is standard practice.",
    },
    {
      question:
        "Does the same approach work for Gemini, ChatGPT Enterprise or Claude?",
      answer:
        "Yes. The platform changes the admin settings, connectors and reporting, but the method is the same: baseline current use, clean up what the assistant can reach, write playbooks for real tasks, train in waves and measure. Organisations running two assistants side by side also get a clearer view of which teams get more from each.",
    },
    {
      question: "Should we give everyone a licence, or start with a pilot?",
      answer:
        "Start with a pilot in most cases. A group of 20 to 50 people across two or three teams, with a champion in each, shows which roles get real value before you pay for every seat. Some roles will use the assistant daily and others barely at all, and that pattern should shape the wider purchase.",
    },
    {
      question: "How do you measure Copilot or ChatGPT adoption?",
      answer:
        "Against a baseline taken before the pilot. We track active use by team from the platform’s admin reports, the specific tasks people now do with the assistant, and short staff surveys on time and quality. We don’t promise a productivity figure; the 90-day review shows where usage is real and where seats could be reassigned.",
    },
    {
      question: "How much training does a Copilot or ChatGPT rollout need?",
      answer:
        "Usually one hands-on session per pilot team plus follow-up through champions. A half-day workshop for up to 20 people ($2,500) suits teams with simple playbooks; a full day ($4,500) suits role-specific workflows; the six-week cohort ($9,000) suits teams that need habits to stick. Sessions are built on each team’s playbook, not generic demos.",
    },
  ],

  "ai-automation/ai-agent-strategy": [
    {
      question:
        "What is the difference between an AI agent, a chatbot and an automation?",
      answer:
        "A chatbot answers; an automation follows fixed rules; an agent decides its next step and takes actions through tools you grant it, such as updating a record or sending an email. That flexibility is what makes agents useful for messy, multi-step work, and also why they need clearer limits, checkpoints and testing than either of the other two.",
    },
    {
      question: "Which workflows are good candidates for AI agents?",
      answer:
        "Frequent, multi-step work that follows a recognisable pattern, uses information the agent can reach, and where mistakes are cheap or easy to catch. Triage, research, drafting, data gathering across systems and first-line support often qualify. Approving payments, legal commitments or anything irreversible usually stays with people, or keeps a mandatory approval step.",
    },
    {
      question: "What are AI agent autonomy levels?",
      answer:
        "They describe how far an agent goes without a person. We use four: draft only, where a person sends; act with approval; act and report, where a person reviews afterwards; and full autonomy for low-risk, well-tested tasks. Each workflow gets a level, plus the evidence that would justify moving it up or down.",
    },
    {
      question: "How do you test an AI agent before it goes live?",
      answer:
        "With an evaluation set built from real examples of the workflow, including awkward and edge cases, scored against pass thresholds the process owner agrees. The agent then runs in shadow or draft mode on live work before it acts. The strategy defines those tests up front, so a build has a defined bar to pass.",
    },
    {
      question: "Do we need an agent strategy if we only plan one agent?",
      answer:
        "Not a full one. For a single, well-defined use case, a short scoping session or a few hours of advisory at $200 an hour is usually enough before a build. The full strategy earns its cost when several teams want agents, they touch shared systems, or IT and risk need one set of rules for all of them.",
    },
    {
      question: "What happens after the agent strategy is finished?",
      answer:
        "You choose the first build. Our Custom AI Agents & Chatbots service can take the top workflow into a scoped build with tool access, escalation and evaluation already defined. The plan is written platform-neutral, with reasoning for each choice, so your own engineers or another provider could deliver it instead.",
    },
  ],

  "ai-automation/ai-data-readiness": [
    {
      question: "What does it mean for data to be AI-ready?",
      answer:
        "AI-ready data is accurate, current, findable and access-controlled. In practice that means one authoritative version of each document, a named owner who keeps it up to date, consistent structure and fields, and permissions that reflect who should actually see it. AI does not fix messy data; it repeats it, quickly and confidently.",
    },
    {
      question: "Do we have to clean all our data before using AI?",
      answer:
        "No. Clean the sources your first use case depends on and leave the rest for later. A support assistant might need the help centre and returns policy in order, not the whole shared drive. Scoping readiness to specific use cases keeps the work proportionate and gets the first project moving sooner.",
    },
    {
      question: "How do permissions carry through to a RAG system?",
      answer:
        "Only if the index is built to enforce them. A retrieval system copies content into a search index, and unless each chunk keeps its source permissions and is filtered at query time, anyone using the assistant can surface it. Permission mapping records who should see each source so the index can enforce the same rules.",
    },
    {
      question: "Why does CRM data quality matter for AI?",
      answer:
        "Lead scoring, enrichment, forecasting and sales assistants all treat CRM fields as fact. Duplicates split a customer’s history, blank industry or stage fields weaken any score, and free-text values that mean the same thing confuse filters. A hygiene review ranks fixes by which AI use cases they unblock.",
    },
    {
      question: "How is this different from the AI Readiness Audit?",
      answer:
        "The audit looks across processes, tools, data and risk to decide where AI fits. Data readiness goes deeper on one layer: the specific documents, records and permissions your chosen use cases depend on, ending in a clean-up plan with owners. Many teams do the audit first, then this for the use cases it prioritises.",
    },
    {
      question: "Can you do the clean-up, or only the plan?",
      answer:
        "Both. You can hand the plan to your own team, or we can consolidate documents, restructure the knowledge base, de-duplicate CRM records and tighten permissions alongside your admins. Once the sources are ready, our LLM Fine-Tuning & RAG team can build retrieval on top, with the clean-up already reflected in the index.",
    },
  ],

  "ai-automation/ai-vendor-tool-selection": [
    {
      question: "Should we build or buy our AI tools?",
      answer:
        "Buy when a mature product already does the job and your process can adapt to it. Build when the workflow is distinctive, the data is too sensitive for a third party, or per-seat pricing scales badly with your volume. Many decisions land in between: buy a platform, then configure or extend the parts that differentiate you.",
    },
    {
      question: "What should we ask an AI vendor about our data?",
      answer:
        "Where it is stored and processed, whether it is used to train or improve models, how long prompts and outputs are retained, which sub-processors handle it, what security certifications cover the service, and how you get everything back if you leave. Ask for answers in the contract or data processing agreement, not only in a sales deck.",
    },
    {
      question: "How do you run a fair AI tool pilot?",
      answer:
        "Same tasks, same data and the same users for every finalist, with pass criteria written down before anyone logs in. We script the test cases from real work, include the awkward ones, score outputs blind where practical, and collect user feedback alongside the numbers. A pilot without agreed criteria tends to crown whichever tool demoed best.",
    },
    {
      question: "What goes into the total cost of an AI tool?",
      answer:
        "More than the seat price. Total cost includes licences, usage or token fees, premium connectors, implementation and integration, training, the internal time to administer it, and how prices change at renewal or as usage grows. We model each finalist over three years, because the cheapest first-year quote is often not the cheapest tool.",
    },
    {
      question: "Do you review AI vendor contracts?",
      answer:
        "Yes, as a business review, not legal advice. We check commercial and data terms against your requirements and flag gaps, vague commitments and points to push back on. Legal interpretation and sign-off stay with your counsel; the aim is to hand them and your procurement team a precise list of issues rather than a general worry.",
    },
    {
      question: "Won’t you just recommend building it yourselves?",
      answer:
        "It shouldn’t, and the scorecard is there so you can check. Build options are scored on the same criteria as products, including total cost and the internal skills needed to run them. When a product you can buy does the job, that is the recommendation, even though it means no build for us.",
    },
  ],

  "ai-automation/ai-roi-audit": [
    {
      question: "How do you measure the return on AI tools we already pay for?",
      answer:
        "Compare the full cost — licences, usage fees, setup and staff time — with value you can evidence: hours returned on specific tasks, faster turnaround, fewer errors or costs avoided. Usage data shows who is active; interviews and task sampling show what changed. Results are given as ranges with their evidence, not one flattering figure.",
    },
    {
      question: "Where does AI spend usually go to waste?",
      answer:
        "In idle or barely used seats, several tools bought by different teams to do the same job, premium plans where a cheaper tier would do, API usage nobody monitors, and pilots that kept billing after they stopped producing anything. Most of it is found by putting invoices, expense data and usage reports side by side.",
    },
    {
      question: "Is the free AI ROI calculator enough?",
      answer:
        "It is a good first estimate. The calculator on our site uses your inputs and general assumptions to give a quick sense of the opportunity. The audit replaces those assumptions with your real invoices, usage data and interviews, and adds what a calculator cannot see: overlap, idle seats and which teams get value.",
    },
    {
      question: "What do we need to provide for an AI ROI audit?",
      answer:
        "Access to the admin usage reports for your AI tools, recent invoices and expense data for AI subscriptions, a list of AI projects and pilots with their owners, and time for short interviews with regular users and a few who stopped. Read-only access or screen-shares are enough; we don’t need production data.",
    },
    {
      question: "Will the audit just tell us to cancel things?",
      answer:
        "No. Cutting idle seats and duplicate tools is part of it, but many weak results have a fix rather than a cancellation: better setup, training for the teams that never got any, or a clearer use case. The plan also names what is working well enough to expand, with the evidence for doing so.",
    },
    {
      question: "How often should we review AI spend?",
      answer:
        "At least before every major renewal, and ideally twice a year while adoption is still settling. Usage patterns shift as tools add features and teams change, so a seat that was idle one quarter may be essential the next, and the reverse. The audit leaves you a simple tracker so later reviews take hours, not weeks.",
    },
  ],

  "ai-automation/ai-for-sales-marketing": [
    {
      question: "How can sales teams use AI without annoying prospects?",
      answer:
        "Use it for preparation, not impersonation. AI is good at assembling account research, summarising past conversations and drafting a first version a rep then makes personal. It is poor at sending unreviewed messages at volume, which is how prospects learn to ignore you. Keep a person on every message a customer reads.",
    },
    {
      question: "Can AI write our marketing content?",
      answer:
        "It can draft it; it shouldn’t publish it. AI speeds up briefs, outlines, first drafts and repurposing, but content that ranks and gets cited needs real expertise, specific examples and checked facts. We build workflows where AI handles the first pass and a named editor owns accuracy, voice and the final call.",
    },
    {
      question: "How does AI lead scoring work?",
      answer:
        "A scoring model learns which attributes and behaviours preceded closed-won deals in your CRM history, then scores new leads on the same signals. It only works with enough clean history, and it should be agreed with sales and checked against real outcomes each quarter. A score sales doesn’t trust will simply be ignored.",
    },
    {
      question: "What is CRM enrichment, and is it worth automating?",
      answer:
        "CRM enrichment fills in missing details on contacts and companies — industry, size, location, role, technology used — from data providers and public sources. Automating it is usually worth it once reps are doing it by hand before calls, provided duplicates are controlled and enriched fields are labelled so people know where each value came from.",
    },
    {
      question: "How does this connect to SEO and AEO?",
      answer:
        "Directly: the content workflows built here follow the same keyword and question research as our Digital Marketing team’s SEO and answer engine optimization work. That matters because answer engines cite pages with clear structure, specific expertise and consistent entity data, so faster publishing only helps when every page is still worth citing.",
    },
    {
      question: "Which AI tools do sales and marketing teams need?",
      answer:
        "Usually fewer than vendors suggest. Many teams get far with a general assistant such as ChatGPT or Claude, the AI features already in their CRM, and one enrichment or research tool such as Clay or Apollo. We recommend additions only when a workflow needs them, and check what overlaps with tools you already pay for.",
    },
  ],
};
