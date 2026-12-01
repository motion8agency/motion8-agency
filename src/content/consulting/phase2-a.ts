import type { Faq } from "@/content/faqs";
import type { Service } from "@/content/pillars";
import type { ServiceDetailMap } from "@/content/service-details/types";

/** Phase 2 AI consulting offers (group a). Wired into the ai-automation pillar in pillars.ts. */
export const services: Service[] = [
  {
    slug: "ai-strategy-roadmap",
    name: "AI Strategy & Roadmap",
    blurb:
      "A costed 12 to 24-month AI plan with owners, budgets and decision gates.",
    metaTitle: "AI Strategy Consulting & Roadmap | Motion 8 Agency",
    metaDescription:
      "AI strategy consulting that ends in a costed roadmap with owners, budgets and decision gates. Mid-market from $12,000; enterprise from $40,000. You own it.",
    h1: "A plan the board can fund and the team can build.",
    lede: "Most AI strategies list ideas. A useful one says which few to fund first, who owns each, what it costs, and the point at which a pilot has to prove itself or stop.",
    includes: [
      "Current-state review of AI use, data, systems and skills",
      "Use-case portfolio scored on value, feasibility and risk",
      "Build, buy or wait decisions with the platform reasoning written down",
      "12 to 24-month roadmap with owners, budgets and decision gates",
    ],
    faqs: [
      {
        question: "Is this for mid-market or enterprise companies?",
        answer:
          "Both. Mid-market engagements cover a handful of departments and run as a focused, fixed-price project. Enterprise engagements span several business units, involve IT, security and legal from the start, and are scoped after a call. Small businesses usually get more from the readiness audit than from a full strategy.",
      },
      {
        question: "Will the roadmap tie us to your team?",
        answer:
          "No. It is written vendor-neutral, with the reasoning behind every platform and build-versus-buy decision, so your own team or any competent provider can deliver it. Our engineers can build pilots if you want them to, but that is a separate decision.",
      },
      {
        question: "How long does a roadmap engagement take?",
        answer:
          "Mid-market strategies usually take six to eight weeks from kickoff to readout. Enterprise timelines depend on the number of business units and how quickly stakeholders are available, and are agreed when we scope the work.",
      },
    ],
  },
  {
    slug: "ai-use-case-workshop",
    name: "AI Use-Case Discovery Workshop",
    blurb:
      "One facilitated day to surface, score and shortlist where AI should go first.",
    metaTitle: "AI Use-Case Discovery Workshop | Motion 8 Agency",
    metaDescription:
      "A one-day AI use-case discovery workshop for leadership and team leads: ideas surfaced, scored and shortlisted. $3,500 small business, $8,000 enterprise.",
    h1: "One day to agree where AI goes first.",
    lede: "Every department has an AI idea and nobody has ranked them. One facilitated day puts leaders and team leads together, scores the ideas against the same criteria and ends with a shortlist people have already agreed to.",
    includes: [
      "Pre-workshop intake of real tasks and existing AI ideas",
      "A facilitated day with leadership and team leads",
      "Ideas scored on value, feasibility, data readiness and risk",
      "Written summary with the shortlist and recommended next steps",
    ],
    faqs: [
      {
        question: "Do we need to prepare anything?",
        answer:
          "A short intake from each team lead listing the tasks that take the most time, plus any AI ideas already circulating. We use it to prepare examples and a draft long-list, so the day is spent deciding rather than brainstorming from scratch.",
      },
      {
        question: "Is the workshop a sales pitch for a build?",
        answer:
          "No. The shortlist often includes ideas best solved by a tool you already pay for, and some that should wait. You are under no obligation to build anything with us afterwards.",
      },
      {
        question: "Can we run it for a single department?",
        answer:
          "Yes. A single-department workshop goes deeper into one team’s work; a cross-functional one finds opportunities that several teams share. We agree the scope when we book the date.",
      },
    ],
  },
  {
    slug: "ai-governance-policy",
    name: "AI Governance & Policy",
    blurb:
      "AI usage policies for small teams and governance frameworks for enterprises.",
    metaTitle: "AI Governance Framework & AI Policy | Motion 8 Agency",
    metaDescription:
      "AI governance framework and AI usage policy services: a $3,000 policy pack for small teams, or a $20,000–$60,000 enterprise framework built with your counsel.",
    h1: "Rules people follow, controls auditors can see.",
    lede: "A policy nobody reads protects nobody. We write AI rules in plain language for staff and back them with the roles, approvals and records your risk and legal teams need.",
    includes: [
      "AI usage policy, approved-tools list and plain-language staff guidance",
      "Roles, approval workflow and intake for new AI use cases",
      "AI system inventory and use-case risk classification",
      "Vendor and model assessment criteria, monitoring and review cycle",
    ],
    faqs: [
      {
        question: "Is the policy legal advice?",
        answer:
          "No. Policies and frameworks are prepared for your legal counsel or HR adviser to review and adopt. We bring the operational and technical detail; legal interpretation stays with your lawyers.",
      },
      {
        question: "Will staff actually follow it?",
        answer:
          "They are more likely to when it is short, specific to the tools they use and explains the reasons behind each rule. We write in plain language, give examples of allowed and disallowed use, and can follow up with team training.",
      },
      {
        question: "Who owns the policy documents?",
        answer:
          "You do. Every policy, framework, template and inventory is delivered in editable form in your own workspace, so your team can update it without us.",
      },
    ],
  },
  {
    slug: "ai-compliance-readiness",
    name: "AI Compliance Readiness",
    blurb:
      "Inventory, documentation and process work for the EU AI Act, GDPR, HIPAA and SOC 2, alongside your counsel.",
    metaTitle: "AI Compliance Readiness: EU AI Act & GDPR | Motion 8 Agency",
    metaDescription:
      "AI compliance readiness for the EU AI Act, GDPR, HIPAA and SOC 2: AI inventory, risk classification and documentation, prepared alongside your legal counsel.",
    h1: "Records your counsel can rely on.",
    lede: "Regulators, auditors and customers increasingly ask what AI you run, on what data and with what oversight. We build the inventory, documentation and processes that answer them, and leave the legal interpretation with your lawyers.",
    includes: [
      "AI system inventory and use-case risk classification for counsel to confirm",
      "Data-flow maps for personal, health and other regulated data",
      "Human-oversight, logging and vendor documentation",
      "Gap list and evidence pack mapped to the obligations your counsel identifies",
    ],
    faqs: [
      {
        question: "Do you replace our lawyers or auditors?",
        answer:
          "No. We work alongside your legal counsel, privacy officer and auditors. They interpret the law, assess compliance and sign off; we produce the inventory, documentation and process changes they rely on.",
      },
      {
        question: "Which frameworks does readiness work cover?",
        answer:
          "The EU AI Act, GDPR and UK GDPR, HIPAA and SOC 2, plus structures such as the NIST AI Risk Management Framework and ISO/IEC 42001 where useful. Which obligations apply to you is for your counsel to determine.",
      },
      {
        question: "Where do we start?",
        answer:
          "Usually with an AI Readiness Audit, which inventories current AI use across tools and teams. Readiness work is then scoped against the obligations your counsel has identified.",
      },
    ],
  },
  {
    slug: "ai-security-llm-testing",
    name: "AI Security & LLM Application Testing",
    blurb:
      "Prompt injection, data leakage and access-control testing for chatbots, RAG systems and agents.",
    metaTitle: "LLM Security Testing & AI Red Teaming | Motion 8 Agency",
    metaDescription:
      "LLM security testing for AI apps and agents: prompt injection, data leakage, access control and red-teaming, with findings and fixes your engineers can act on.",
    h1: "Break it here, not in production.",
    lede: "LLM applications fail in new ways: instructions hidden in a document, data pulled from a source the user should not see, a system prompt talked out of its rules. We test for those deliberately, then help fix what we find.",
    includes: [
      "Threat model of the application, its data sources and its tools",
      "Direct and indirect prompt injection and jailbreak testing",
      "Data leakage, retrieval permission and tool-access testing",
      "Findings report with severity, reproduction steps and fixes, plus a retest",
    ],
    faqs: [
      {
        question: "Do you fix the issues as well?",
        answer:
          "We can. Every finding comes with a recommended fix, and our engineers can implement it in your codebase, or your own team can. A retest confirms which issues are closed.",
      },
      {
        question: "How often should an LLM application be tested?",
        answer:
          "Before launch, after significant changes to prompts, models, tools or data sources, and periodically after that. An automated regression suite catches repeat issues between manual rounds.",
      },
      {
        question: "Can you test a vendor’s AI product we use?",
        answer:
          "Only with the vendor’s permission, because testing a system you do not own needs authorisation. Without it, we review the vendor’s security documentation and your configuration of the product instead.",
      },
    ],
  },
  {
    slug: "private-ai-deployment",
    name: "Private & Self-Hosted AI Deployment",
    blurb:
      "Open-weight models running in your own cloud or data centre, with data kept inside.",
    metaTitle: "Private LLM Deployment & Self-Hosted AI | Motion 8 Agency",
    metaDescription:
      "Private LLM deployment in your cloud, VPC or data centre: open-weight models, retrieval and access controls, with prompts and data kept in your environment.",
    h1: "Your models, your network, your data.",
    lede: "Some data cannot go to a third-party API, whatever the contract says. We deploy open-weight models inside your own cloud account or data centre, so prompts, documents and outputs stay where your other sensitive data already lives.",
    includes: [
      "Open-weight model selection, benchmarked on your own tasks",
      "Deployment in your AWS, Azure or Google Cloud VPC, or on-premises GPU servers",
      "Private retrieval, identity integration and audit logging",
      "Capacity and cost planning, monitoring and a model upgrade path",
    ],
    faqs: [
      {
        question: "Does any data leave our environment?",
        answer:
          "Not by design. The model, the retrieval index, logs and outputs all run in your cloud account or data centre, and every network path is documented so your security team can verify it.",
      },
      {
        question: "Who runs it after launch?",
        answer:
          "Your team, with the runbooks and monitoring we hand over, or us under a managed service. Either way, the infrastructure and model weights stay in your environment.",
      },
      {
        question: "Can it answer questions from our documents?",
        answer:
          "Yes. Private retrieval indexes your documents inside the same environment and respects existing access permissions, so people only get answers drawn from content they can already see.",
      },
    ],
  },
];

const AUDIT_OR_ADVISORY =
  "Most engagements start with the AI Readiness Audit ($2,500 small business, $7,500 growth, from $25,000 enterprise); narrower questions can be handled as hourly advisory at $200 an hour. All prices in USD.";

export const details: ServiceDetailMap = {
  "ai-automation/ai-strategy-roadmap": {
    h1: "AI Strategy Consulting & Roadmap Development",
    tagline: "A plan the board can fund and the team can build.",
    intro: [
      "AI strategy consulting turns a long list of AI ideas into a funded plan: which use cases to pursue first, which platforms to build on, who owns each initiative, what it costs and when a pilot must prove itself. Motion 8 Agency delivers it as a written 12 to 24-month roadmap you own outright.",
      "The work starts from evidence rather than ambition. We review how AI is already used across the business, including the unofficial tools staff have adopted on their own, along with the data, systems, skills and budget each idea depends on. Candidate use cases are scored on value, feasibility, data readiness and risk, and every platform and build-versus-buy decision comes with its reasoning written down, so it can be challenged later.",
      "Each initiative on the roadmap gets an owner, a budget, a baseline and a decision gate where it must show results before it earns more money. Partner James deCrescenzo’s 25-plus years in application design, IT architecture, cloud and cybersecurity mean the plan is checked against architecture and security constraints while it is being written, not after. The roadmap is vendor-neutral: our engineers can build the pilots, but any competent team could deliver it.",
    ],
    deliverables: [
      {
        title: "Current-state assessment",
        body: "How AI is used today, sanctioned and not, plus the data, systems, skills and spend each candidate use case would rely on.",
      },
      {
        title: "Scored use-case portfolio",
        body: "Ideas from across the business scored on value, feasibility, data readiness and risk, with a shortlist to fund, a list to park and the reasoning for each.",
      },
      {
        title: "Business cases for the shortlist",
        body: "Estimated cost, effort, expected benefit and the baseline each use case will be measured against, written so finance can test the assumptions.",
      },
      {
        title: "Platform and build-versus-buy decisions",
        body: "Which tools and platforms to standardise on, what to buy off the shelf, what to build and what to wait on, with the trade-offs recorded.",
      },
      {
        title: "Roadmap with decision gates",
        body: "A 12 to 24-month plan with owners, budgets, dependencies and the points where a pilot must prove itself to scale or be stopped.",
      },
      {
        title: "Leadership readout and board summary",
        body: "A live session with your executive team and a concise summary suitable for a board or investor update.",
      },
    ],
    timeline: [
      {
        phase: "Discover",
        duration: "Weeks 1–3",
        body: "Stakeholder interviews, a review of current AI use, data and systems, and a long-list of candidate use cases. Builds on an existing audit where you have one.",
      },
      {
        phase: "Prioritise",
        duration: "Weeks 3–5",
        body: "Use cases scored and debated with leadership, a shortlist agreed, and platform and build-versus-buy options tested against your architecture and security constraints.",
      },
      {
        phase: "Plan",
        duration: "Weeks 5–7",
        body: "Business cases, owners, budgets and decision gates written up into the roadmap, with dependencies such as data work and training sequenced in.",
      },
      {
        phase: "Readout",
        duration: "Weeks 7–8",
        body: "Executive readout, board summary and handover of every document. Enterprise programmes with several business units are scoped to their own timeline.",
      },
    ],
    goodFit: [
      "Mid-market and enterprise leadership teams asked for an AI plan with numbers behind it",
      "Organisations with several AI experiments running and no agreed priorities between them",
      "Companies about to commit significant budget to an AI platform or vendor",
      "Leaders who want the strategy and the engineers who could build it on one team",
    ],
    notFit: [
      "Small businesses that need a first step rather than a strategy — the $2,500 readiness audit fits better",
      "Teams that have already chosen a single use case and need it built — a pilot is quicker",
      "Anyone wanting a slide deck for a board meeting with no intention of funding the plan",
    ],
    stack: [
      "Microsoft 365 Copilot",
      "ChatGPT Enterprise",
      "Claude",
      "Google Gemini and Vertex AI",
      "Azure OpenAI",
      "Amazon Bedrock",
      "Open-weight models (Llama, Mistral)",
      "Notion and Confluence",
    ],
    engagement:
      "Quoted as a fixed engagement after a short scoping call: $12,000–$30,000 for mid-market organisations and from $40,000 for enterprises, in USD. Remote-first with agreed time-zone overlap, and on-site sessions by arrangement.",
    relatedCases: [],
    relatedPosts: ["ai-consulting-cost", "how-to-choose-an-ai-consultant"],
    relatedLinks: [
      {
        label: "AI Use-Case Discovery Workshop",
        href: "/ai-automation/ai-use-case-workshop",
        blurb:
          "One day to surface, score and shortlist your best AI use cases.",
      },
      {
        label: "AI Readiness Audit",
        href: "/ai-automation/ai-readiness-audit",
        blurb:
          "A fixed-price review that ends in a ranked, costed AI plan.",
      },
      {
        label: "AI Governance & Policy",
        href: "/ai-automation/ai-governance-policy",
        blurb:
          "The rules, roles and records for how your organisation uses AI.",
      },
    ],
    pricing: {
      heading: "AI strategy and roadmap pricing",
      intro:
        "Fixed engagements in USD, priced by the number of business units, systems and use cases in scope.",
      tiers: [
        {
          name: "Mid-market",
          price: "$12,000–$30,000",
          priceFrom: 12000,
          priceTo: 30000,
          unit: "one-off",
          duration: "6–8 weeks",
          bestFor:
            "Companies with several departments and a growing list of AI ideas",
          includes: [
            "Current-state review and scored use cases",
            "Build-versus-buy and platform decisions",
            "Roadmap with owners and decision gates",
          ],
          featured: true,
        },
        {
          name: "Enterprise",
          price: "From $40,000",
          priceFrom: 40000,
          unit: "one-off",
          duration: "Scoped after a call",
          bestFor:
            "Multiple business units, risk owners and a board to satisfy",
          includes: [
            "Portfolio and business cases across units",
            "Architecture and security review built in",
            "Executive readout and board summary",
          ],
        },
      ],
      note: "Small businesses are usually better served by the $2,500 AI Readiness Audit, which already ends in a ranked, costed plan.",
    },
  },

  "ai-automation/ai-use-case-workshop": {
    h1: "AI Use-Case Discovery Workshop for Leadership Teams",
    tagline: "One day to agree where AI goes first.",
    intro: [
      "An AI use-case discovery workshop is a one-day facilitated session in which your leadership and team leads surface AI ideas, score them against shared criteria and agree a shortlist to pursue. It costs $3,500 for small businesses and $8,000 for enterprises, and ends with a written summary you keep.",
      "Before the day, team leads complete a short intake describing the tasks that take the most time and any AI ideas already circulating. We use it to prepare realistic examples of what current tools can and cannot do with work like yours, so the session starts from your processes rather than a blank whiteboard or a vendor demo.",
      "On the day, every idea is scored on the same four criteria — value, feasibility, data readiness and risk — so the loudest proposal does not win by default. Motion 8 Agency facilitates rather than sells: the shortlist often includes ideas best handled by a tool you already pay for, and some that should wait. The written summary records every idea, its score and the recommended next step.",
    ],
    deliverables: [
      {
        title: "Pre-workshop intake",
        body: "A short questionnaire for team leads covering time-consuming tasks, current AI use and ideas, used to build examples and a draft long-list.",
      },
      {
        title: "Facilitated workshop day",
        body: "A grounding in what current AI can and cannot do on work like yours, then structured idea generation by team and function.",
      },
      {
        title: "Scoring and shortlist",
        body: "Each idea scored on value, feasibility, data readiness and risk, with the group agreeing a shortlist and an order of priority.",
      },
      {
        title: "Written summary",
        body: "Every idea raised, its scores and reasoning, the agreed shortlist and a recommended next step for each candidate: audit, pilot, buy a tool or wait.",
      },
    ],
    timeline: [
      {
        phase: "Intake",
        duration: "1–2 weeks before",
        body: "Agree attendees and scope, collect the intake from team leads, and prepare examples and a draft long-list.",
      },
      {
        phase: "Workshop",
        duration: "1 day",
        body: "Grounding session, idea generation by team, scoring against shared criteria and agreement on the shortlist.",
      },
      {
        phase: "Summary",
        duration: "After the workshop",
        body: "Written summary delivered with the shortlist and next steps, followed by a short call to answer questions and agree what happens first.",
      },
    ],
    goodFit: [
      "Leadership teams with plenty of AI ideas and no shared way to choose between them",
      "Organisations where departments are experimenting with AI separately",
      "Companies that want buy-in from team leads before funding a pilot",
      "Enterprises aligning business and IT leaders before a wider strategy or audit",
    ],
    notFit: [
      "Teams that need hard evidence on processes and data before deciding — the readiness audit does that",
      "Organisations that have already agreed their first use case and need it built",
      "Groups that cannot get decision-makers in the room for the day",
    ],
    stack: [
      "ChatGPT Enterprise",
      "Microsoft 365 Copilot",
      "Claude",
      "Google Gemini",
      "Miro or FigJam",
      "Notion and Confluence",
      "Zapier, Make and n8n",
    ],
    engagement:
      "Fixed price in USD: $3,500 for small businesses and $8,000 for enterprises. Delivered remotely by default, with on-site sessions available by arrangement.",
    relatedCases: [],
    relatedPosts: [
      "ai-readiness-checklist-small-business",
      "ai-consulting-cost",
    ],
    relatedLinks: [
      {
        label: "Free AI Readiness Score",
        href: "/ai-readiness-score",
        blurb:
          "Twelve questions, five minutes: see where you stand across six areas.",
      },
      {
        label: "AI Strategy & Roadmap",
        href: "/ai-automation/ai-strategy-roadmap",
        blurb: "A costed roadmap with owners, budgets and decision gates.",
      },
      {
        label: "AI Readiness Audit",
        href: "/ai-automation/ai-readiness-audit",
        blurb:
          "A fixed-price review that ends in a ranked, costed AI plan.",
      },
    ],
    pricing: {
      heading: "AI use-case workshop pricing",
      intro: "One facilitated day, fixed price in USD.",
      tiers: [
        {
          name: "Small Business",
          price: "$3,500",
          priceFrom: 3500,
          unit: "one-off",
          duration: "1 day",
          bestFor: "Owners and team leads agreeing priorities together",
          includes: [
            "Pre-workshop intake",
            "Facilitated day and scored shortlist",
            "Written summary and next steps",
          ],
          featured: true,
        },
        {
          name: "Enterprise",
          price: "$8,000",
          priceFrom: 8000,
          unit: "one-off",
          duration: "1 day",
          bestFor: "Business and IT leaders across several functions",
          includes: [
            "Pre-workshop interviews and intake",
            "Scoring against security and data constraints",
            "Written summary and next steps",
          ],
        },
      ],
      note: "Remote by default; on-site delivery is available by arrangement.",
    },
  },

  "ai-automation/ai-governance-policy": {
    h1: "AI Governance Framework & AI Usage Policy Services",
    tagline: "Rules people follow, controls auditors can see.",
    intro: [
      "An AI governance framework is the set of rules, roles and records that decides how your organisation uses AI: which tools are approved, what data may go into them, who signs off new use cases and how risks are tracked. We deliver it as a $3,000 AI Policy Pack for small businesses or a $20,000–$60,000 enterprise framework.",
      "For small teams, the AI Policy Pack is usually enough: an AI usage policy, an approved-tools list tied to the plans and admin settings you actually have, and plain-language guidance on what data can go into which tool. If you would rather start on your own, the free AI policy template at /ai-policy-template is a sound first draft; the pack tailors it to your tools, data and sector and prepares it for your HR adviser or counsel to review.",
      "Enterprises need the machinery behind the policy: named roles, an intake and approval workflow for new use cases, an inventory of AI systems, risk classification, vendor and model assessment criteria, monitoring and a review cycle. Motion 8 Agency prepares the framework alongside your legal, risk and security teams and can structure it around the NIST AI Risk Management Framework or ISO/IEC 42001. It supports your obligations; it is not legal advice or certification, and every document is yours.",
    ],
    deliverables: [
      {
        title: "AI usage policy",
        body: "Clear rules on acceptable use, prohibited data, output checking and disclosure, written in plain language and specific to your business.",
      },
      {
        title: "Approved-tools list",
        body: "Which AI tools staff may use, on which plans and with which settings, plus the process for requesting a new one.",
      },
      {
        title: "Staff guidance",
        body: "Short, example-led guidance on what data can go into which tool and how to check AI output before it reaches a customer.",
      },
      {
        title: "Roles and approval workflow",
        body: "Who owns AI risk, who approves new use cases and vendors, and the intake form and criteria they use to decide.",
      },
      {
        title: "AI inventory and risk classification",
        body: "A register of AI systems built, bought and used, each classified by risk, with owners, data sources and required controls recorded.",
      },
      {
        title: "Monitoring and review cycle",
        body: "What is monitored for each system, how incidents are reported, and when the policy, inventory and classifications are reviewed.",
      },
    ],
    timeline: [
      {
        phase: "Discover",
        duration: "Week 1 (pack) / Weeks 1–3 (framework)",
        body: "Review current AI use, tools, data and existing policies, and interview the people who will own and follow the rules.",
      },
      {
        phase: "Draft",
        duration: "Weeks 2–3 / Weeks 3–8",
        body: "Policy, tools list and guidance drafted with you; for enterprises, roles, workflow, inventory and risk classification built with legal, risk and security.",
      },
      {
        phase: "Adopt",
        duration: "After sign-off",
        body: "Documents finalised after your counsel’s or HR adviser’s review, communicated to staff, and tool settings aligned with the approved list.",
      },
      {
        phase: "Review",
        duration: "Every 6 months or on change",
        body: "Policy, inventory and classifications revisited when tools, vendor terms or regulation change, by your owner or with our support.",
      },
    ],
    goodFit: [
      "Small businesses whose staff already use ChatGPT, Copilot or Gemini with no written rules",
      "Enterprises where AI adoption is spreading across business units faster than oversight",
      "Organisations answering customer or procurement questions about how they govern AI",
      "Risk, legal and IT leaders who need a shared operating model for AI decisions",
    ],
    notFit: [
      "Anyone wanting the policy to serve as legal advice — it is prepared for your counsel to review",
      "Organisations needing regulation-by-regulation readiness work — AI Compliance Readiness covers that",
      "Teams looking for a certificate rather than a working set of rules and records",
    ],
    stack: [
      "Microsoft 365 Copilot",
      "Google Gemini for Workspace",
      "ChatGPT Enterprise",
      "Claude",
      "Microsoft Purview",
      "Jira",
      "Notion and Confluence",
      "SharePoint",
    ],
    engagement:
      "The AI Policy Pack is fixed-price. Enterprise frameworks are scoped after a call and quoted as fixed engagements within the published range. All prices in USD.",
    relatedCases: [],
    relatedPosts: [
      "ai-readiness-checklist-small-business",
      "how-to-choose-an-ai-consultant",
    ],
    relatedLinks: [
      {
        label: "Free AI policy template",
        href: "/ai-policy-template",
        blurb: "A ready-to-adapt AI acceptable use policy for your team.",
      },
      {
        label: "AI Compliance Readiness",
        href: "/ai-automation/ai-compliance-readiness",
        blurb:
          "Inventory and documentation for the EU AI Act, GDPR and HIPAA, alongside your counsel.",
      },
      {
        label: "AI Training for Teams",
        href: "/ai-automation/ai-training-for-teams",
        blurb: "Hands-on sessions so your team uses AI tools well and safely.",
      },
    ],
    pricing: {
      heading: "AI governance and policy pricing",
      intro:
        "Two scopes in USD: a policy pack for small teams and a full framework for enterprises.",
      tiers: [
        {
          name: "AI Policy Pack",
          price: "$3,000",
          priceFrom: 3000,
          unit: "one-off",
          bestFor: "Small businesses already using AI tools without rules",
          includes: [
            "AI usage policy",
            "Approved-tools list",
            "Plain-language staff guidance",
          ],
          featured: true,
        },
        {
          name: "AI Governance Framework",
          price: "$20,000–$60,000",
          priceFrom: 20000,
          priceTo: 60000,
          unit: "one-off",
          duration: "Scoped after a call",
          bestFor:
            "Enterprises scaling AI under regulatory and customer scrutiny",
          includes: [
            "Roles, approval workflow and intake",
            "AI system inventory and risk classification",
            "Prepared alongside your legal counsel",
          ],
        },
      ],
      note: "Want to start on your own? The free AI policy template at /ai-policy-template is a working first draft for small teams.",
    },
  },

  "ai-automation/ai-compliance-readiness": {
    h1: "AI Compliance Readiness for the EU AI Act, GDPR & HIPAA",
    tagline: "Records your counsel can rely on.",
    intro: [
      "AI compliance readiness is the inventory, documentation and process work that helps your organisation prepare for its obligations under the EU AI Act, GDPR, HIPAA or a SOC 2 audit where AI is involved. Motion 8 Agency does it alongside your legal counsel: we build the records and controls, while legal interpretation and sign-off stay with your lawyers.",
      "Most organisations cannot yet answer the basic questions a regulator, auditor or enterprise customer will ask: which AI systems do you build, buy and use, what data flows through them, who oversees them and what the vendor terms say. Readiness work answers those questions with evidence. We build an AI system inventory, draft a risk classification of each use case for counsel to confirm, map personal and regulated data through prompts, retrieval, logs and model providers, and document human oversight, logging and vendor arrangements.",
      "The output is organised around the obligations your counsel identifies, whether that is EU AI Act risk categories, a data protection impact assessment under GDPR, HIPAA safeguards for protected health information or SOC 2 controls. Partner James deCrescenzo’s background in IT architecture, cloud and cybersecurity shapes the technical controls. We do not provide legal advice, certify systems or issue audit reports; we give the people who do better material to work from.",
    ],
    deliverables: [
      {
        title: "AI system inventory",
        body: "A register of AI systems you build, buy and use, including AI features inside existing software, with owners, purpose, users and data sources.",
      },
      {
        title: "Use-case risk classification",
        body: "Each use case described and provisionally classified against the frameworks in scope, such as EU AI Act risk categories, for your counsel to confirm.",
      },
      {
        title: "Data-flow maps",
        body: "Where personal, health or other regulated data enters prompts, retrieval indexes, logs and model providers, and where it is stored and for how long.",
      },
      {
        title: "Controls documentation",
        body: "Human oversight, access control, logging, incident handling and vendor terms written up so they can be evidenced, not just described.",
      },
      {
        title: "Gap list and evidence pack",
        body: "Gaps against the obligations your counsel has identified, each with an owner and a fix, plus the evidence organised for counsel and auditors.",
      },
    ],
    timeline: [
      {
        phase: "Scope",
        duration: "Week 1",
        body: "Agree with your counsel which frameworks and jurisdictions are in scope, who owns what, and what evidence already exists.",
      },
      {
        phase: "Inventory",
        duration: "Weeks 2–4",
        body: "Build the AI system inventory, trace data flows and collect vendor terms, settings and existing controls.",
      },
      {
        phase: "Document",
        duration: "Weeks 4–8",
        body: "Draft risk classifications and controls documentation, identify gaps and agree owners and fixes with your teams and counsel.",
      },
      {
        phase: "Maintain",
        duration: "Ongoing",
        body: "Keep the inventory and records current as systems, vendors and obligations change, through your owner or with our support.",
      },
    ],
    goodFit: [
      "Companies selling into the EU, or whose AI output is used there, that need to understand their AI Act exposure",
      "Healthcare, financial services and other regulated organisations bringing AI into existing processes",
      "SaaS companies preparing AI features for SOC 2 scope or enterprise security reviews",
      "Legal and compliance teams who need technical facts about AI systems they cannot gather themselves",
    ],
    notFit: [
      "Organisations seeking a legal opinion on whether they comply — that comes from your counsel",
      "Anyone wanting a certificate or audit report — those come from accredited bodies and independent auditors",
      "Teams wanting paperwork without changing how AI is actually used and controlled",
    ],
    stack: [
      "Microsoft Purview",
      "Vanta or Drata",
      "Jira",
      "Notion and Confluence",
      "SharePoint",
      "AWS, Azure and Google Cloud logging",
      "Python for data-flow discovery",
    ],
    engagement: `Scoped after a short call, because the number of AI systems, jurisdictions and frameworks in play drives the effort. ${AUDIT_OR_ADVISORY} Legal advice and certification are not included.`,
    relatedCases: [],
    relatedPosts: [],
    relatedLinks: [
      {
        label: "AI Governance & Policy",
        href: "/ai-automation/ai-governance-policy",
        blurb:
          "The rules, roles and records for how your organisation uses AI.",
      },
      {
        label: "Free AI policy template",
        href: "/ai-policy-template",
        blurb: "A ready-to-adapt AI acceptable use policy for your team.",
      },
      {
        label: "AI Security & LLM Testing",
        href: "/ai-automation/ai-security-llm-testing",
        blurb:
          "Test LLM apps for prompt injection, data leakage and access gaps.",
      },
    ],
  },

  "ai-automation/ai-security-llm-testing": {
    h1: "LLM Security Testing & AI Red Teaming Services",
    tagline: "Break it here, not in production.",
    intro: [
      "LLM security testing checks whether an AI application can be manipulated into doing something it should not: following injected instructions, revealing data, calling tools beyond its permissions or bypassing its own guardrails. We red-team chatbots, RAG systems and agents against those attacks, then report each finding with severity, evidence and a practical fix.",
      "Language models blur the line between data and instructions, which is why conventional security testing misses much of the risk. An email, web page or uploaded file can carry instructions the model follows; a retrieval system can return documents the user was never meant to see; an agent can be talked into a tool call with real consequences. We start with a threat model of your application, its data sources and its tools, then test against it using the OWASP Top 10 for LLM Applications and MITRE ATLAS as reference points.",
      "Motion 8 Agency’s engineers build LLM applications as well as test them, so findings come with fixes that fit how these systems are actually built. Partner James deCrescenzo brings more than 25 years in application design, IT architecture, cloud and cybersecurity to the threat modelling and remediation advice. Testing runs only on systems you own or are authorised to test, under written rules of engagement, and successful attacks can become a regression suite that runs on every change.",
    ],
    deliverables: [
      {
        title: "Threat model",
        body: "The application’s users, data sources, tools and trust boundaries mapped, with the attacks that matter most for your use case ranked first.",
      },
      {
        title: "Prompt injection and jailbreak testing",
        body: "Direct and indirect injection through user input, documents, web content and tool responses, plus attempts to extract system prompts or bypass rules.",
      },
      {
        title: "Data leakage and access-control testing",
        body: "Checks for leakage of personal data, secrets and other users’ content, and for retrieval that ignores document-level permissions.",
      },
      {
        title: "Agent and tool-use testing",
        body: "Whether manipulated input can trigger tool calls, escalate permissions or take destructive actions without confirmation.",
      },
      {
        title: "Findings report and retest",
        body: "Each issue ranked by severity with reproduction steps, evidence and a recommended fix, an executive summary, and a retest once fixes are in.",
      },
      {
        title: "Automated regression suite",
        body: "Successful attacks turned into automated tests that run on every prompt, model or data-source change.",
      },
    ],
    timeline: [
      {
        phase: "Scope",
        duration: "Week 1",
        body: "Agree rules of engagement, test environment and accounts, and build the threat model from architecture walkthroughs.",
      },
      {
        phase: "Test",
        duration: "Weeks 2–3",
        body: "Manual and automated attacks across injection, leakage, access control and tool use, logged with evidence as they are found.",
      },
      {
        phase: "Report",
        duration: "Weeks 3–4",
        body: "Findings report and readout with your engineering and security leads, with fixes prioritised by severity.",
      },
      {
        phase: "Retest",
        duration: "After fixes",
        body: "Retest of each finding, and the regression suite handed over so the same attacks keep running.",
      },
    ],
    goodFit: [
      "Teams about to launch a customer-facing chatbot, RAG assistant or AI agent",
      "Products where an LLM can read sensitive data or call tools that change records",
      "Security teams who need specialist help with the model layer of an application",
      "Companies answering enterprise customer security questionnaires about their AI features",
    ],
    notFit: [
      "Organisations needing an accredited infrastructure penetration test for a compliance requirement — we focus on the LLM layer and can work alongside that provider",
      "Testing of systems you do not own or have no authorisation to test",
      "Teams wanting a pass certificate rather than findings to fix",
    ],
    stack: [
      "OWASP Top 10 for LLM Applications",
      "MITRE ATLAS",
      "garak",
      "PyRIT",
      "promptfoo",
      "Burp Suite",
      "Python",
      "LangSmith or Langfuse traces",
    ],
    engagement: `Scoped after a short call, because the number of applications, tools and data sources drives the effort. ${AUDIT_OR_ADVISORY}`,
    relatedCases: ["support-automation-with-escalation"],
    relatedPosts: [],
    relatedLinks: [
      {
        label: "Private AI Deployment",
        href: "/ai-automation/private-ai-deployment",
        blurb: "Run models in your own cloud or on-prem, with no data leaving.",
      },
      {
        label: "AI Governance & Policy",
        href: "/ai-automation/ai-governance-policy",
        blurb:
          "The rules, roles and records for how your organisation uses AI.",
      },
      {
        label: "AI Agents & Chatbots",
        href: "/ai-automation/ai-agents-chatbots",
        blurb: "We build the agents your strategy calls for, with guardrails.",
      },
    ],
  },

  "ai-automation/private-ai-deployment": {
    h1: "Private LLM Deployment & Self-Hosted AI Services",
    tagline: "Your models, your network, your data.",
    intro: [
      "Private LLM deployment means running AI models inside infrastructure you control — your own cloud account, VPC or data centre — so prompts, documents and outputs never pass through a third-party model provider. We deploy open-weight models with private retrieval, identity integration and monitoring, sized and costed for your workload.",
      "It suits organisations whose contracts, regulators or own risk appetite rule out sending sensitive data to an external API, and those that want fixed infrastructure costs or full control over model versions. The trade-offs are real: leading hosted models are often stronger on the hardest reasoning tasks, and you take on GPU capacity, patching and upgrades. We benchmark candidate open-weight models on your own tasks and model the cost against an API before recommending either route, and sometimes the answer is a managed service in your region with private networking instead.",
      "Motion 8 Agency builds deployments in AWS, Azure or Google Cloud, or on your own GPU servers, including isolated and air-gapped networks. Retrieval indexes stay in the same environment and respect existing document permissions, access runs through your identity provider, and every network path is documented for your security team. Infrastructure code, configuration and runbooks are yours, and the model licence for each candidate is checked against your use case before anything goes live.",
    ],
    deliverables: [
      {
        title: "Model selection and benchmarking",
        body: "Candidate open-weight models tested on your real tasks for quality, latency and cost, with licence terms checked against your use case.",
      },
      {
        title: "Private deployment",
        body: "Model serving in your cloud VPC or data centre, defined as infrastructure code, with no outbound path to third-party model providers.",
      },
      {
        title: "Private retrieval",
        body: "Document indexing and search inside the same environment, respecting existing permissions so answers only draw on content a user can already see.",
      },
      {
        title: "Identity, logging and network controls",
        body: "Access through your identity provider, audit logs of usage, and documented network paths your security team can verify.",
      },
      {
        title: "Capacity, cost and monitoring",
        body: "GPU sizing for your traffic, cost projections against an API alternative, and monitoring for latency, errors, usage and quality.",
      },
      {
        title: "Runbooks and upgrade path",
        body: "Operating procedures for scaling, patching and swapping in newer models, so your team can run it without us.",
      },
    ],
    timeline: [
      {
        phase: "Assess",
        duration: "Weeks 1–2",
        body: "Agree data constraints and use cases, benchmark candidate models on your tasks, and compare self-hosted, managed and API costs.",
      },
      {
        phase: "Design",
        duration: "Weeks 2–3",
        body: "Reference architecture for serving, retrieval, identity, logging and networking, reviewed with your infrastructure and security teams.",
      },
      {
        phase: "Deploy",
        duration: "Weeks 3–8",
        body: "Infrastructure built as code, model and retrieval deployed for one use case, and quality measured before more are added. Air-gapped builds take longer.",
      },
      {
        phase: "Operate",
        duration: "Monthly",
        body: "Usage, latency, cost and quality reviewed, with model upgrades tested against your benchmark before they replace the version in production.",
      },
    ],
    goodFit: [
      "Organisations whose contracts or regulators rule out sending certain data to external AI providers",
      "Healthcare, legal, financial and public-sector teams handling highly sensitive documents",
      "Companies with steady, high-volume AI workloads where fixed infrastructure costs may beat per-token pricing",
      "Teams that need full control over model versions, availability and data retention",
    ],
    notFit: [
      "Light or occasional AI use, where an enterprise API tier is cheaper and simpler",
      "Use cases that depend on the very strongest reasoning models, which are only available as hosted services",
      "Teams without anyone to own the infrastructure and no appetite for a managed service",
    ],
    stack: [
      "vLLM",
      "Hugging Face TGI",
      "Open-weight models (Llama, Mistral, Qwen, Gemma)",
      "Kubernetes",
      "Terraform",
      "pgvector",
      "AWS, Azure or Google Cloud",
      "NVIDIA GPUs",
    ],
    engagement: `Scoped after a short call, because model size, traffic and network constraints drive the effort and the infrastructure cost. ${AUDIT_OR_ADVISORY}`,
    relatedCases: [],
    relatedPosts: ["rag-vs-fine-tuning"],
    relatedLinks: [
      {
        label: "AI Security & LLM Testing",
        href: "/ai-automation/ai-security-llm-testing",
        blurb:
          "Test LLM apps for prompt injection, data leakage and access gaps.",
      },
      {
        label: "LLM Fine-Tuning & RAG",
        href: "/ai-automation/llm-fine-tuning-rag",
        blurb: "Connect AI to your documents and data so answers are grounded.",
      },
      {
        label: "AI Data Readiness",
        href: "/ai-automation/ai-data-readiness",
        blurb: "Get documents, CRM and permissions ready for AI to use.",
      },
    ],
  },
};

/** Keyed "ai-automation/<slug>". */
export const faqs: Record<string, Faq[]> = {
  "ai-automation/ai-strategy-roadmap": [
    {
      question: "What is included in an AI strategy and roadmap?",
      answer:
        "A current-state assessment, a scored portfolio of use cases, business cases for the shortlist, platform and build-versus-buy decisions, and a 12 to 24-month roadmap with owners, budgets and decision gates. You also get a leadership readout and a board-ready summary. Every document is written so your own team or another provider could deliver it.",
    },
    {
      question: "How much does an AI strategy engagement cost?",
      answer:
        "Mid-market strategy and roadmap work costs $12,000 to $30,000, depending on the number of departments, systems and use cases in scope. Enterprise engagements start from $40,000 and are scoped after a call. All prices are in USD and quoted as fixed engagements, so the price is agreed before any work starts.",
    },
    {
      question: "Do we need an AI readiness audit before the strategy?",
      answer:
        "Not necessarily. If you have had an audit, the strategy builds on its findings. If not, a shorter discovery phase is built into the strategy scope so recommendations rest on your real processes and data. Small businesses are usually better served by the $2,500 audit on its own, which already ends in a ranked, costed plan.",
    },
    {
      question: "How is an AI roadmap different from an IT roadmap?",
      answer:
        "An AI roadmap carries more uncertainty, so it is built around decision gates rather than fixed delivery dates. Each use case has a baseline, a success measure and a point where it must show results to earn more budget. It also covers things IT roadmaps often skip, such as model risk, staff adoption and changing vendor terms.",
    },
    {
      question: "How often should an AI strategy be updated?",
      answer:
        "Review it at least quarterly and revise it when something material changes: a pilot succeeds or fails, a major vendor changes pricing or terms, or regulation shifts. Models and tools move quickly, so the roadmap fixes priorities and decision rules rather than locking in specific products for two years. Named owners and gates keep those reviews short.",
    },
    {
      question: "Who from our side needs to be involved?",
      answer:
        "An executive sponsor who can make funding decisions, leaders from the business units in scope, and representatives from IT, security, data and finance. Legal or compliance join where regulated data or customer-facing AI is involved. Most people give a few hours across interviews and workshops; the sponsor also joins the prioritisation session and the final readout.",
    },
  ],
  "ai-automation/ai-use-case-workshop": [
    {
      question: "What happens during an AI use-case discovery workshop?",
      answer:
        "The day opens with what current AI tools can and cannot do on work like yours, then teams surface ideas from their own processes. Each idea is scored on value, feasibility, data readiness and risk, and the group agrees a shortlist. The pre-workshop intake means the session starts from real tasks rather than a blank whiteboard.",
    },
    {
      question:
        "What is the difference between the $3,500 and $8,000 workshops?",
      answer:
        "Depth of preparation and the number of stakeholders. The $3,500 small business workshop brings owners and team leads together around one or two core teams. The $8,000 enterprise workshop involves business and IT leaders across functions, adds pre-workshop interviews, and scores ideas against your security and data constraints as well as their value.",
    },
    {
      question: "Should we book a workshop or an AI readiness audit?",
      answer:
        "Choose the workshop when leadership needs to agree priorities quickly and the people in the room know the processes well. Choose the audit when you need evidence: interviews with the people doing the work, a review of tools and data, and costed estimates. Many organisations run the workshop first, then audit the top two or three ideas.",
    },
    {
      question: "Which people should be in the room?",
      answer:
        "Decision-makers who can fund or sponsor a use case, plus the team leads who know where time actually goes. Someone from IT or operations should attend so feasibility is judged realistically, and legal or compliance can join the risk scoring if regulated data is involved. A mix of seniority produces better ideas than a leadership-only room.",
    },
    {
      question: "Can the workshop run remotely?",
      answer:
        "Yes. Remote delivery is the default, run as a series of live sessions across the day with a shared online board for capturing and scoring ideas. On-site delivery is available by arrangement for teams that prefer to be in a room together. Either way, the intake, scoring criteria and written summary are the same.",
    },
    {
      question: "What do we receive after the workshop?",
      answer:
        "A written summary of every idea raised, the scores and reasoning behind them, the agreed shortlist, and a recommended next step for each top candidate, whether that is an audit, a pilot, buying a tool or waiting. It is yours to circulate internally and act on with any team, including your own.",
    },
  ],
  "ai-automation/ai-governance-policy": [
    {
      question:
        "What is the difference between an AI policy and an AI governance framework?",
      answer:
        "An AI policy tells staff what they may and may not do with AI tools. A governance framework adds the machinery behind it: named roles, an approval workflow for new use cases, an inventory of AI systems, risk classification, vendor assessment and monitoring. Small businesses usually need the policy; larger organisations need both.",
    },
    {
      question: "What is in the $3,000 AI Policy Pack?",
      answer:
        "An AI usage policy written for your business, an approved-tools list stating the plan or settings each tool must use, and plain-language staff guidance on what data can go into which tool. It is sized for small teams, drafted with your input and ready for your HR adviser or counsel to review before you adopt it.",
    },
    {
      question: "Can we start with a free AI policy template instead?",
      answer:
        "Yes. The free AI policy template at /ai-policy-template is a sound first draft for a small team. The Policy Pack goes further: it is tailored to your tools, data and sector, matched to the admin settings you actually have, and comes with staff guidance, so it reflects how your business works rather than a generic organisation.",
    },
    {
      question: "What does an enterprise AI governance framework cost?",
      answer:
        "$20,000 to $60,000 in USD, depending on the number of business units, AI systems and regulatory regimes in scope, and how much existing policy and risk process we can build on. It is scoped after a call and quoted as a fixed engagement, prepared alongside your legal, risk and security teams.",
    },
    {
      question: "Can the framework follow NIST AI RMF or ISO/IEC 42001?",
      answer:
        "Yes. It can be structured around either, or around your existing risk framework, so AI governance fits processes your auditors already understand and gaps are easier to spot. Following a framework’s structure is not certification, though: ISO/IEC 42001 certificates are issued by accredited certification bodies, and we do not provide them.",
    },
    {
      question: "Who should own AI governance in our organisation?",
      answer:
        "One named executive with authority across IT, risk and the business, often a CIO, COO, CISO or head of data, backed by a small group that approves new use cases. They run intake for new tools, keep the AI inventory current and trigger policy reviews when tools, vendor terms or regulation change. A fractional Chief AI Officer can fill the role if nobody internally can.",
    },
  ],
  "ai-automation/ai-compliance-readiness": [
    {
      question: "Does the EU AI Act apply to companies outside the EU?",
      answer:
        "It can. The Act reaches providers that place AI systems on the EU market and, in some cases, organisations outside the EU whose AI output is used there, so many US, UK and other companies have systems in scope. Whether and how it applies to you is a legal question for your counsel; we build the inventory they need to answer it.",
    },
    {
      question: "What does AI compliance readiness work actually produce?",
      answer:
        "An inventory of the AI systems you build, buy and use; a risk classification of each use case for counsel to confirm; data-flow maps showing where personal or regulated data goes; documentation of human oversight, logging and vendor terms; and a gap list with owners. It is evidence and process, organised so your lawyers and auditors can work from it.",
    },
    {
      question: "Can you make us compliant or certify our AI systems?",
      answer:
        "No. Compliance is assessed by your legal counsel and regulators and, for SOC 2 or ISO standards, by independent auditors and certification bodies. We do the groundwork those people rely on: inventories, documentation, controls and process changes. That gives them better material to work from, but we never present it as legal advice or certification.",
    },
    {
      question: "How do AI tools fit into a SOC 2 audit?",
      answer:
        "AI systems sit inside the same controls as the rest of your environment: access management, change management, vendor management, logging and incident response. Readiness work brings AI tools and model providers into those controls and records, so your auditor sees them in scope rather than discovering them. The SOC 2 report itself comes from an independent CPA firm.",
    },
    {
      question: "What changes when AI touches HIPAA-regulated data?",
      answer:
        "Protected health information needs the same safeguards inside an AI workflow as anywhere else. Readiness work traces where PHI could reach prompts, logs or model providers, checks whether each vendor handling it offers a business associate agreement, and documents access controls and minimum-necessary handling. Your privacy officer and counsel decide what is acceptable; we provide the facts.",
    },
    {
      question: "How does GDPR affect AI projects?",
      answer:
        "GDPR principles such as lawful basis, data minimisation, transparency and data subject rights apply to personal data used in prompts, retrieval or training. Readiness work maps that data, documents processing purposes and vendors, and prepares the factual inputs your data protection officer needs for a data protection impact assessment. Legal conclusions remain with your DPO and counsel.",
    },
  ],
  "ai-automation/ai-security-llm-testing": [
    {
      question: "What is prompt injection?",
      answer:
        "Prompt injection is an attack in which text supplied to a language model overrides the instructions its developers gave it. Direct injection comes from the user; indirect injection hides instructions in content the model reads, such as a web page, email or uploaded document. It tops the OWASP Top 10 for LLM Applications and has no complete fix, only layered defences.",
    },
    {
      question: "What do you test in an LLM application?",
      answer:
        "Direct and indirect prompt injection, jailbreaks of system rules, leakage of system prompts, personal data or other users’ content, retrieval that ignores document permissions, tool or API calls beyond the intended scope, unsafe handling of model output in downstream systems, and cost or denial-of-service abuse. Scope is agreed against a threat model of your specific application first.",
    },
    {
      question:
        "How is LLM testing different from a standard penetration test?",
      answer:
        "A penetration test targets networks, infrastructure and conventional application flaws. LLM testing targets the model layer: what the model can be persuaded to do with the data and tools it has. Most AI applications need both. We focus on the LLM layer and can coordinate with your existing penetration-testing provider so findings are neither duplicated nor missed.",
    },
    {
      question: "Can you test an AI agent that takes actions?",
      answer:
        "Yes, and agents need it most, because a manipulated agent can act rather than just answer. We test whether injected content can trigger tool calls, whether permissions are scoped to the user rather than the agent, and whether destructive actions require confirmation. Testing runs in a staging environment with test accounts, not against live customer data.",
    },
    {
      question: "What is in the findings report?",
      answer:
        "Each issue ranked by severity, with reproduction steps, evidence and a recommended fix, plus an executive summary for leadership. Where useful, the successful attacks become an automated regression suite that runs on every prompt or model change. After your team or ours fixes the issues, a retest confirms what is closed and what remains open.",
    },
    {
      question: "Who carries out the testing?",
      answer:
        "Engineers who build LLM applications, working with partner James deCrescenzo, who has more than 25 years in application design, IT architecture, cloud and cybersecurity. Testing happens only on systems you own or are authorised to test, under written rules of engagement agreed before any attack is run, and all findings and test assets belong to you.",
    },
  ],
  "ai-automation/private-ai-deployment": [
    {
      question:
        "Is a self-hosted open-weight model as capable as GPT or Claude?",
      answer:
        "For many focused tasks, such as classification, extraction, summarisation and retrieval-grounded answers, current open-weight models perform well. For the hardest reasoning and long, complex tasks, leading hosted models are often stronger. We benchmark candidate models on your own tasks before recommending one, so the trade-off is measured rather than assumed.",
    },
    {
      question: "What infrastructure does a private LLM need?",
      answer:
        "GPU capacity sized to the model and your traffic: a smaller model can run on a single GPU, while larger models need several GPUs or quantisation. That can be GPU instances in your own AWS, Azure or Google Cloud account, or servers in your data centre. Capacity is modelled during scoping, alongside storage, networking and monitoring.",
    },
    {
      question: "Is self-hosting cheaper than using an AI API?",
      answer:
        "Sometimes. APIs charge per token, so cost scales with use; self-hosting means paying for GPU capacity whether it is busy or idle, plus the engineering time to run it. Steady, high volumes can favour self-hosting, while light or spiky use usually favours an API. We model both for your expected workload before you commit.",
    },
    {
      question: "Can a private AI deployment run fully offline?",
      answer:
        "Yes. Open-weight models can run in an isolated or air-gapped network with no outbound internet access, provided model weights, dependencies and updates are brought in through your controlled process. That adds operational work around patching and model upgrades, so we plan the process with your infrastructure and security teams from the start.",
    },
    {
      question:
        "Is there a middle ground between public APIs and full self-hosting?",
      answer:
        "Yes. Managed services such as Azure OpenAI, Amazon Bedrock and Google Vertex AI can run in your chosen region with private networking, and their enterprise terms exclude your data from model training. That keeps traffic off the public internet without you operating GPUs. Full self-hosting fits when data must not leave your own infrastructure at all.",
    },
    {
      question: "Which open-weight models can we use commercially?",
      answer:
        "Families such as Llama, Mistral, Qwen and Gemma all have commercially usable versions, but licence terms differ: some use permissive open-source licences, others carry usage restrictions or conditions. We check each candidate’s licence against your use case and record it, and your counsel can review the terms before anything goes into production.",
    },
  ],
};
