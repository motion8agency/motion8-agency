import type { IndustryPage } from "./types";

export const industries: IndustryPage[] = [
  {
    slug: "fintech",
    name: "Fintech & payments",
    metaTitle: "AI Consulting for Fintech & Payments | Motion 8 Agency",
    metaDescription:
      "AI consulting for fintechs, lenders and neobanks: KYC/AML alert triage, dispute packs and credit memos, built around GLBA, PCI DSS and the EU AI Act.",
    h1: "AI Consulting for Fintech, Lenders and Neobanks",
    lede: "In financial services the hard part of AI is not the model. It is keeping card data out of prompts, leaving every credit and SAR decision with a named person, and being able to show a regulator or partner bank exactly what the system did and why.",
    answer:
      "AI helps fintechs most in the queues that grow with volume: AML alert review, KYB onboarding, chargeback evidence and customer support. It gathers the context, drafts the narrative and routes the case, while analysts and credit officers keep the decision. Controls for cardholder data, audit trails and model documentation are designed in from day one.",
    whoFor: [
      "Payments companies, PSPs and card programme managers handling disputes, onboarding and transaction monitoring",
      "Consumer and SMB lenders, BNPL providers and loan servicers with underwriting and collections teams",
      "Neobanks and BaaS fintechs operating under a partner bank’s compliance programme",
      "Compliance, risk and operations leaders in the USA, UK/EU, Canada, Australia and the UAE",
    ],
    useCases: [
      {
        title: "AML alert triage and case narratives",
        problem:
          "Transaction-monitoring rules generate far more alerts than analysts can review well, and most of each review is spent pulling account history, counterparties and prior alerts into one view.",
        approach:
          "AI assembles the case context and drafts a structured review narrative with the evidence linked. The analyst decides whether to close, escalate or file, and SAR decisions are never automated.",
        dataNeeded:
          "Monitoring alerts (e.g. Unit21, NICE Actimize), KYC records, transaction history, prior case notes",
        effort: "Medium",
      },
      {
        title: "KYB onboarding document review",
        problem:
          "Business onboarding stalls on certificates of incorporation, ownership charts and bank statements in every format, checked by hand against what the applicant typed.",
        approach:
          "AI extracts entities, directors and beneficial owners, compares them with the application and flags mismatches. An onboarding analyst clears every flag before approval.",
        dataNeeded:
          "Application data, uploaded corporate documents, identity verification results (e.g. Alloy), registry lookups",
        effort: "Medium",
      },
      {
        title: "Chargeback and dispute evidence packs",
        problem:
          "Each dispute needs transaction records, delivery or usage evidence and a reason-code-specific response, assembled before a hard network deadline.",
        approach:
          "AI gathers the evidence and drafts the response against the reason code. A disputes specialist reviews and submits, and deadlines are tracked outside the model.",
        dataNeeded:
          "Dispute notifications from the processor (e.g. Stripe, Adyen), order and fulfilment data, customer communications",
        effort: "Low",
      },
      {
        title: "SMB credit memo drafting",
        problem:
          "Underwriters spend hours turning bank statements, financials and bureau data into a credit memo before they can start the judgement that matters.",
        approach:
          "AI summarises cash flow, flags anomalies and drafts the memo sections with sources cited. The credit decision, pricing and any adverse action reasons stay with the underwriter and your approved model.",
        dataNeeded:
          "Bank transaction data (e.g. Plaid), financial statements, bureau reports, loan origination system (e.g. nCino)",
        effort: "High",
      },
      {
        title: "Support agent for account and payment status",
        problem:
          "“Where is my transfer?” and “Why was my card declined?” dominate support queues, and wrong answers about money cause complaints quickly.",
        approach:
          "A grounded agent answers from live account status and approved help content, with clear handoff for vulnerability signals, complaints and anything involving moving funds.",
        dataNeeded:
          "Core ledger or BaaS status APIs, help-centre content, support platform (e.g. Zendesk, Salesforce Financial Services Cloud)",
        effort: "Medium",
      },
      {
        title: "Complaint classification and root-cause reporting",
        problem:
          "Complaints arrive through email, chat, app reviews and regulator portals, and nobody can say which product issue is driving them this month.",
        approach:
          "AI tags each complaint by product, issue and severity and surfaces trends for the compliance team. Response handling and regulatory reporting remain human-owned.",
        dataNeeded:
          "Support tickets, complaint logs, call notes, app store reviews",
        effort: "Low",
      },
    ],
    regulations: [
      {
        name: "Gramm-Leach-Bliley Act (GLBA) and the Safeguards Rule",
        note: "AI tools that touch customers’ nonpublic personal information belong inside your information security programme, including vendor oversight of model providers.",
      },
      {
        name: "PCI DSS",
        note: "Card numbers and other cardholder data should stay out of prompts, logs and vector stores, or the AI pipeline may fall into your PCI scope.",
      },
      {
        name: "ECOA / Regulation B adverse action rules",
        note: "Creditors must give specific principal reasons for denials whatever model informed them; the CFPB withdrew its 2022 AI circular in 2025, so check current status with counsel.",
      },
      {
        name: "EU AI Act",
        note: "Creditworthiness and credit scoring of individuals is high-risk (fraud detection excepted); the 2026 Digital Omnibus moved those duties to December 2027, so confirm timing with counsel.",
      },
      {
        name: "FCA Consumer Duty (UK)",
        note: "Firms must evidence good outcomes for retail customers, so chatbots and automated journeys need testing and monitoring for foreseeable harm, including to vulnerable customers.",
      },
    ],
    risks: [
      {
        title: "Automating a decision that must stay human",
        body: "Credit approvals, account closures and SAR filings carry legal weight. We design AI to prepare and recommend, with the decision, the reason and the approver recorded in your own systems.",
      },
      {
        title: "Sensitive data leaking into model pipelines",
        body: "PANs, account numbers and identity documents are masked or tokenised before any model sees them, and we check what providers retain. Where data cannot leave your environment, we look at private deployment.",
      },
      {
        title: "Bias and disparate impact in lending",
        body: "Features that proxy for protected characteristics can creep into scoring or prioritisation. We document inputs, test outcomes across groups with your risk team and keep the evidence for model governance.",
      },
      {
        title: "Partner bank and auditor scrutiny",
        body: "Sponsor banks and SOC 2 auditors will ask what AI you run and how it is controlled. We produce an inventory, data-flow maps and change logs your compliance team can hand over.",
      },
    ],
    systems: [
      "Salesforce Financial Services Cloud",
      "nCino",
      "Alloy",
      "Unit21",
      "NICE Actimize",
      "Plaid",
      "Stripe",
      "Adyen",
      "Zendesk",
      "Snowflake",
    ],
    howWeStart: [
      {
        title: "Map where AI already touches customer and card data",
        body: "An AI Readiness Audit inventories current AI use, data flows and quick wins across compliance, operations and support. $2,500 for small businesses, $7,500 for growth-stage firms, enterprise from $25,000.",
        href: "/ai-automation/ai-readiness-audit",
      },
      {
        title: "Build the records your regulators and partners expect",
        body: "AI Compliance Readiness produces the system inventory, risk classification and oversight documentation, prepared alongside your counsel and compliance officer. Scoped after a call.",
        href: "/ai-automation/ai-compliance-readiness",
      },
      {
        title: "Pilot one queue with human sign-off built in",
        body: "We automate a single workflow, such as alert narratives or dispute packs, with approvals, logging and rollback in place before volume is added.",
        href: "/ai-automation/workflow-automation",
      },
    ],
    faqs: [
      {
        question: "Can AI make credit decisions for our lending product?",
        answer:
          "It can inform them, but we recommend a person or your validated credit model owns the decision. Generative AI is better used to summarise statements and draft memos. Lending decisions carry adverse action, fair lending and, in the EU, high-risk AI obligations, which your counsel should confirm before any model influences approvals.",
      },
      {
        question: "Will AI replace our AML analysts?",
        answer:
          "No. It cuts the time each alert takes by gathering context and drafting the narrative, so analysts spend their time on judgement. Closing, escalating and filing decisions stay with trained staff, and every AI-prepared case keeps an audit trail showing what the analyst saw and decided.",
      },
      {
        question: "How do you keep card data out of AI tools?",
        answer:
          "By designing the pipeline so cardholder data never reaches the model. Fields are masked or tokenised upstream, prompts and logs are checked for leakage, and providers are chosen for their retention terms. Your QSA or PCI lead confirms the scope impact before anything goes live.",
      },
      {
        question: "We operate under a partner bank. Does that change the approach?",
        answer:
          "Yes. Your sponsor bank’s compliance programme usually sets rules on vendors, model changes and customer communications. We design within those rules and prepare the documentation they will ask for, so an AI rollout does not become a surprise in your next bank review.",
      },
      {
        question: "Does the EU AI Act apply to a US fintech?",
        answer:
          "It can, if your AI system is used in the EU or its output affects people there, for example credit scoring for EU customers. Whether and how it applies is a question for your counsel. We help by classifying your AI uses and preparing the documentation they need to decide.",
      },
      {
        question: "Who on your team works on financial services projects?",
        answer:
          "Engagements are led by senior people from Motion 8 Agency, including partner James deCrescenzo, who has more than 25 years in application design, IT architecture, cloud and cybersecurity. That background matters in fintech, where security architecture and data handling decide whether an AI project can ship.",
      },
    ],
    relatedPosts: [
      "how-to-choose-an-ai-consultant",
      "ai-customer-support-agent-build-vs-buy",
      "rag-vs-fine-tuning",
    ],
    relatedCases: [],
  },
  {
    slug: "insurance",
    name: "Insurance",
    metaTitle: "AI Consulting for Insurers & Brokers | Motion 8 Agency",
    metaDescription:
      "AI consulting for carriers, MGAs and brokers: FNOL intake, submission triage and claims file summaries, governed in line with the NAIC AI model bulletin.",
    h1: "AI Consulting for Insurance Carriers, MGAs and Brokers",
    lede: "Insurance runs on documents: ACORD forms, loss runs, schedules of values, medical records, adjuster notes. AI can read them faster than any team, but underwriting and claims decisions affect policyholders directly, and regulators now expect a written programme governing how AI is used.",
    answer:
      "AI helps insurers by turning unstructured submissions and claims documents into structured, reviewable data. It can capture FNOL details, triage broker submissions, summarise claim files and check policies against binders. Underwriters and adjusters keep coverage, pricing and claim decisions, and the programme is documented to meet growing state and EU expectations.",
    whoFor: [
      "P&C, life and specialty carriers running claims and underwriting operations",
      "MGAs and MGUs handling high volumes of broker submissions with lean underwriting teams",
      "Independent brokers and agencies managing renewals, certificates and policy checking",
      "Claims, underwriting and compliance leaders in the USA, UK/EU, Canada, Australia and the UAE",
    ],
    useCases: [
      {
        title: "FNOL intake and claim triage",
        problem:
          "First notice of loss arrives by phone, email, web form and broker, often incomplete, and adjusters re-key details before they can judge severity.",
        approach:
          "AI captures FNOL details into a structured record, asks for missing information and suggests a severity and routing. Coverage decisions and reserves stay with the adjuster.",
        dataNeeded:
          "FNOL channels, policy data, claims system (e.g. Guidewire ClaimCenter, Duck Creek Claims)",
        effort: "Medium",
      },
      {
        title: "Commercial submission intake for MGAs",
        problem:
          "Broker submissions land as email chains with ACORD apps, loss runs and spreadsheets, and underwriters spend the first hour finding out whether a risk is even in appetite.",
        approach:
          "AI extracts key fields, checks them against your appetite guide and builds a clearing summary. Underwriters decide whether to quote, decline or ask for more.",
        dataNeeded:
          "Submission inbox, ACORD forms, loss runs, SOVs, underwriting guidelines, policy admin system",
        effort: "Medium",
      },
      {
        title: "Claim file summaries for adjusters",
        problem:
          "Complex bodily injury and property claims build up hundreds of pages of medical records, reports and correspondence that every new handler must read.",
        approach:
          "AI produces a cited chronology and summary that links back to source pages, so the adjuster can verify any point before relying on it.",
        dataNeeded:
          "Claim file documents (e.g. Hyland OnBase), adjuster notes, correspondence",
        effort: "Medium",
      },
      {
        title: "Policy checking against quote and binder",
        problem:
          "Brokers compare issued policies line by line against quotes and binders to catch errors before they become E&O exposure.",
        approach:
          "AI compares forms, limits, endorsements and named insureds and lists discrepancies for an account manager to confirm and raise with the carrier.",
        dataNeeded:
          "Quotes, binders, issued policies, agency management system (e.g. Applied Epic, Vertafore AMS360)",
        effort: "Low",
      },
      {
        title: "Renewal preparation for broker account teams",
        problem:
          "Renewals need updated exposures, a claims summary and a remarketing submission, pulled together from emails and the AMS weeks before expiry.",
        approach:
          "AI drafts the renewal summary and exposure-change questions for the client, and the account manager edits and sends.",
        dataNeeded:
          "Agency management system, prior submissions, loss runs, client correspondence",
        effort: "Low",
      },
      {
        title: "SIU referral support",
        problem:
          "Fraud indicators are scattered across notes and documents, and referrals to special investigations depend on individual handlers spotting them.",
        approach:
          "AI highlights documented indicators for a handler to review, with reasons shown. It never denies a claim or labels a claimant, and outcomes are tested for unfair bias.",
        dataNeeded:
          "Claim notes, documents, historical SIU referral outcomes, claims system data",
        effort: "High",
      },
    ],
    regulations: [
      {
        name: "NAIC Model Bulletin on the Use of AI Systems by Insurers",
        note: "Adopted by roughly half of US states by 2026, it expects insurers to maintain a written AI programme covering governance, risk management and oversight of third-party AI vendors.",
      },
      {
        name: "New York DFS Insurance Circular Letter No. 7 (2024)",
        note: "Sets expectations for insurers using AI and external consumer data in underwriting and pricing, including testing for unfair discrimination and governance.",
      },
      {
        name: "Colorado SB21-169 and automated decision law (SB26-189)",
        note: "SB21-169 restricts unfairly discriminatory insurer use of external data and algorithms; the 2024 AI Act was replaced in 2026 by SB26-189, which phases in from 2027; check current status with counsel.",
      },
      {
        name: "EU AI Act",
        note: "Risk assessment and pricing of individuals in life and health insurance is high-risk; after the 2026 Digital Omnibus those duties apply from December 2027.",
      },
      {
        name: "Unfair claims settlement practices laws",
        note: "State rules on prompt, fair claims handling apply whether or not AI is involved, so automated steps must not delay or deny claims without proper human review.",
      },
    ],
    risks: [
      {
        title: "Unfair discrimination in underwriting or claims",
        body: "Data that proxies for protected characteristics can skew triage or pricing. We document inputs, test outcomes with your actuarial and compliance teams and keep the records regulators may request.",
      },
      {
        title: "AI-driven claim denials",
        body: "We do not build systems that deny or reduce claims on their own. AI prepares and flags; licensed adjusters decide, and the record shows who made each decision.",
      },
      {
        title: "Vendor AI you cannot explain",
        body: "Many insurtech tools embed models you did not build. We set vendor assessment criteria and contract questions so third-party AI fits the governance programme regulators expect.",
      },
      {
        title: "Health and personal data in claim files",
        body: "Medical records and personal data need strict access controls and retention rules. We map data flows and keep summaries inside approved environments, with private deployment where needed.",
      },
    ],
    systems: [
      "Guidewire PolicyCenter and ClaimCenter",
      "Duck Creek",
      "Majesco",
      "Applied Epic",
      "Vertafore AMS360",
      "Hyland OnBase",
      "Salesforce",
      "Microsoft 365 and Outlook",
      "Snowflake",
    ],
    howWeStart: [
      {
        title: "Agree where AI goes first across claims and underwriting",
        body: "An AI Use-Case Discovery Workshop brings claims, underwriting and compliance leads together to score ideas on value, data readiness and regulatory risk. $3,500 for smaller firms, $8,000 for enterprise.",
        href: "/ai-automation/ai-use-case-workshop",
      },
      {
        title: "Write the AI programme regulators now expect",
        body: "AI Governance & Policy builds the roles, inventory, vendor criteria and review cycle for your counsel to adopt: a $3,000 policy pack for brokers and small MGAs, or a $20,000–$60,000 framework for carriers.",
        href: "/ai-automation/ai-governance-policy",
      },
      {
        title: "Automate one intake workflow",
        body: "We pilot FNOL capture or submission clearing with adjusters or underwriters approving every output, then extend once the accuracy and handoffs hold up.",
        href: "/ai-automation/workflow-automation",
      },
    ],
    faqs: [
      {
        question: "Does the NAIC AI bulletin apply to us?",
        answer:
          "It depends on whether the states you write business in have adopted it, which your counsel or compliance team should confirm. Many have. In practice it means a written AI programme, governance roles and vendor oversight, which we help you build and document so it can stand up to a market conduct exam.",
      },
      {
        question: "Can AI decide whether a claim is covered?",
        answer:
          "We do not recommend it. AI can read the policy and claim file and set out the relevant wording and facts, but coverage positions affect policyholders directly and fall under claims handling rules. A licensed adjuster makes the call, with the AI summary as a starting point they can check.",
      },
      {
        question: "Will it work with Guidewire or Duck Creek?",
        answer:
          "Usually, yes. Both platforms expose integration options, and AI typically works alongside them: reading documents, preparing structured data and writing results back through approved interfaces. We confirm the integration route with your platform team during discovery rather than assuming one.",
      },
      {
        question: "Is this useful for a small brokerage, not just carriers?",
        answer:
          "Yes. Brokers often get the quickest value from policy checking, certificate requests and renewal preparation inside Applied Epic or AMS360. Those workflows need less governance than underwriting models and can start with a small policy pack and a focused pilot.",
      },
      {
        question: "How do you handle bias testing?",
        answer:
          "Motion 8 Agency works with your actuarial, data and compliance teams to define which outcomes to test, which groups to compare and what thresholds trigger review. We build the testing and record-keeping; interpretation of legal standards such as unfair discrimination stays with your counsel.",
      },
      {
        question: "Can claim summaries be trusted?",
        answer:
          "Only if they can be checked. Every summary we design cites the source page for each point, so an adjuster can verify it in seconds. We also measure accuracy on real files before rollout and keep handlers responsible for anything relied on in a decision.",
      },
    ],
    relatedPosts: [
      "how-to-choose-an-ai-consultant",
      "rag-vs-fine-tuning",
      "ai-consulting-cost",
    ],
    relatedCases: [],
  },
  {
    slug: "accounting-firms",
    name: "Accounting firms",
    metaTitle: "AI Consulting for Accounting Firms | Motion 8 Agency",
    metaDescription:
      "AI consulting for CPA and accounting firms: client document chasing, transaction coding and close commentary, with Circular 230 and confidentiality in view.",
    h1: "AI Consulting for CPA and Accounting Firms",
    lede: "Most firm capacity is lost before the real work starts: chasing clients for statements, coding transactions, rolling forward workpapers. AI can take much of that on, as long as client tax information stays confidential and a qualified professional still signs off every return and set of accounts.",
    answer:
      "AI helps accounting firms by handling the preparation around professional judgement: chasing missing client documents, suggesting transaction coding, drafting close commentary and triaging tax notices. Preparers and reviewers keep sign-off. Setup matters, because tax return information and client financial data carry specific confidentiality and security obligations.",
    whoFor: [
      "CPA and chartered accounting firms with tax, audit and advisory practices",
      "Bookkeeping and outsourced accounting practices managing many small-business clients",
      "Firm partners and operations leads facing capacity limits during tax season",
      "Practices in the USA, UK, Canada, Australia and the UAE",
    ],
    useCases: [
      {
        title: "Client document chasing",
        problem:
          "Tax season stalls on missing W-2s, 1099s, bank statements and receipts, and staff spend hours writing reminder emails one client at a time.",
        approach:
          "AI reads each client’s outstanding request list and drafts a specific, polite reminder for staff to approve or schedule. It never sends tax data in the message body.",
        dataNeeded:
          "Practice management checklists (e.g. Karbon, TaxDome, Canopy), client portal status, email",
        effort: "Low",
      },
      {
        title: "Transaction coding and reconciliation exceptions",
        problem:
          "Bookkeepers code hundreds of bank lines per client each month, and the unusual ones are what take the time.",
        approach:
          "AI suggests codes based on the client’s history and explains each exception it flags. A bookkeeper approves before anything posts to the ledger.",
        dataNeeded:
          "Bank feeds and ledgers (e.g. QuickBooks Online, Xero), receipt capture (e.g. Dext, Hubdoc), chart of accounts",
        effort: "Low",
      },
      {
        title: "Month-end close commentary",
        problem:
          "Clients want to know why the numbers moved, but writing variance commentary for every client every month rarely fits in the fee.",
        approach:
          "AI drafts variance explanations from the ledger and prior months and marks anything it cannot explain as a question. The accountant edits before the pack goes out.",
        dataNeeded:
          "Trial balances, prior-period reports, budget data, client notes",
        effort: "Medium",
      },
      {
        title: "Tax notice triage",
        problem:
          "IRS, state and HMRC letters arrive through clients in scans and photos, and someone must work out what each one is and when a response is due.",
        approach:
          "AI identifies the notice type, amounts and response deadline and drafts a summary and next-step checklist for the responsible preparer to review.",
        dataNeeded:
          "Scanned notices, client tax records in your tax software (e.g. CCH Axcess, UltraTax CS), practice management system",
        effort: "Medium",
      },
      {
        title: "Workpaper review preparation",
        problem:
          "Reviewers waste time spotting basic issues such as prior-year differences, missing tick marks or unexplained balances before they can review judgement areas.",
        approach:
          "AI compares current and prior-year workpapers and lists items for the preparer to clear before review. Review and sign-off remain with qualified staff.",
        dataNeeded:
          "Workpapers and binders (e.g. CCH ProSystem fx Engagement, CaseWare), prior-year files",
        effort: "Medium",
      },
      {
        title: "Client onboarding and engagement letters",
        problem:
          "New clients mean engagement letters, ID checks and, for UK firms, anti-money laundering due diligence, often tracked in spreadsheets.",
        approach:
          "AI drafts engagement letters from your approved templates and checks onboarding packs for missing items. Partners approve scope, and AML risk assessments stay with the firm’s responsible officer.",
        dataNeeded:
          "Engagement letter templates, CRM or practice management records, client ID documents",
        effort: "Low",
      },
    ],
    regulations: [
      {
        name: "IRS Circular 230",
        note: "Practitioners remain responsible for diligence and competence in work submitted to the IRS, so AI-drafted content needs professional review before it is relied on.",
      },
      {
        name: "Internal Revenue Code §7216",
        note: "Restricts tax preparers from using or disclosing tax return information without permission, which shapes which AI providers can process it and whether client consent is needed; counsel should confirm.",
      },
      {
        name: "AICPA Code of Professional Conduct: confidential client information",
        note: "Members must protect client information, including when using third-party service providers, so AI vendors need confidentiality terms and appropriate controls.",
      },
      {
        name: "FTC Safeguards Rule (GLBA)",
        note: "Tax and accounting firms are generally covered and must keep a written information security programme, which should include AI tools that handle client data.",
      },
      {
        name: "UK GDPR and EU GDPR",
        note: "For UK and EU firms, client personal data processed by AI needs a lawful basis, processor agreements and attention to where the data is stored.",
      },
    ],
    risks: [
      {
        title: "Tax data pasted into consumer AI tools",
        body: "Staff under deadline pressure will use whatever is fastest. We set an approved-tools list and clear rules, and point people to business-grade tools with suitable data terms.",
      },
      {
        title: "Plausible but wrong numbers",
        body: "AI can produce confident explanations that do not tie to the ledger. We design outputs to reference source figures and flag anything unexplained, and reviewers check before anything reaches a client.",
      },
      {
        title: "Losing the review trail",
        body: "Quality control depends on knowing who prepared and who reviewed. AI-assisted steps are recorded in your practice management system so firm reviews and peer reviews still have the evidence.",
      },
    ],
    systems: [
      "QuickBooks Online",
      "Xero",
      "CCH Axcess",
      "Thomson Reuters UltraTax CS",
      "Karbon",
      "TaxDome",
      "Canopy",
      "Dext",
      "CaseWare",
      "Microsoft 365",
    ],
    howWeStart: [
      {
        title: "Find the hours your firm loses before real work starts",
        body: "An AI Readiness Audit reviews workflows, tools and current AI use across tax, bookkeeping and advisory, and ranks quick wins. $2,500 for small practices, $7,500 for growing firms, enterprise from $25,000.",
        href: "/ai-automation/ai-readiness-audit",
      },
      {
        title: "Train staff before tax season, not during it",
        body: "AI Training for Teams covers safe prompting, approved tools and what never goes into an AI tool, using your own firm’s workflows. Packages at $2,500, $4,500 and $9,000.",
        href: "/ai-automation/ai-training-for-teams",
      },
      {
        title: "Automate the chasing and the coding",
        body: "We build document-chasing or transaction-coding workflows connected to your practice management and ledger tools, with staff approving every output.",
        href: "/ai-automation/workflow-automation",
      },
    ],
    faqs: [
      {
        question: "Can we put client tax returns into ChatGPT?",
        answer:
          "Not into a consumer account, and not without checking your obligations first. Tax return information is restricted under §7216 and protected by professional confidentiality rules. Business-grade tools with suitable data terms may be acceptable, but your counsel should confirm consent requirements. We help you set approved tools and staff rules.",
      },
      {
        question: "Will AI do the bookkeeping for our clients?",
        answer:
          "It will do much of the routine coding and flag the exceptions, but a bookkeeper should still approve entries before they post. QuickBooks and Xero already include some automation; we focus on the gaps between tools, such as explaining exceptions and chasing clients for missing receipts.",
      },
      {
        question: "Is this worth it for a small practice?",
        answer:
          "Often, yes, because small practices feel capacity limits hardest in busy season. A small firm usually starts with a $2,500 readiness audit and one workflow such as document chasing. The aim is to free staff time without adding software your team will not use.",
      },
      {
        question: "Does using AI change our professional responsibility?",
        answer:
          "No. The professional who signs remains responsible for the work, whatever tools helped prepare it. That is why we design AI to prepare drafts and flag issues rather than finalise anything, and why reviewers see the source data behind every AI suggestion.",
      },
      {
        question: "Can AI help with tax research?",
        answer:
          "With care. General AI tools can misstate rules or invent citations. Research tools built on authoritative tax content are safer, and every conclusion still needs checking against primary sources. We usually recommend firms start with operational workflows and treat research use as a separate, governed decision.",
      },
      {
        question: "Who will we work with?",
        answer:
          "A small Motion 8 Agency team that maps your firm’s workflows before recommending tools. Our partner James deCrescenzo brings more than 25 years in IT architecture, cloud and cybersecurity, which matters when deciding where client financial data can safely be processed.",
      },
    ],
    relatedPosts: [
      "ai-readiness-checklist-small-business",
      "ai-consulting-cost",
      "how-to-choose-an-ai-consultant",
    ],
    relatedCases: [],
  },
  {
    slug: "law-firms",
    name: "Law firms",
    metaTitle: "AI Consulting for Law Firms & Legal Teams | Motion 8 Agency",
    metaDescription:
      "AI consulting for law firms and in-house legal teams: matter intake, contract review and DMS search, set up in line with ABA Formal Opinion 512.",
    h1: "AI Consulting for Law Firms and In-House Legal Teams",
    lede: "Lawyers can use generative AI, but they stay responsible for every word it helps produce. The useful work is choosing tools that protect privileged material, respecting ethical walls inside your document system, and building review habits that catch a fabricated citation before a court does.",
    answer:
      "AI helps legal teams with structured, reviewable work: matter intake and conflict-check preparation, first-pass contract review against a playbook, searching the DMS, building chronologies and drafting time narratives. Lawyers review everything. Setup must protect client confidentiality, respect ethical walls and follow bar guidance on competence and supervision.",
    whoFor: [
      "Small and mid-sized law firms looking to add capacity without adding headcount",
      "In-house legal teams handling high volumes of NDAs, MSAs and vendor contracts",
      "Practice managers, innovation leads and general counsel setting firm-wide AI rules",
      "Firms and legal departments in the USA, UK, Canada, Australia and the UAE",
    ],
    useCases: [
      {
        title: "Matter intake and conflict-check preparation",
        problem:
          "Enquiries arrive by web form, email and phone with inconsistent detail, and conflict searches miss related entities that were not spelled out.",
        approach:
          "AI structures the intake, extracts parties and related entities and prepares the conflict search. Conflicts staff run and clear checks, and lawyers decide whether to accept the matter.",
        dataNeeded:
          "Intake forms, email, practice management and conflicts data (e.g. Clio, Intapp)",
        effort: "Low",
      },
      {
        title: "Contract review against your playbook",
        problem:
          "In-house teams review the same NDAs and vendor agreements repeatedly, comparing each clause against fallback positions held in someone’s head.",
        approach:
          "AI compares each clause with your written playbook, marks deviations and suggests approved fallback language. A lawyer accepts or rejects every change.",
        dataNeeded:
          "Contract playbook, clause library, executed precedents, CLM (e.g. Ironclad, DocuSign CLM)",
        effort: "Medium",
      },
      {
        title: "Permission-aware DMS search",
        problem:
          "Years of precedent sit in iManage or NetDocuments, but finding the right prior work depends on knowing who drafted it.",
        approach:
          "AI search over the DMS that only returns documents the user is already allowed to open, with ethical walls and matter security enforced at retrieval.",
        dataNeeded:
          "Document management system (e.g. iManage, NetDocuments), matter security settings, ethical wall rules",
        effort: "High",
      },
      {
        title: "Chronologies and deposition summaries",
        problem:
          "Litigation teams spend days building chronologies from emails, transcripts and productions before strategy work begins.",
        approach:
          "AI drafts a chronology and transcript summaries with every entry linked to its source document and page, for associates to verify.",
        dataNeeded:
          "Review platform exports (e.g. Relativity), transcripts, case file",
        effort: "Medium",
      },
      {
        title: "Time entry narratives",
        problem:
          "Lawyers reconstruct time at the end of the week, producing vague narratives that clients reject under their billing guidelines.",
        approach:
          "AI drafts narratives from calendar, email and document activity in the client’s required format. The lawyer edits and submits, and nothing is billed automatically.",
        dataNeeded:
          "Calendar, email metadata, DMS activity, billing guidelines, time and billing system",
        effort: "Low",
      },
      {
        title: "Research drafting with citation checks",
        problem:
          "Generative tools can produce persuasive research memos with cases that do not exist, and courts have sanctioned lawyers who filed them.",
        approach:
          "Research is done in tools grounded in authoritative legal databases, with a required verification step for every authority before any work product leaves the team.",
        dataNeeded:
          "Licensed legal research platform, firm research memos, verification checklist",
        effort: "High",
      },
    ],
    regulations: [
      {
        name: "ABA Formal Opinion 512 (2024)",
        note: "Applies duties of competence, confidentiality, communication, supervision and reasonable fees to generative AI, and notes informed client consent may be needed before confidential information goes into some tools.",
      },
      {
        name: "State bar guidance (e.g. California, Florida)",
        note: "Several US bars have issued their own AI guidance, which may add expectations on top of the ABA opinion depending on where your lawyers are admitted.",
      },
      {
        name: "SRA Standards and Regulations (England and Wales)",
        note: "Solicitors remain accountable for AI-assisted work, and the SRA’s August 2026 warning notice on misuse of AI stresses supervision, accuracy and client confidentiality.",
      },
      {
        name: "Court rules and standing orders on AI",
        note: "Some courts and judges require disclosure or certification of AI use in filings, so firms need a way to track where AI contributed to a document.",
      },
      {
        name: "Client confidentiality and legal privilege",
        note: "How an AI provider stores and uses inputs can raise confidentiality and privilege questions, so data terms and deployment choices need review by your firm’s counsel.",
      },
    ],
    risks: [
      {
        title: "Fabricated citations reaching a court",
        body: "We build verification into the workflow, not just the policy: authorities are checked against a primary source and the reviewing lawyer is recorded before filing.",
      },
      {
        title: "AI search breaching an ethical wall",
        body: "A search tool that ignores matter security can expose one client’s documents to a screened team. We enforce your DMS permissions at retrieval and test walls before launch.",
      },
      {
        title: "Client data used to train someone else’s model",
        body: "We review vendor terms on retention and training, prefer enterprise agreements, and use private deployment where client terms or sensitivity require it.",
      },
      {
        title: "Client billing disputes",
        body: "Clients increasingly ask how AI affects fees. We help you set billing and disclosure positions for your partners to adopt, informed by ABA Formal Opinion 512’s fee guidance.",
      },
    ],
    systems: [
      "Clio",
      "iManage",
      "NetDocuments",
      "Intapp",
      "Relativity",
      "Litera",
      "Elite 3E",
      "Ironclad",
      "DocuSign CLM",
      "Microsoft 365 and Outlook",
    ],
    howWeStart: [
      {
        title: "Put written AI rules in place",
        body: "AI Governance & Policy drafts your usage policy, approved-tools list and supervision rules for your general counsel or ethics partner to adopt: a $3,000 policy pack for smaller firms, or a $20,000–$60,000 framework for larger firms and legal departments.",
        href: "/ai-automation/ai-governance-policy",
      },
      {
        title: "Keep privileged material in your environment",
        body: "Private AI Deployment runs models inside your own cloud or infrastructure, connected to your DMS with permissions intact. Scoped after a call.",
        href: "/ai-automation/private-ai-deployment",
      },
      {
        title: "Train lawyers and staff on safe use",
        body: "AI Training for Teams covers verification, confidentiality and practical drafting with your approved tools. Packages at $2,500, $4,500 and $9,000.",
        href: "/ai-automation/ai-training-for-teams",
      },
    ],
    faqs: [
      {
        question: "Is it ethical for lawyers to use generative AI?",
        answer:
          "Bar guidance, including ABA Formal Opinion 512, says lawyers may use it if they meet existing duties: understand the tool, protect confidentiality, supervise its output and bill fairly. What that requires for your firm is a question for your ethics counsel; we help put the policies, tools and training in place.",
      },
      {
        question: "Do we need client consent before using AI on their matter?",
        answer:
          "Sometimes. ABA Formal Opinion 512 indicates informed consent may be needed before confidential information goes into certain tools, and some clients’ outside counsel guidelines address AI directly. Your ethics partner decides. We document which tools touch client data so that decision can be made clearly.",
      },
      {
        question: "Will AI search respect our ethical walls?",
        answer:
          "It must, and we treat that as a launch requirement. Search is built to inherit permissions from iManage or NetDocuments, so users only see documents they could already open. We test with screened matters before go-live and keep access logs for your risk team.",
      },
      {
        question: "Should we buy a legal AI product or build our own?",
        answer:
          "Most firms should buy for research and general drafting, where specialist vendors have licensed content. Building makes sense for firm-specific work such as playbook review or DMS search. We compare options vendor-neutrally and you are under no obligation to have us build anything.",
      },
      {
        question: "Is this suitable for in-house legal teams?",
        answer:
          "Yes. In-house teams often get the fastest value from contract triage and playbook review, because NDAs and vendor agreements arrive in volume and follow predictable positions. The governance questions differ slightly, since your client is the business, but confidentiality and privilege still need protecting.",
      },
      {
        question: "How do we stop lawyers filing AI-invented cases?",
        answer:
          "With process as well as policy. We recommend research tools grounded in authoritative databases, a verification step for every cited authority, and training that shows how fabricated citations look. Motion 8 Agency designs those checks into your workflow so they happen even under deadline pressure.",
      },
    ],
    relatedPosts: [
      "rag-vs-fine-tuning",
      "how-to-choose-an-ai-consultant",
      "ai-consulting-cost",
    ],
    relatedCases: [],
  },
];
