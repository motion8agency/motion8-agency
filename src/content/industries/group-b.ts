import type { IndustryPage } from "./types";

export const industries: IndustryPage[] = [
  {
    slug: "healthcare-clinics",
    name: "Healthcare clinics",
    metaTitle: "AI Consulting for Healthcare Clinics | Motion 8 Agency",
    metaDescription:
      "AI consulting for outpatient, dental and specialist clinics: intake, reminders, prior-auth paperwork, ambient notes, with HIPAA BAAs and clinicians in charge.",
    h1: "AI Consulting for Healthcare Clinics",
    lede: "Clinics lose hours every day to prior-auth paperwork, intake forms, missed appointments and notes finished after the last patient leaves. AI can carry much of that load, as long as it stays on the administrative side, runs under the right agreements and leaves clinical decisions with the people licensed to make them.",
    answer:
      "AI helps clinics with the administrative load around care, not the care itself: drafting prior-authorisation packets, handling intake and no-show reminders, summarising referral letters and producing draft notes from ambient recordings for the clinician to review. Done well, it runs under a business associate agreement, touches only the data each task needs and leaves every clinical decision with clinicians.",
    whoFor: [
      "Outpatient and multi-site specialist practices in the USA running Epic, athenahealth, eClinicalWorks or NextGen",
      "Dental practices and dental support organisations on Dentrix, Open Dental or similar, chasing insurance claims and recalls",
      "Physio, chiropractic and allied health clinics on Jane or Cliniko in Canada, the UK and Australia",
      "Private clinics in the UK and UAE that need patient data kept in-region and under their own controls",
    ],
    useCases: [
      {
        title: "Prior-authorisation packet assembly",
        problem:
          "Staff spend hours pulling chart notes, codes and payer criteria into prior-auth requests, then chasing status across payer portals.",
        approach:
          "AI gathers the relevant documentation against each payer’s published criteria and drafts the request; staff check and submit it, and anything clinical is confirmed by the ordering clinician.",
        dataNeeded:
          "Chart notes and orders (Epic, athenahealth, eClinicalWorks), payer policies, portal status",
        effort: "Medium",
      },
      {
        title: "Patient intake and form pre-fill",
        problem:
          "Patients repeat the same history on paper or PDF forms, and front-desk staff retype it into the record.",
        approach:
          "Digital intake pre-fills from existing records and flags missing insurance or consent items; staff confirm each submission before it is written to the chart.",
        dataNeeded:
          "Intake forms, demographics and insurance fields in the practice management system",
        effort: "Low",
      },
      {
        title: "No-show reminders and waitlist backfill",
        problem:
          "Missed appointments leave empty slots a waitlist could have filled, and reminder texts are the same for every visit type.",
        approach:
          "Reminders timed to appointment type with two-way confirmation, and freed slots offered to waitlisted patients; staff set the rules, and the system never discusses clinical content by text.",
        dataNeeded:
          "Schedule, appointment types, waitlist, patient messaging tool (Weave, Jane, Cliniko)",
        effort: "Low",
      },
      {
        title: "Ambient clinical documentation",
        problem:
          "Clinicians finish notes in the evening because typing during the visit takes attention away from the patient.",
        approach:
          "An ambient tool drafts the note from a consented recording in the clinic’s own template; the clinician edits and signs it, and nothing enters the record unsigned.",
        dataNeeded:
          "Consented visit audio, note templates by specialty, EHR integration",
        effort: "Medium",
      },
      {
        title: "Referral and inbound fax triage",
        problem:
          "Referrals, results and outside records arrive by fax and e-fax into one queue that someone sorts by hand.",
        approach:
          "AI reads, classifies and indexes each document to the right patient and work queue, holding low-confidence matches for a person; it files results but does not interpret them.",
        dataNeeded: "E-fax inbox, patient index, document categories and routing rules",
        effort: "Medium",
      },
      {
        title: "Claim denial and appeal drafting",
        problem:
          "Denied claims pile up because each appeal needs the denial reason, the relevant chart excerpt and a tailored letter.",
        approach:
          "AI groups denials by reason code and drafts appeal letters from the chart and payer policy; billing staff review before sending, and coding decisions stay with qualified coders.",
        dataNeeded:
          "Remittance and denial codes, chart notes, payer policies, billing system (Dentrix, Open Dental or EHR billing)",
        effort: "Medium",
      },
    ],
    regulations: [
      {
        name: "HIPAA and business associate agreements (USA)",
        note: "An AI vendor that handles protected health information for you generally needs a BAA, and the minimum necessary standard limits what each tool should see.",
      },
      {
        name: "PIPEDA and PHIPA (Canada)",
        note: "Federal private-sector privacy law and provincial health privacy laws such as Ontario’s PHIPA govern consent, disclosure and how vendors process patient data.",
      },
      {
        name: "UK GDPR and the NHS Data Security and Protection Toolkit",
        note: "Health data is special category data that needs a lawful basis and usually a DPIA; organisations accessing NHS patient data must also meet the DSPT.",
      },
      {
        name: "Australian Privacy Act 1988",
        note: "Health information is sensitive information and health service providers are covered whatever their turnover, so AI tools must fit the Australian Privacy Principles.",
      },
      {
        name: "Medical device software rules (FDA, MHRA, TGA)",
        note: "Software intended to inform diagnosis or treatment can be regulated as a medical device, one reason we keep AI on administrative work.",
      },
    ],
    risks: [
      {
        title: "Patient data in unapproved tools",
        body: "Staff pasting notes into consumer chatbots is the most common leak. We inventory what is in use, put approved tools with signed agreements in place and write a short policy staff can follow.",
      },
      {
        title: "Drift into clinical judgement",
        body: "A scheduling assistant asked about chest pain must not answer. We set hard topic limits, emergency messaging and escalation rules, and test them with your clinical lead before launch.",
      },
      {
        title: "Unreviewed AI text in the record",
        body: "Draft notes and summaries can contain errors or invented details. Nothing is written to the chart without a named clinician or staff member signing it off, and edits are logged.",
      },
      {
        title: "Recording consent and patient trust",
        body: "Ambient documentation records conversations, and consent requirements vary by jurisdiction and setting. We build a consent script, an opt-out path and vendor retention checks for your counsel to approve.",
      },
    ],
    systems: [
      "Epic",
      "athenahealth",
      "eClinicalWorks",
      "NextGen",
      "Dentrix",
      "Open Dental",
      "Jane",
      "Cliniko",
      "Weave",
      "Microsoft 365 or Google Workspace",
    ],
    howWeStart: [
      {
        title: "Readiness audit across clinical and admin systems",
        body: "We map your EHR, practice management, messaging and forms tools, check which vendors have BAAs or equivalent agreements and rank the safest first use cases. $2,500 for a single practice, $7,500 for multi-site groups, enterprise from $25,000.",
        href: "/ai-automation/ai-readiness-audit",
      },
      {
        title: "A policy before patient data moves",
        body: "A $3,000 policy pack sets out approved tools, which patient data may go where and who reviews AI output, written for your compliance lead or counsel to adopt.",
        href: "/ai-automation/ai-governance-policy",
      },
      {
        title: "A pilot inside your own environment",
        body: "For work like referral triage or denial drafting, models can run inside your own cloud tenancy so patient data stays under your controls. Scoped after a call, once the audit has picked the pilot.",
        href: "/ai-automation/private-ai-deployment",
      },
    ],
    faqs: [
      {
        question: "Can AI diagnose patients or recommend treatment in our clinic?",
        answer:
          "That is not work Motion 8 Agency scopes. We design AI for the administrative side of a clinic: paperwork, scheduling, messaging and draft documentation that a clinician reviews and signs. Software that informs diagnosis or treatment can fall under medical device rules, and clinical judgement belongs with licensed clinicians, so those decisions stay out of the system’s hands.",
      },
      {
        question: "Do we need a BAA before using AI with patient data?",
        answer:
          "If you are a HIPAA covered entity and an AI vendor will create, receive, store or transmit protected health information for you, a business associate agreement is generally required. Many consumer AI tools do not offer one. The readiness audit lists every tool touching patient data and flags missing agreements for your compliance lead or counsel to confirm.",
      },
      {
        question: "Are ambient scribe tools worth it for a small practice?",
        answer:
          "Often, if clinicians regularly finish notes after hours. The value depends on specialty, note templates and how much editing the drafts need. We recommend a time-boxed pilot with a few willing clinicians, a clear patient consent script and a check of how the vendor stores audio and transcripts before any clinic-wide licence is signed.",
      },
      {
        question: "Can an AI assistant handle patient messages and reschedules?",
        answer:
          "It can handle scheduling, directions, forms and reminders well when connected to your practice management system with limited permissions. Anything that sounds clinical, urgent or distressed goes straight to staff, and urgent symptoms trigger a clear instruction to contact emergency services. We design those escalation rules with your clinical lead before launch.",
      },
      {
        question: "We are in Canada, the UK, Australia or the UAE. Does this still apply?",
        answer:
          "Yes, under different rules. Ontario custodians work under PHIPA, UK organisations handling NHS data work to the Data Security and Protection Toolkit, Australian providers fall under the Privacy Act regardless of size, and UAE health data rules generally restrict storing it outside the country. We map where data will sit; legal interpretation stays with your adviser.",
      },
      {
        question: "How do we start if our data lives in several systems?",
        answer:
          "Start with the readiness audit. Most clinics run an EHR or practice management system, a texting tool, a forms tool and shared inboxes. The audit maps what each holds, what can be connected and which use case is safest first. Single practices start at $2,500; multi-site groups usually need the $7,500 growth tier.",
      },
    ],
    relatedPosts: [
      "ai-readiness-checklist-small-business",
      "ai-customer-support-agent-build-vs-buy",
      "how-to-choose-an-ai-consultant",
    ],
    relatedCases: [],
  },
  {
    slug: "ecommerce-retail",
    name: "Ecommerce and retail",
    metaTitle: "AI Consulting for Ecommerce & Retail | Motion 8 Agency",
    metaDescription:
      "AI consulting for DTC brands and retailers: product content at catalogue scale, WISMO and returns tickets, demand forecasts and lifecycle flows on your stack.",
    h1: "AI Consulting for Ecommerce and Retail Brands",
    lede: "Online retail runs on volume: thousands of SKUs to describe, tickets that spike every time a carrier slips, and stock decisions made weeks before demand shows up. AI can absorb much of that work, provided it reads from your real order, inventory and product data rather than guessing, and stays clear of anything a customer could fairly call deceptive.",
    answer:
      "AI earns its keep in ecommerce where volume outruns headcount: writing and enriching product content across thousands of SKUs, resolving where-is-my-order and returns tickets from live order data, forecasting demand by SKU and channel, and personalising lifecycle email. Good setups keep humans approving refunds, claims and price changes, and keep card data out of the models.",
    whoFor: [
      "DTC brands on Shopify or Shopify Plus with a lean support and marketing team",
      "Online retailers with large catalogues selling across their own site, Amazon and other marketplaces",
      "Omnichannel retailers joining store, ERP and ecommerce data in NetSuite or a similar system",
      "Brands selling into the USA, UK, EU, Australia and the Gulf from a single catalogue",
    ],
    useCases: [
      {
        title: "Product content at catalogue scale",
        problem:
          "New SKUs wait weeks for titles, descriptions, attributes and alt text, and marketplace listings drift away from the site.",
        approach:
          "AI drafts copy and fills attributes from supplier sheets and your style guide, flags claims it cannot source, and a merchandiser approves each batch before it publishes.",
        dataNeeded:
          "PIM or Shopify product data, supplier specs, brand style guide, Merchant Center feed",
        effort: "Low",
      },
      {
        title: "WISMO and order-status tickets",
        problem:
          "Where-is-my-order questions flood the helpdesk whenever a carrier runs late, and agents paste tracking links by hand.",
        approach:
          "An agent grounded in live order and carrier data answers status questions, and hands over to a person with full context when a parcel is lost or the customer is upset.",
        dataNeeded:
          "Gorgias or Zendesk, Shopify orders, carrier tracking, help-centre articles",
        effort: "Low",
      },
      {
        title: "Returns and exchange triage",
        problem:
          "Return requests arrive with mixed reasons, photos and policy exceptions, and each one needs reading before a refund.",
        approach:
          "AI classifies reason codes, checks eligibility against your policy and proposes an outcome; refunds and exceptions above set limits wait for a person to approve.",
        dataNeeded: "Returns platform (Loop or similar), order history, returns policy",
        effort: "Medium",
      },
      {
        title: "Demand forecasting and replenishment",
        problem:
          "Buyers forecast in spreadsheets, so bestsellers stock out while slow lines tie up cash in the warehouse.",
        approach:
          "Forecasts by SKU, location and channel from sales history, promotions and seasonality, shown with confidence ranges so planners adjust them rather than accept them blindly.",
        dataNeeded:
          "Order history, inventory by location (NetSuite or ERP), promotions calendar, supplier lead times",
        effort: "High",
      },
      {
        title: "Lifecycle segmentation and copy variants",
        problem:
          "Email and SMS flows send the same message to first-time browsers, repeat buyers and lapsed customers.",
        approach:
          "AI proposes segments and drafts variants for Klaviyo flows; the marketing lead approves copy, and consent and suppression lists are always respected.",
        dataNeeded: "Klaviyo profiles and events, order data, consent records",
        effort: "Medium",
      },
      {
        title: "Review insight and reply drafting",
        problem:
          "Reviews and product questions pile up unanswered, and nobody reads them systematically for defects or sizing problems.",
        approach:
          "AI groups reviews by theme to surface product issues and drafts replies for approval; it never writes, edits or selectively hides reviews.",
        dataNeeded:
          "Reviews platform (Yotpo, Okendo or similar), product catalogue, return reasons",
        effort: "Low",
      },
    ],
    regulations: [
      {
        name: "PCI DSS",
        note: "Card data must stay out of prompts, transcripts and logs; support agents should work from tokenised order references, never card numbers.",
      },
      {
        name: "FTC rule on fake reviews and testimonials (USA)",
        note: "The rule bars fake reviews, including AI-generated ones, and review suppression, so AI can summarise and reply to reviews but not write them.",
      },
      {
        name: "FTC Act and advertising substantiation",
        note: "Every claim AI drafts in product copy must be truthful and supportable, and the FTC has acted against unsupported claims about AI itself.",
      },
      {
        name: "UK DMCC Act and EU consumer protection law",
        note: "Fake reviews and misleading product information are banned in the UK and EU whoever, or whatever, wrote the copy.",
      },
      {
        name: "GDPR, UK GDPR, CCPA and marketing consent rules",
        note: "Personalisation relies on profiling and consent, so email and SMS automation must honour opt-ins, suppression lists and data subject requests.",
      },
    ],
    risks: [
      {
        title: "Confident wrong answers about orders",
        body: "Bots that guess delivery dates do real damage. Agents should answer only from live order and carrier data, cite it, and hand over when the data is missing.",
      },
      {
        title: "Unapproved refunds and discounts",
        body: "An agent with write access can give away margin. Reading orders is open; refunds, cancellations and discount codes sit behind value limits and human confirmation.",
      },
      {
        title: "Invented product claims",
        body: "AI copy can add ‘waterproof’ or ‘organic’ where the spec says neither. Claims are checked against source data and flagged for a merchandiser before anything publishes.",
      },
      {
        title: "Forecasts nobody trusts",
        body: "A black-box number gets ignored. We show the drivers and ranges, backtest against past seasons and leave planners in control of the final purchase order.",
      },
    ],
    systems: [
      "Shopify and Shopify Plus",
      "BigCommerce",
      "Klaviyo",
      "Gorgias",
      "Zendesk",
      "NetSuite",
      "Loop Returns",
      "Akeneo or another PIM",
      "Google Merchant Center",
      "Amazon Seller Central",
    ],
    howWeStart: [
      {
        title: "Workshop with support, merchandising and marketing",
        body: "One facilitated day scoring catalogue content, ticket automation, forecasting and lifecycle ideas against value, data readiness and risk. $3,500 for most brands, $8,000 for enterprise retailers.",
        href: "/ai-automation/ai-use-case-workshop",
      },
      {
        title: "Build the first grounded agent",
        body: "Most brands start with a WISMO and returns agent wired to orders and the helpdesk, with gated writes and a clean handover to people. Scoped once the shortlist is agreed.",
        href: "/ai-automation/ai-agents-chatbots",
      },
      {
        title: "Extend into content and lifecycle",
        body: "Product content, segmentation and Klaviyo flow variants come next, with approval steps so every claim and every send passes a person first.",
        href: "/ai-automation/ai-for-sales-marketing",
      },
    ],
    faqs: [
      {
        question: "Can AI write our product descriptions without hurting SEO?",
        answer:
          "Yes, if it works from real product data and your style guide rather than producing generic filler. Thin, near-identical descriptions across variants are the usual failure. We set up prompts per category, check claims against specs and have a merchandiser approve batches, so product pages become more specific rather than more repetitive.",
      },
      {
        question: "Should a support agent be allowed to issue refunds?",
        answer:
          "Only within limits you set. A well-designed agent reads orders freely but needs explicit confirmation for refunds, cancellations and address changes, with value caps and exceptions sent to a person. Motion 8 Agency used that pattern with a DTC brand running a small support team, where gated writes mattered as much as accurate answers.",
      },
      {
        question: "Can we use AI to respond to customer reviews?",
        answer:
          "Yes for replies, no for the reviews themselves. AI can draft responses for a person to approve and group reviews by theme to surface product problems. It should never write reviews, invent testimonials or hide negative ones, which the FTC’s rule and UK and EU consumer law treat as deceptive practices.",
      },
      {
        question: "Is our data good enough for demand forecasting?",
        answer:
          "Often yes for core lines with several seasons of clean sales history. New products, heavy promotions and stockouts that hide real demand make it harder. The readiness audit checks sales history, inventory accuracy and promotion records before anyone builds a model, which avoids paying for a forecast the buying team will never trust.",
      },
      {
        question: "Do we need to tell shoppers they’re talking to AI?",
        answer:
          "In the EU, the AI Act requires chatbots to make clear people are interacting with AI unless that is obvious, and being upfront is sensible everywhere. We label the assistant, offer a route to a person and keep transcripts free of card data. Your counsel should confirm the exact wording for each market you sell into.",
      },
      {
        question: "Should we build a custom agent or use our helpdesk’s AI features?",
        answer:
          "Start with what you already pay for if it can read your order data and follow your policies. A custom agent makes sense when you need several systems joined, gated actions or tighter control over answers. The use-case workshop compares both options plainly, and the shortlist may well recommend buying rather than building.",
      },
    ],
    relatedPosts: [
      "ai-customer-support-agent-build-vs-buy",
      "shopify-plus-migration-checklist",
      "rag-vs-fine-tuning",
    ],
    relatedCases: ["support-automation-with-escalation"],
  },
  {
    slug: "real-estate",
    name: "Real estate",
    metaTitle: "AI Consulting for Real Estate | Motion 8 Agency",
    metaDescription:
      "AI consulting for brokerages, property managers and CRE firms: listing copy, maintenance triage and lease abstraction, with Fair Housing and FCRA risk handled.",
    h1: "AI Consulting for Real Estate Firms",
    lede: "Real estate runs on documents and messages: listings to write, leases to read, maintenance requests at midnight and leads that go cold within the hour. AI handles a lot of that well. It also sits close to some of the most regulated decisions in business, who gets shown a home and who gets approved for one, so where it stops matters as much as what it does.",
    answer:
      "AI helps real estate teams with the document- and message-heavy work: drafting listing descriptions from property data, triaging tenant maintenance requests, abstracting key terms from leases and answering lead enquiries quickly. Because housing decisions are tightly regulated, AI should not choose who sees an ad or who gets a tenancy without human review and fair housing testing.",
    whoFor: [
      "Residential brokerages and teams working from MLS feeds and a CRM such as Salesforce or Follow Up Boss",
      "Property managers running Yardi, AppFolio, Buildium or Entrata across hundreds or thousands of units",
      "Commercial real estate owners, asset managers and brokers handling lease portfolios and deal documents",
      "Developers and operators in the UAE, UK and Australia marketing to international buyers and tenants",
    ],
    useCases: [
      {
        title: "Listing description drafts",
        problem:
          "Agents rewrite near-identical descriptions for every listing, and quality depends on who happened to write it.",
        approach:
          "AI drafts descriptions from MLS fields, photos and agent notes, screened for language that could signal a preference about protected characteristics; the listing agent edits and approves.",
        dataNeeded: "MLS listing data, photos, agent notes, brokerage style guide",
        effort: "Low",
      },
      {
        title: "Tenant maintenance triage",
        problem:
          "Requests arrive by portal, text and email with vague descriptions, and emergencies sit in the same queue as dripping taps.",
        approach:
          "AI classifies urgency and trade, asks follow-up questions and suggests simple fixes, while gas, flooding and other emergencies go straight to on-call staff.",
        dataNeeded:
          "Work orders and history (Yardi, AppFolio, Buildium), vendor list, emergency rules",
        effort: "Low",
      },
      {
        title: "Lease abstraction",
        problem:
          "Key dates, rent steps, options and recovery clauses are buried in long leases and amendments, and abstracting them by hand takes hours per lease.",
        approach:
          "AI extracts terms into your abstract template with a citation to the source clause, and a lease administrator verifies each field before it enters the system of record.",
        dataNeeded:
          "Lease PDFs and amendments, abstract template, Yardi or Argus records",
        effort: "Medium",
      },
      {
        title: "Lead response and showing scheduling",
        problem:
          "Portal and website enquiries arrive at all hours, and slow replies lose leads to whichever agent answers first.",
        approach:
          "An assistant answers factual questions about the listing, offers showing slots and passes qualified leads to an agent; it treats every enquirer the same and never steers people toward or away from neighbourhoods.",
        dataNeeded: "Listing data, agent calendars, CRM (Salesforce, Follow Up Boss)",
        effort: "Medium",
      },
      {
        title: "Renewal and arrears correspondence",
        problem:
          "Renewal offers, rent reminders and arrears letters are produced by hand, so wording and timing vary across the portfolio.",
        approach:
          "AI drafts letters from ledger and lease data using approved templates; staff review anything involving arrears, disputes or statutory notice periods before it goes out.",
        dataNeeded: "Tenant ledgers, lease terms, approved notice templates",
        effort: "Low",
      },
      {
        title: "Investment memo first drafts",
        problem:
          "Analysts spend days pulling rent rolls, comparables and market notes into investment committee memos.",
        approach:
          "AI assembles a first draft from rent rolls, licensed comps and underwriting outputs with sources linked; analysts own the numbers and the conclusions.",
        dataNeeded:
          "Rent rolls, CoStar or other comps data (subject to licence), Argus outputs, prior memos",
        effort: "Medium",
      },
    ],
    regulations: [
      {
        name: "Fair Housing Act (USA)",
        note: "Listing copy, ad delivery and chat assistants must not express preferences or treat people differently on protected characteristics, whether a person or a model produced them.",
      },
      {
        name: "HUD guidance on algorithmic advertising (withdrawn 2025)",
        note: "HUD withdrew its 2024 guidance on algorithm-targeted housing ads in 2025; the Fair Housing Act still applies, so check current status of screening guidance with counsel.",
      },
      {
        name: "Fair Credit Reporting Act (FCRA)",
        note: "Tenant screening reports are consumer reports, so accuracy duties and adverse action notices apply whether or not AI scores the applicant.",
      },
      {
        name: "MLS rules and data licences",
        note: "IDX, VOW and MLS participation rules limit how listing data can be used and displayed, which needs checking before it feeds an AI system.",
      },
      {
        name: "UK, EU and Australian equality and consumer law",
        note: "Discrimination law, data protection and rules against misleading property information apply to AI-drafted listings and lettings decisions in these markets too.",
      },
    ],
    risks: [
      {
        title: "Discriminatory language in listings",
        body: "Models trained on old listings can reproduce phrases about the ideal buyer or neighbourhood character. We add a language screen, train agents on what to watch for and keep a person as final approver.",
      },
      {
        title: "Automated screening decisions",
        body: "Scoring applicants on past outcomes can reproduce past bias. We keep AI on completeness checks and document organisation, with criteria documented, tested for disparate impact and applied by people.",
      },
      {
        title: "Shared pricing algorithms",
        body: "Rent-setting tools that pool competitors’ non-public data have drawn US antitrust action. We keep pricing analysis on your own and public data and recommend counsel review any third-party tool.",
      },
      {
        title: "Missed emergencies in maintenance",
        body: "A triage model that misreads a gas smell as routine is a safety failure. Emergency keywords bypass the model entirely and page on-call staff, and triage accuracy is reviewed weekly at launch.",
      },
    ],
    systems: [
      "Yardi",
      "AppFolio",
      "Buildium",
      "Entrata",
      "MLS feeds (RESO Web API)",
      "Salesforce",
      "Follow Up Boss",
      "Argus Enterprise",
      "CoStar",
      "DocuSign",
    ],
    howWeStart: [
      {
        title: "Readiness audit across listings, leasing and operations",
        body: "We review your property management system, CRM, MLS data licences and document stores, then rank the use cases that are safe and worth doing first. $2,500 for small brokerages, $7,500 for growth-stage firms, enterprise portfolios from $25,000.",
        href: "/ai-automation/ai-readiness-audit",
      },
      {
        title: "Fair housing guardrails in writing",
        body: "A $3,000 policy pack covers approved tools, review steps for listing copy and ads, and the rule that screening decisions stay with people. Larger operators can take a $20,000–$60,000 framework built with counsel.",
        href: "/ai-automation/ai-governance-policy",
      },
      {
        title: "Automate the first workflow",
        body: "Maintenance triage or lease abstraction usually comes first, connected to Yardi, AppFolio or Buildium with human sign-off built in. Scoped once the audit has chosen the pilot.",
        href: "/ai-automation/workflow-automation",
      },
    ],
    faqs: [
      {
        question: "Can AI write our listing descriptions safely?",
        answer:
          "Yes, with review. AI drafts quickly from MLS data and agent notes, but it can slip in phrases about the ideal buyer or the neighbourhood’s character that raise fair housing concerns. We build a screen for risky language, brief agents on what to look for and keep the listing agent as the final approver on every description.",
      },
      {
        question: "Should we use AI to screen tenants?",
        answer:
          "Be cautious. Screening falls under the Fair Housing Act and, where reports are used, the FCRA, and models trained on past outcomes can reproduce old bias. AI can organise applications and check completeness, but approval criteria should be documented, tested for disparate impact and applied by people. Your counsel should review any screening tool first.",
      },
      {
        question: "What does AI lease abstraction actually save?",
        answer:
          "The first pass. AI pulls dates, rent schedules, options and recovery terms into your template with a link to each clause, so administrators verify rather than read every page. How much time that saves depends on lease complexity and scan quality, which is why we pilot on a sample of your own leases before committing.",
      },
      {
        question: "Can it work with Yardi, AppFolio or Buildium?",
        answer:
          "Generally yes, through each platform’s APIs, exports or approved integrations, though access differs by product and plan. We confirm what your subscription exposes during the audit, then design workflows that read data freely and write back only through approved paths, such as creating a draft work order for staff to confirm.",
      },
      {
        question: "Is it safe to use AI to target property ads?",
        answer:
          "Targeting is where the risk concentrates. Ad delivery algorithms can skew who sees a listing by protected characteristics even when you never chose them, which is why major platforms restrict targeting for housing ads. We keep AI on creative and copy, and leave audience decisions to people working within each platform’s housing ad rules.",
      },
      {
        question: "We operate in the UAE and UK as well as the US. Does one approach work?",
        answer:
          "The workflows travel; the rules do not. Listing copy, maintenance triage and lease abstraction look similar across markets, but equality law, data protection and listing rules differ. Motion 8 Agency works across the USA, UAE and India and maps each market’s requirements for your counsel to confirm before rollout.",
      },
    ],
    relatedPosts: [
      "ai-readiness-checklist-small-business",
      "rag-vs-fine-tuning",
      "how-to-choose-an-ai-consultant",
    ],
    relatedCases: [],
  },
  {
    slug: "hospitality",
    name: "Hospitality",
    metaTitle: "AI Consulting for Hospitality | Motion 8 Agency",
    metaDescription:
      "AI consulting for hotels, restaurant groups and travel operators: guest messaging, review replies, menu and labour forecasting, and revenue management support.",
    h1: "AI Consulting for Hotels, Restaurants and Hospitality",
    lede: "Hospitality is a people business run on thin margins. Front desks answer the same questions all day, managers reply to reviews at midnight and rosters are built on gut feel. AI can take on the repetitive layer so staff spend their time on guests, provided it is wired into the systems that hold bookings, covers and rates.",
    answer:
      "AI helps hospitality operators where guest volume and thin margins meet: answering pre-arrival and in-stay messages, drafting review replies, forecasting covers and labour by shift, reducing food waste and giving revenue managers sharper pricing inputs. It works best connected to your PMS, POS and booking data, with staff owning anything involving refunds, allergies or complaints.",
    whoFor: [
      "Independent and boutique hotels and small groups on OPERA, Cloudbeds or Mews",
      "Multi-site restaurant groups running Toast, SevenRooms or OpenTable alongside a scheduling tool such as 7shifts",
      "Tour, travel and leisure operators handling bookings and guest questions across time zones",
      "Operators in the UAE, Europe, the UK and North America serving international guests in several languages",
    ],
    useCases: [
      {
        title: "Guest messaging across the stay",
        problem:
          "Front desks field the same questions about check-in, parking and Wi-Fi across text, WhatsApp, email and OTA inboxes.",
        approach:
          "An assistant answers from your property information and reservation data in the guest’s language, handles simple requests and passes complaints, refunds and anything sensitive to staff.",
        dataNeeded:
          "PMS reservations (OPERA, Cloudbeds, Mews), property FAQs, messaging channels",
        effort: "Low",
      },
      {
        title: "Review response drafting",
        problem:
          "Hundreds of reviews across Google, Tripadvisor and booking sites go unanswered or get the same copied reply.",
        approach:
          "AI drafts replies that address what the guest actually raised and flags operational issues for managers; a manager approves each reply, and negative reviews are never suppressed or gated.",
        dataNeeded: "Review feeds, property or venue details, escalation rules",
        effort: "Low",
      },
      {
        title: "Cover and labour forecasting",
        problem:
          "Rosters are built from last week’s instinct, leaving some shifts short and others overstaffed.",
        approach:
          "Covers are forecast by daypart from POS history, reservations, local events and weather, and turned into suggested rosters a manager adjusts within labour rules and budget.",
        dataNeeded:
          "POS sales (Toast), reservations (SevenRooms, OpenTable), scheduling (7shifts), events calendar",
        effort: "Medium",
      },
      {
        title: "Menu engineering and prep forecasting",
        problem:
          "Kitchens over-prep to avoid running out, and menu changes rely on instinct more than item-level margin.",
        approach:
          "AI combines item sales, recipe costs and forecasts to suggest prep quantities and flag low-margin dishes; chefs make the calls, and allergen information always comes from verified recipe records.",
        dataNeeded: "POS item sales, recipe and cost data, inventory counts",
        effort: "Medium",
      },
      {
        title: "Revenue management inputs",
        problem:
          "Smaller hotels set rates by habit and manual competitor checks while pace and pickup data sit unused in the PMS.",
        approach:
          "AI summarises pace, pickup, events and competitor rates into rate recommendations a revenue manager accepts or rejects, with displayed prices including mandatory fees.",
        dataNeeded:
          "PMS pace and pickup data, channel manager (SiteMinder), rate-shopping data, event calendar",
        effort: "High",
      },
      {
        title: "Group and event enquiry handling",
        problem:
          "Requests for weddings, conferences and group stays arrive as long emails and wait days for a first quote.",
        approach:
          "AI extracts dates, numbers, room blocks and requirements into a structured brief and drafts a proposal from your packages; sales staff confirm availability and pricing before sending.",
        dataNeeded:
          "Enquiry inbox, packages and rate sheets, availability from the PMS or sales and catering system",
        effort: "Low",
      },
    ],
    regulations: [
      {
        name: "PCI DSS",
        note: "Cards held on file or taken by phone must stay out of AI conversations, transcripts and logs; assistants should hand payment to a secure link or to staff.",
      },
      {
        name: "GDPR and UK GDPR for guest data",
        note: "Guest profiles, preferences and marketing consent need a lawful basis, and dietary or accessibility notes can reveal health data that needs extra care.",
      },
      {
        name: "EU AI Act transparency obligations",
        note: "Since August 2026, chatbots must make clear guests are dealing with AI unless it is obvious, and some AI-generated content must be marked or labelled.",
      },
      {
        name: "Allergen information rules (UK and EU)",
        note: "Food businesses must provide accurate allergen information, including the UK’s Natasha’s Law for prepacked food, so it must come from verified recipes, never an AI guess.",
      },
      {
        name: "FTC rules on fees and fake reviews (USA)",
        note: "Short-term lodging prices must include mandatory fees in the total shown, and fake or suppressed reviews are banned, which constrains AI pricing displays and review tools.",
      },
    ],
    risks: [
      {
        title: "Wrong answers about allergens or accessibility",
        body: "An assistant guessing whether a dish contains nuts is a safety risk. It answers only from verified data and otherwise sends the question straight to staff.",
      },
      {
        title: "Promises the property cannot keep",
        body: "Bots that agree to late check-out or upgrades create conflict at the desk. We limit what the assistant can commit to and route those requests to staff for approval.",
      },
      {
        title: "Generic replies that hurt the brand",
        body: "Templated review responses read as indifference. Drafts must reference what the guest said, follow your house style and stay under manager approval.",
      },
      {
        title: "Rate decisions on bad inputs",
        body: "Recommendations built on incomplete pace data or a missed event can cost revenue. We start with recommendations rather than automated rate pushes and track accuracy before handing over more control.",
      },
    ],
    systems: [
      "Oracle OPERA Cloud",
      "Cloudbeds",
      "Mews",
      "SiteMinder",
      "Toast",
      "SevenRooms",
      "OpenTable",
      "7shifts",
      "WhatsApp Business",
      "Google Business Profile and Tripadvisor",
    ],
    howWeStart: [
      {
        title: "Workshop with operations, revenue and F&B leads",
        body: "One facilitated day to rank guest messaging, review replies, forecasting and revenue ideas on value, data readiness and risk. $3,500 for independents and small groups, $8,000 for enterprise operators.",
        href: "/ai-automation/ai-use-case-workshop",
      },
      {
        title: "Build the guest messaging assistant",
        body: "Grounded in your property data and PMS, with limits on what it can promise and a handover to staff for payments, complaints and allergies. Scoped once the shortlist is set.",
        href: "/ai-automation/ai-agents-chatbots",
      },
      {
        title: "Train the teams who will use it",
        body: "Hands-on training for front desk, reservations and managers on reviewing AI drafts and handling guest data properly. $2,500, $4,500 or $9,000 depending on format.",
        href: "/ai-automation/ai-training-for-teams",
      },
    ],
    faqs: [
      {
        question: "Can an AI assistant handle guest messages in several languages?",
        answer:
          "Yes. Current models handle the major guest languages well, and the assistant answers from your property information rather than inventing details. We test each language with native speakers on your team where possible, label the assistant as AI and route complaints, payments and anything about allergies or accessibility to a person.",
      },
      {
        question: "Will AI-written review replies hurt our ratings?",
        answer:
          "Not if they read like someone paying attention. The real risk is identical, generic replies. Drafts should pick up what the guest actually mentioned, follow your house style and go out only after a manager approves them. AI must never write reviews or hide negative ones, which consumer rules in many markets prohibit.",
      },
      {
        question: "Can AI forecast covers and staffing for our restaurants?",
        answer:
          "Usually, if you have reliable POS and reservation history. Forecasts improve with events, weather and holiday data, and work best as suggested rosters that managers adjust within labour law and budget. We backtest against past weeks first so managers can see how close the forecast would have been before relying on it.",
      },
      {
        question: "Should AI set our room rates automatically?",
        answer:
          "Not at first. Start with recommendations a revenue manager accepts or rejects, built from pace, pickup, events and competitor rates, and track how often they were right. Automated rate pushes make sense only once that record exists. Displayed prices must also include mandatory fees where rules such as the FTC’s fee rule apply.",
      },
      {
        question: "How do we keep guest card data safe with AI in the loop?",
        answer:
          "Keep cards out of the conversation entirely. Assistants should never ask for or accept card numbers in chat; payments go through a secure link or your PMS payment flow, and transcripts are redacted. That stops PCI DSS scope spreading into your AI tools. Motion 8 Agency designs that boundary before any assistant goes live.",
      },
      {
        question: "We are a small hotel group. Where should we start?",
        answer:
          "With guest messaging or review replies. Both use data you already have, show value quickly and carry low risk when staff approve sensitive responses. The use-case workshop confirms the order, and forecasting or revenue work follows once the basics run well and your PMS data has been checked for gaps.",
      },
    ],
    relatedPosts: [
      "ai-customer-support-agent-build-vs-buy",
      "ai-readiness-checklist-small-business",
      "ai-consulting-cost",
    ],
    relatedCases: [],
  },
];
