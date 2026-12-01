import type { IndustryPage } from "./types";

export const industries: IndustryPage[] = [
  {
    slug: "professional-services",
    name: "Professional services",
    metaTitle: "AI Consulting for Professional Services | Motion 8 Agency",
    metaDescription:
      "AI consulting for consultancies, agencies and architects: proposal drafting from past work, resourcing forecasts, knowledge search, with client data kept safe.",
    h1: "AI Consulting for Professional Services Firms",
    lede: "A firm sells what its people know, and most of that knowledge is buried in old proposals, finished deliverables and partners’ inboxes. We help consultancies, agencies and design firms put AI to work on the unbillable hours, without leaking a single client’s confidential work into another’s.",
    answer:
      "AI helps a professional services firm by drafting proposals and RFP responses from past winning work, finding prior deliverables in seconds, forecasting utilisation from the pipeline and cleaning up timesheet and SOW admin. The work that matters is permissions: every answer must respect which client owns what, and a senior person still signs anything that goes out.",
    whoFor: [
      "Management, strategy and IT consultancies from 20 to 500 people",
      "Marketing, creative and digital agencies running retainers and projects side by side",
      "Architecture, engineering and design firms with large archives of drawings, specs and reports",
      "Operations and practice leads in the USA, UK/EU, Canada, Australia and the UAE",
    ],
    useCases: [
      {
        title: "Proposal and RFP drafting from past wins",
        problem:
          "Bid teams rebuild the same credentials, methodology and team bios for every RFP, often under a deadline measured in days, and rarely find the best past answer.",
        approach:
          "A retrieval assistant pulls the closest approved answers, case write-ups and CVs from your bid library and drafts a first response mapped to the RFP’s questions; a bid lead edits, checks claims and owns the submission.",
        dataNeeded:
          "Past proposals and RFP responses, approved case write-ups, staff CVs (SharePoint, Google Drive or Notion)",
        effort: "Medium",
      },
      {
        title: "Knowledge retrieval across past deliverables",
        problem:
          "Consultants rebuild analyses and agencies redo research that a colleague finished last year, because nobody can find it or knows it exists.",
        approach:
          "Search over the document archive that answers in plain language and cites the source file, filtered by the user’s existing access rights so client-restricted folders stay restricted.",
        dataNeeded:
          "Deliverable archive with folder permissions intact (SharePoint, Google Drive, Notion, Confluence)",
        effort: "Medium",
      },
      {
        title: "Utilisation and resourcing forecasts",
        problem:
          "Resourcing is a weekly spreadsheet negotiation, and leaders find out about a bench or an overload only when it shows in the month-end numbers.",
        approach:
          "A forecast that combines weighted pipeline, signed SOWs and booked time to flag likely over- and under-utilisation by role weeks ahead; resource managers make the staffing calls.",
        dataNeeded:
          "CRM pipeline (HubSpot or Salesforce), resource plans and timesheets (Kantata, Harvest, Float)",
        effort: "High",
      },
      {
        title: "Timesheet and SOW admin",
        problem:
          "Missing timesheets, time logged to the wrong code and SOWs that drift from what was sold all leak margin and delay invoicing.",
        approach:
          "Automated nudges and suggested time entries from calendars and project activity, plus a check that compares logged work against SOW scope and flags overruns to the project lead before they become write-offs.",
        dataNeeded:
          "Timesheets (Harvest, Kantata), SOW documents, project codes, calendar data",
        effort: "Low",
      },
      {
        title: "Meeting notes to client-ready actions",
        problem:
          "Workshop and status-call notes are written up late, inconsistently, or not at all, and actions fall between the client and the team.",
        approach:
          "Approved transcription produces a draft summary, decisions and owner-assigned actions in the firm’s template; the engagement lead reviews before anything reaches the client.",
        dataNeeded:
          "Meeting recordings or transcripts (Teams, Zoom, Google Meet), project templates",
        effort: "Low",
      },
      {
        title: "Brief and scope quality checks",
        problem:
          "Vague briefs and loosely worded scopes are where disputes and unpaid rework start, yet they are rarely checked against what the firm has learned before.",
        approach:
          "An assistant reviews incoming briefs and draft SOWs against your past change requests and scoping guidelines, listing ambiguous deliverables and missing assumptions for the account lead to resolve.",
        dataNeeded:
          "Historic SOWs, change-request logs, scoping guidelines",
        effort: "Low",
      },
    ],
    regulations: [
      {
        name: "Client contracts, NDAs and IP clauses",
        note: "Many MSAs restrict where client data may be processed and who owns deliverables; check them before any client material goes into an AI tool.",
      },
      {
        name: "GDPR and UK GDPR",
        note: "Personal data in client files, CVs and CRM records needs a lawful basis, processor agreements with AI vendors and limits on reuse across clients.",
      },
      {
        name: "Copyright in AI-assisted work",
        note: "The US Copyright Office has said purely AI-generated material is not protected, which matters where contracts assign IP in deliverables to the client.",
      },
      {
        name: "EU AI Act transparency duties",
        note: "Since August 2026, deepfake images, audio and video made for EU audiences must be disclosed as AI-generated, so agencies need a labelling step.",
      },
      {
        name: "Professional body and insurer expectations",
        note: "Some professional bodies and indemnity insurers expect a human professional to stand behind advice and designs; confirm yours before automating sign-off steps.",
      },
    ],
    risks: [
      {
        title: "One client’s work surfacing in another’s answer",
        body: "We build retrieval on your existing permission model, test it with cross-client queries before launch and keep ethical-wall folders out of shared indexes entirely.",
      },
      {
        title: "Proposals that overclaim",
        body: "Drafts cite the source of every credential and case reference, and the bid lead confirms each claim, so a model cannot invent a project you never delivered.",
      },
      {
        title: "Forecasts trusted more than they deserve",
        body: "Resourcing forecasts show their inputs and confidence, and we compare them against actual utilisation for several weeks before anyone staffs from them.",
      },
      {
        title: "Shadow AI on client documents",
        body: "Staff are already pasting client material into personal tools. A short policy, an approved-tools list and training remove the reason to.",
      },
    ],
    systems: [
      "HubSpot",
      "Salesforce",
      "Kantata",
      "Harvest",
      "Float",
      "Notion",
      "SharePoint",
      "Google Drive",
      "Microsoft Teams",
      "Xero or QuickBooks",
    ],
    howWeStart: [
      {
        title: "Shortlist the use cases in one day",
        body: "A facilitated workshop with partners, bid, delivery and ops leads to score proposal, knowledge and resourcing ideas on value and client-data risk. $3,500 for smaller firms, $8,000 enterprise.",
        href: "/ai-automation/ai-use-case-workshop",
      },
      {
        title: "Set the client-data rules",
        body: "An AI usage policy written around your client contracts: what may go into which tool, how deliverables are reviewed and who approves new uses. The policy pack is $3,000, for your counsel to adopt.",
        href: "/ai-automation/ai-governance-policy",
      },
      {
        title: "Build the first workflow",
        body: "Motion 8 Agency engineers build the first agreed workflow, often the proposal library or timesheet automation, connected to your CRM and PSA tools. Scoped after a call.",
        href: "/ai-automation/workflow-automation",
      },
    ],
    faqs: [
      {
        question: "Can AI write our proposals for us?",
        answer:
          "It can write a strong first draft, not a finished proposal. The real gain comes from retrieving your best past answers, case write-ups and CVs quickly and mapping them to the RFP’s questions. Your bid lead still tailors the argument, checks every claim and owns pricing, because evaluators reward specificity that only your team can supply.",
      },
      {
        question: "How do we stop client confidential material leaking between accounts?",
        answer:
          "By building on the access rights you already have. Retrieval only searches what the signed-in person can open, restricted client folders are excluded from shared indexes, and we test with deliberate cross-client questions before launch. Enterprise AI tools that do not train on your data are a baseline, not the whole answer.",
      },
      {
        question: "Do our client contracts allow us to use AI on their work?",
        answer:
          "Often yes, sometimes with conditions, occasionally no. Some MSAs limit data location, subprocessors or the use of third-party tools. We help you inventory which clients and contract terms are affected and design workflows around them; interpreting the contracts themselves stays with your legal counsel.",
      },
      {
        question: "Will AI reduce our billable hours?",
        answer:
          "It mainly reduces unbillable hours: bid writing, searching for past work, chasing timesheets and writing up notes. Where it speeds up billable delivery, firms decide how to price that, whether through fixed fees, value pricing or more capacity per person. That is a commercial decision we can model with you, not one AI makes.",
      },
      {
        question: "We use Kantata and HubSpot. Do we need new software?",
        answer:
          "Usually not. Most of the useful work connects tools you already run: pipeline from HubSpot or Salesforce, resourcing and time from Kantata or Harvest, documents from SharePoint or Notion. We recommend new software only when an existing tool cannot expose the data needed, and explain the reasoning in writing.",
      },
      {
        question: "Can a 30-person agency justify this?",
        answer:
          "Yes, if it starts small. A single workshop or a policy pack plus one automation, such as timesheet nudges or a searchable proposal library, is a contained spend with a clear test. Larger resourcing forecasts make more sense once you have clean time and pipeline data, which smaller firms often build first.",
      },
    ],
    relatedPosts: [
      "rag-vs-fine-tuning",
      "how-to-choose-an-ai-consultant",
      "ai-consulting-cost",
    ],
    relatedCases: [],
  },
  {
    slug: "recruitment-staffing",
    name: "Recruitment and staffing",
    metaTitle: "AI Consulting for Recruitment & Staffing | Motion 8 Agency",
    metaDescription:
      "AI consulting for recruiters and staffing firms: CV matching with bias controls, scheduling and ATS re-engagement, built for NYC LL144 and the EU AI Act.",
    h1: "AI Consulting for Recruitment and Staffing",
    lede: "Recruitment is one of the few areas where AI law already has teeth. We help agencies, staffing firms and in-house talent teams use AI to move faster on sourcing, screening and admin, with the bias testing, candidate notices and human decisions regulators now expect.",
    answer:
      "AI helps recruiters by parsing CVs, ranking candidates against a role, writing job ads, scheduling interviews and re-engaging past candidates already sitting in the ATS. Because hiring decisions are regulated, screening tools need bias testing, candidate transparency and a recruiter making the actual decision, especially under NYC Local Law 144 and the EU AI Act.",
    whoFor: [
      "Agency recruiters and executive search firms working across permanent and contract roles",
      "Staffing firms placing high volumes of temporary, contract and shift workers",
      "In-house talent acquisition teams in mid-market and enterprise employers",
      "Firms hiring into New York City, the EU or the UK where AI hiring rules apply",
    ],
    useCases: [
      {
        title: "CV parsing and candidate matching with bias controls",
        problem:
          "Recruiters skim hundreds of CVs per role, inconsistently, and strong candidates with unusual career paths get missed.",
        approach:
          "Structured extraction of skills and experience, then a ranked shortlist with the reasons shown; protected characteristics and proxies are excluded, outcomes are monitored for adverse impact and a recruiter decides who progresses.",
        dataNeeded:
          "CVs and applications, job requirements, historic shortlist outcomes for testing (Bullhorn, Greenhouse, Lever)",
        effort: "High",
      },
      {
        title: "Candidate re-engagement from the ATS",
        problem:
          "Agencies pay to source candidates they already have, because thousands of past applicants sit unsearched in the database.",
        approach:
          "Semantic search across the ATS surfaces past candidates who fit a new role, then drafts personalised outreach that a consultant reviews, sent only where consent and retention rules allow.",
        dataNeeded:
          "ATS candidate records with consent and last-contact dates (Bullhorn, Vincere, Greenhouse)",
        effort: "Medium",
      },
      {
        title: "Job ad writing and inclusive-language review",
        problem:
          "Job ads are copied from old ads, stuffed with requirements nobody checks and written in language that narrows the applicant pool.",
        approach:
          "Drafts ads from the intake notes and role scorecard, flags exclusionary or inflated requirements and adapts the copy for each job board; the hiring manager approves the final version.",
        dataNeeded:
          "Intake notes, role scorecards, past ads and their applicant volumes",
        effort: "Low",
      },
      {
        title: "Interview scheduling and candidate updates",
        problem:
          "Coordinating panels across calendars and time zones takes days of email, and candidates drop out while waiting to hear back.",
        approach:
          "An assistant offers slots from live calendars, books and reschedules, and sends status updates at each stage, handing anything sensitive or unusual to a coordinator.",
        dataNeeded:
          "Interviewer calendars (Google or Microsoft 365), ATS stages, message templates",
        effort: "Low",
      },
      {
        title: "Interview notes and scorecard drafting",
        problem:
          "Interviewers submit scorecards late or thinly, so debriefs rely on memory and decisions are hard to explain later.",
        approach:
          "With candidate consent, transcripts are summarised against the structured scorecard criteria for the interviewer to edit and submit; the AI does not score or recommend hire or reject.",
        dataNeeded:
          "Interview transcripts with consent, structured scorecards, ATS feedback forms",
        effort: "Medium",
      },
      {
        title: "Contractor compliance and timesheet admin",
        problem:
          "Staffing back offices chase right-to-work documents, certifications and timesheets by hand across hundreds of active placements.",
        approach:
          "Automated document collection and expiry reminders, plus checks that flag missing or mismatched timesheets before payroll; compliance staff approve every exception.",
        dataNeeded:
          "Placement records, compliance documents and expiry dates, timesheet and payroll exports",
        effort: "Medium",
      },
    ],
    regulations: [
      {
        name: "NYC Local Law 144",
        note: "Employers and agencies using automated employment decision tools for NYC roles need an independent bias audit within the past year, a published summary and candidate notice.",
      },
      {
        name: "EU AI Act",
        note: "AI that targets job ads, filters applications or evaluates candidates is high-risk from December 2027; workplace emotion recognition has been banned since 2025.",
      },
      {
        name: "GDPR Article 22",
        note: "Candidates have rights around solely automated decisions with significant effects, which is why a recruiter must make and be able to explain the decision.",
      },
      {
        name: "US anti-discrimination law",
        note: "Title VII and the ADA apply to AI selection tools; the EEOC removed its AI technical assistance in January 2025, but the law is unchanged, so check with counsel.",
      },
      {
        name: "State AI hiring laws",
        note: "Illinois regulates AI video interviews and, since 2026, discriminatory AI use in hiring; Colorado and others are legislating, so check current status with counsel.",
      },
    ],
    risks: [
      {
        title: "Matching that reproduces past bias",
        body: "Models trained on who you hired before can learn who you excluded before. We remove proxy features, test selection rates by group and set a review cadence before and after launch.",
      },
      {
        title: "A tool that quietly becomes the decision-maker",
        body: "If recruiters accept every top-ranked candidate, the tool is deciding. We design the workflow so reasons are visible, overrides are easy and decisions are logged against a named person.",
      },
      {
        title: "Re-contacting people who did not agree to it",
        body: "Outreach is filtered by consent status, jurisdiction and retention period, and old records are flagged for deletion rather than mailed.",
      },
      {
        title: "Vendor claims you cannot verify",
        body: "Many ATS add-ons describe themselves as bias-free. We help you request audit evidence, data-use terms and model documentation before you sign.",
      },
    ],
    systems: [
      "Bullhorn",
      "Vincere",
      "Greenhouse",
      "Lever",
      "Workday Recruiting",
      "LinkedIn Recruiter",
      "Indeed",
      "Google Workspace or Microsoft 365",
      "DocuSign",
    ],
    howWeStart: [
      {
        title: "Audit your stack and data",
        body: "We review your ATS data quality, the AI features already switched on in your tools and where candidates are located. $2,500 for small firms, $7,500 growth, from $25,000 for enterprise.",
        href: "/ai-automation/ai-readiness-audit",
      },
      {
        title: "Get compliance-ready before screening",
        body: "AI inventory, risk classification and documentation for LL144, the EU AI Act and GDPR, prepared alongside your counsel and auditor. Scoped after a call.",
        href: "/ai-automation/ai-compliance-readiness",
      },
      {
        title: "Automate the low-risk work first",
        body: "Motion 8 Agency builds scheduling, job ad drafting or ATS re-engagement first, because they save hours without making hiring decisions. Scoped after a call.",
        href: "/ai-automation/workflow-automation",
      },
    ],
    faqs: [
      {
        question: "Is using AI to screen CVs legal?",
        answer:
          "Generally yes, with conditions that vary by location. NYC requires a bias audit and candidate notice, the EU AI Act treats screening tools as high-risk, and GDPR limits solely automated decisions. We help you document and test the tool so your counsel can confirm it meets the rules where you hire.",
      },
      {
        question: "Does NYC Local Law 144 apply to recruitment agencies?",
        answer:
          "It can. The law covers employers and employment agencies using automated employment decision tools to substantially assist hiring or promotion decisions for roles in New York City. Whether your specific tool and use qualify is a question for your counsel; we help gather the information they need, and coordinate with an independent auditor if required.",
      },
      {
        question: "How do you test candidate matching for bias?",
        answer:
          "We compare selection rates across demographic groups where lawful data exists, check for proxies such as postcode or graduation year, and review a sample of rankings with recruiters. Testing happens before launch and on a schedule after it. Where independent audits are legally required, the auditor must be independent of us and of you.",
      },
      {
        question: "Can AI find candidates already in our Bullhorn database?",
        answer:
          "Yes, and it is often the fastest return. Semantic search finds past candidates by skills and experience rather than exact keywords, and drafts outreach for consultants to review. We filter by consent, jurisdiction and last-contact date first, so you are not mailing people whose data you should have deleted.",
      },
      {
        question: "Will candidates know AI is involved?",
        answer:
          "They should, and in some places they must. NYC requires notice before an automated tool is used, and the EU AI Act and GDPR both carry transparency duties. We draft plain-language notices for your privacy and careers pages, and design workflows so candidates can ask for a human review.",
      },
      {
        question: "Should we buy an AI recruiting tool or build one?",
        answer:
          "Buy for commodity tasks like scheduling and parsing, where good products exist. Build or customise when matching depends on your own placement history or niche. Either way, you remain responsible for the outcome, so we help you obtain audit evidence and data terms from vendors before you commit.",
      },
    ],
    relatedPosts: [
      "how-to-choose-an-ai-consultant",
      "ai-readiness-checklist-small-business",
    ],
    relatedCases: [],
  },
  {
    slug: "education",
    name: "Education",
    metaTitle: "AI Consulting for Education & EdTech | Motion 8 Agency",
    metaDescription:
      "AI consulting for schools, universities and edtech: admissions enquiries, student support, course and assessment help, within FERPA, GDPR and integrity rules.",
    h1: "AI Consulting for Schools, Universities and EdTech",
    lede: "Students and staff are already using generative AI, with or without a policy. We help schools, colleges, universities and education companies decide where AI should support learning and administration, set the academic-integrity rules, and protect student data while doing it.",
    answer:
      "AI helps education providers answer admissions enquiries around the clock, give students instant support on policies and services, help staff draft course materials and feedback, and reduce timetabling and admin load. It needs clear academic-integrity rules, protection of student records under laws such as FERPA and GDPR, and human judgement on every grade and admissions decision.",
    whoFor: [
      "K-12 schools, academy trusts and independent school groups",
      "Colleges and universities, from admissions and student services to faculty",
      "Edtech companies and online course providers building AI into their products",
      "Corporate training and professional education providers",
    ],
    useCases: [
      {
        title: "Admissions and enquiry assistant",
        problem:
          "Admissions teams answer the same questions on entry requirements, fees, deadlines and visas thousands of times, with peaks that outstrip staffing.",
        approach:
          "A chat assistant grounded only in published admissions pages and policies answers questions and books calls or campus visits; it never makes or predicts admissions decisions and escalates individual cases to staff.",
        dataNeeded:
          "Course catalogue, admissions policies, fee schedules, CRM (Slate, Salesforce Education Cloud or HubSpot)",
        effort: "Medium",
      },
      {
        title: "Student support chat",
        problem:
          "Students cannot find answers on extensions, IT, finance or wellbeing services across dozens of web pages, so they email, queue or give up.",
        approach:
          "A support assistant that answers from the institution’s own policies and signposts the right service, with fixed handoff rules for safeguarding or wellbeing concerns that always route to a person.",
        dataNeeded:
          "Student handbook, service pages, IT and finance FAQs, safeguarding escalation procedures",
        effort: "Medium",
      },
      {
        title: "Course content drafting for faculty",
        problem:
          "Lecturers and teachers spend evenings producing reading guides, quiz banks, worked examples and differentiated materials.",
        approach:
          "Approved AI tools inside the LMS draft materials from the instructor’s own syllabus and sources; the instructor reviews accuracy and level before anything is published to students.",
        dataNeeded:
          "Syllabi, lecture notes, existing course materials (Canvas, Moodle, Blackboard, Google Classroom)",
        effort: "Low",
      },
      {
        title: "Assessment feedback support with integrity rules",
        problem:
          "Marking loads delay feedback, while staff are unsure what AI use is allowed for students or for themselves.",
        approach:
          "A clear policy defining permitted AI use per assessment, plus tools that draft rubric-aligned feedback for the marker to edit; grades remain the marker’s decision and AI-detection scores are never treated as proof of misconduct.",
        dataNeeded:
          "Rubrics, marking guides, assessment policy, LMS gradebook",
        effort: "Medium",
      },
      {
        title: "Timetabling and admin automation",
        problem:
          "Timetable changes, room clashes, attendance follow-ups and routine letters consume administrative time across departments.",
        approach:
          "Automations that flag clashes, draft parent or student communications and summarise attendance patterns for staff review; final timetable and pastoral decisions stay with staff.",
        dataNeeded:
          "Student information system (PowerSchool, Ellucian Banner, Arbor, SIMS), timetabling exports",
        effort: "Low",
      },
      {
        title: "Safe tutoring and feedback features for edtech",
        problem:
          "Edtech teams are under pressure to ship AI tutoring or feedback features while school buyers ask hard questions about data and safety.",
        approach:
          "Product design for grounded, age-appropriate AI features with content filtering, logging and teacher oversight, documented to answer procurement and data-protection questionnaires.",
        dataNeeded:
          "Product content, usage data, existing privacy and data-processing documentation",
        effort: "High",
      },
    ],
    regulations: [
      {
        name: "FERPA (US)",
        note: "Protects student education records; AI vendors handling them generally need to operate under the institution’s direct control with limits on reuse.",
      },
      {
        name: "COPPA (US)",
        note: "Governs collecting personal information from children under 13; the FTC’s 2025 rule amendments have applied since April 2026, so K-12 tools need fresh review.",
      },
      {
        name: "UK DfE generative AI guidance and product safety standards",
        note: "The Department for Education’s generative AI guidance and product safety standards (updated January 2026) set expectations for AI tools used in English schools.",
      },
      {
        name: "EU AI Act",
        note: "AI for admissions, grading or proctoring is high-risk from December 2027 after the Digital Omnibus; emotion recognition in education is already banned.",
      },
      {
        name: "GDPR, UK GDPR and the Children’s Code",
        note: "Student and child data needs a lawful basis, data protection impact assessments for higher-risk processing and age-appropriate design.",
      },
    ],
    risks: [
      {
        title: "Inaccurate answers to students",
        body: "Assistants answer only from approved institutional sources, cite the page used, and say when they do not know. Fees, deadlines and visa topics get extra review before launch.",
      },
      {
        title: "Over-reliance on AI detection",
        body: "Detection tools produce false positives, which can fall harder on some groups of students. Policies we draft treat them as one signal at most, never as proof.",
      },
      {
        title: "Safeguarding concerns raised to a chatbot",
        body: "Any message suggesting risk to a student is routed immediately to designated staff under your safeguarding procedures, and the assistant is tested against those scenarios first.",
      },
      {
        title: "Student data reaching consumer AI tools",
        body: "We help you choose education-licensed tools with appropriate data terms, block uploads of records to unapproved services and train staff on what not to paste.",
      },
    ],
    systems: [
      "Canvas",
      "Moodle",
      "Blackboard",
      "Google Workspace for Education",
      "Microsoft 365 Education",
      "PowerSchool",
      "Ellucian Banner",
      "Slate",
      "Turnitin",
      "Arbor or SIMS",
    ],
    howWeStart: [
      {
        title: "Write the AI policy",
        body: "Staff and student AI usage rules, academic-integrity guidance by assessment type and an approved-tools list, for your leadership and counsel to adopt. The policy pack is $3,000.",
        href: "/ai-automation/ai-governance-policy",
      },
      {
        title: "Train the staff who use it",
        body: "Practical sessions for teaching and administrative staff on safe, effective AI use in your LMS and office tools. $2,500 half day, $4,500 full day, $9,000 for a six-week cohort.",
        href: "/ai-automation/ai-training-for-teams",
      },
      {
        title: "Launch an enquiry or support assistant",
        body: "Motion 8 Agency builds a grounded admissions or student support assistant with escalation rules and testing before go-live. Scoped after a call.",
        href: "/ai-automation/ai-agents-chatbots",
      },
    ],
    faqs: [
      {
        question: "Should our school or university ban generative AI?",
        answer:
          "Outright bans are hard to enforce and leave students unprepared. Most institutions do better with a policy that defines permitted use per assessment, requires students to declare AI use, and redesigns some assessments to test understanding directly. The right balance depends on age group and subject, and should involve teaching staff from the start.",
      },
      {
        question: "Can AI mark student work?",
        answer:
          "It can draft feedback against a rubric, which saves markers time, but the grade should remain a human decision. Under the EU AI Act, systems that evaluate learning outcomes are high-risk, and fairness concerns apply everywhere. We design tools so the marker reviews, edits and owns every grade and comment.",
      },
      {
        question: "Is ChatGPT or Gemini FERPA compliant?",
        answer:
          "Compliance depends on the contract and configuration, not the brand. Education and enterprise editions offer data terms that consumer accounts do not. We help you compare vendor terms, data retention and training settings so your data protection lead and counsel can approve specific tools for specific uses.",
      },
      {
        question: "What should an admissions chatbot never do?",
        answer:
          "It should never make, predict or hint at an admissions decision, give individual immigration advice or answer from unofficial sources. It should answer from published policies, cite them, and hand anything about a specific application to an admissions officer. Those rules are written and tested before launch, not after.",
      },
      {
        question: "We are an edtech company. Can you help with school procurement questions?",
        answer:
          "Yes. Schools and districts increasingly ask about data use, model providers, content safety and human oversight. We help you document how your AI features work, design safeguards such as teacher controls and logging, and prepare clear answers for data-protection and security questionnaires.",
      },
      {
        question: "How do we start with a small budget?",
        answer:
          "Start with a policy and staff training, which affect every classroom and cost little relative to a build. Then pick one contained assistant, such as admissions enquiries, with a clear success measure. Larger student-facing projects can follow once you know what staff and students actually use.",
      },
    ],
    relatedPosts: [
      "ai-customer-support-agent-build-vs-buy",
      "ai-readiness-checklist-small-business",
      "rag-vs-fine-tuning",
    ],
    relatedCases: [],
  },
  {
    slug: "non-profits",
    name: "Non-profits",
    metaTitle: "AI Consulting for Non-Profits & Charities | Motion 8 Agency",
    metaDescription:
      "AI consulting for charities, NGOs and foundations: grant writing, donor stewardship, volunteer coordination and impact reports, sized for tight budgets.",
    h1: "AI Consulting for Non-Profits and Charities",
    lede: "Small teams carry large missions, and every hour on reporting is an hour away from the cause. We help charities, NGOs, foundations and associations use AI for the writing, data and coordination work that stretches staff thin, while respecting the trust donors place in how their data is used.",
    answer:
      "AI helps non-profits draft grant applications and funder reports, segment donors for better stewardship, coordinate volunteers and turn programme data into impact reports. The best starting points use tools you already have, cost little to test, and keep donor data within fundraising and privacy rules such as GDPR, PECR and the Fundraising Regulator’s code.",
    whoFor: [
      "Small and mid-sized charities where a few people cover fundraising, comms and operations",
      "International NGOs managing programmes and reporting across several countries",
      "Grant-making foundations handling high volumes of applications",
      "Membership associations and professional bodies",
    ],
    useCases: [
      {
        title: "Grant writing from your own evidence",
        problem:
          "Every funder asks the same questions in a different format, and the strongest evidence is scattered across old bids, evaluations and board papers.",
        approach:
          "An assistant drafts answers from your approved programme descriptions, outcomes data and past successful bids, tailored to each funder’s criteria; staff verify every figure and claim before submission.",
        dataNeeded:
          "Past applications, theory of change, evaluation reports, budgets",
        effort: "Low",
      },
      {
        title: "Funder and impact reporting",
        problem:
          "Programme teams spend days assembling quarterly and annual reports from spreadsheets, case notes and survey results.",
        approach:
          "Automations collect programme data into one place and draft report sections and charts in each funder’s format; programme leads check accuracy and add the human stories.",
        dataNeeded:
          "Programme monitoring data, survey results, beneficiary case notes with identifying details removed",
        effort: "Medium",
      },
      {
        title: "Donor segmentation and stewardship",
        problem:
          "Every donor gets the same appeal, and lapsing regular givers are noticed only after they have gone.",
        approach:
          "Segments based on giving history and engagement, lapse-risk flags and drafted thank-you and update messages for fundraisers to personalise, using only data donors were told you would use.",
        dataNeeded:
          "Donor CRM records and consent flags (Salesforce Nonprofit Cloud, Raiser’s Edge, Bloomerang, Beacon)",
        effort: "Medium",
      },
      {
        title: "Volunteer coordination",
        problem:
          "Matching volunteers to shifts, chasing availability and answering repeat questions eats coordinator time, especially around events and campaigns.",
        approach:
          "Automated shift reminders, availability collection and a simple assistant for common volunteer questions, with coordinators keeping control of placements and any safeguarding matters.",
        dataNeeded:
          "Volunteer rota and records, role descriptions, volunteer handbook",
        effort: "Low",
      },
      {
        title: "Campaign and supporter communications",
        problem:
          "Comms teams of one or two produce newsletters, appeals, social posts and website updates with no time to test what works.",
        approach:
          "Drafting support that keeps your voice and approved messaging, produces variants for email testing and adapts content per channel; a person approves everything published.",
        dataNeeded:
          "Brand and tone guidance, past campaigns and results (Mailchimp, social channels)",
        effort: "Low",
      },
      {
        title: "Grant application triage for foundations",
        problem:
          "Grant-makers receive more applications than staff can read closely, and eligibility checks consume time better spent on assessment.",
        approach:
          "Applications are checked against published eligibility criteria and summarised for assessors, who make every funding decision; the triage logic is documented so it can be explained to applicants and trustees.",
        dataNeeded:
          "Application forms, eligibility criteria, grants management system exports",
        effort: "Medium",
      },
    ],
    regulations: [
      {
        name: "GDPR and UK GDPR",
        note: "Donor, beneficiary and volunteer data needs a lawful basis and transparency; profiling donors must be explained in your privacy notice.",
      },
      {
        name: "PECR (UK)",
        note: "Governs email, text and phone fundraising; since February 2026 charities can use a soft opt-in for supporters under conditions in ICO guidance.",
      },
      {
        name: "Fundraising Regulator Code of Fundraising Practice",
        note: "Sets standards in the UK for treating donors fairly, including those in vulnerable circumstances, which applies to AI-drafted appeals too.",
      },
      {
        name: "Wealth screening and profiling",
        note: "The ICO has previously fined UK charities for screening and profiling donors without telling them, a clear precedent for AI-based segmentation.",
      },
      {
        name: "Funder terms and AI disclosure",
        note: "Some funders now set rules on AI use in applications or on how grant money is spent on technology; read each agreement before you start.",
      },
    ],
    risks: [
      {
        title: "Donors surprised by how their data is used",
        body: "Segmentation uses only data covered by your privacy notice and consent records, and we help update the notice before new profiling starts.",
      },
      {
        title: "Inflated or invented impact claims",
        body: "Report and grant drafts pull figures only from your own data with sources cited, and a programme lead checks each number. Funders and regulators expect accuracy.",
      },
      {
        title: "Beneficiary data in the wrong tool",
        body: "Case notes about vulnerable people stay out of general AI tools. We separate what can be used for reporting from what must stay in protected systems.",
      },
      {
        title: "Spending restricted funds on the wrong thing",
        body: "Grant-funded projects need a clear scope, deliverables and timeline that match what the funder approved. We write scopes that can be shown to a funder and reported against.",
      },
    ],
    systems: [
      "Salesforce Nonprofit Cloud",
      "Blackbaud Raiser’s Edge NXT",
      "Bloomerang",
      "Beacon",
      "Mailchimp",
      "Google Workspace",
      "Microsoft 365",
      "Airtable",
      "Submittable",
    ],
    howWeStart: [
      {
        title: "A small-business readiness audit",
        body: "We review your CRM data, consent records, current tools and the hours spent on bids and reports, then rank where AI helps first. $2,500 at the small business tier.",
        href: "/ai-automation/ai-readiness-audit",
      },
      {
        title: "Train the team on the tools you already have",
        body: "A practical half-day session on grant drafting, reporting and supporter comms with your existing Google or Microsoft tools, plus donor-data do’s and don’ts. $2,500 half day.",
        href: "/ai-automation/ai-training-for-teams",
      },
      {
        title: "Scope one contained project",
        body: "Motion 8 Agency scopes a single automation, such as funder reporting or volunteer reminders, with a written scope suitable for a funding application. Scoped after a call.",
        href: "/ai-automation/ai-consulting-for-small-business",
      },
    ],
    faqs: [
      {
        question: "Can AI write our grant applications?",
        answer:
          "It can produce a solid first draft from your past bids, outcomes data and programme descriptions, which saves hours per application. It cannot know your relationship with a funder or judge what will resonate. Staff should verify every figure, check the funder’s rules on AI use and make the case in their own voice.",
      },
      {
        question: "Is it lawful to use AI to segment our donors?",
        answer:
          "It can be, if donors have been told about it and the processing is fair. UK charities have been fined for profiling donors without transparency, so the privacy notice and lawful basis come first. We prepare the data and process documentation; your data protection lead or counsel confirms the legal position.",
      },
      {
        question: "We have a very small budget. Where should we start?",
        answer:
          "Start with training and tools you already pay for. Many charities have Google Workspace or Microsoft 365 with AI features available, and a half-day session can make them useful for bids and reporting. Spend on custom builds only once you know which task costs the most staff time.",
      },
      {
        question: "Can we use a grant to fund an AI project?",
        answer:
          "Often, if the funder allows technology or capacity-building costs. Funders want a clear scope, deliverables, timeline and a way to report progress. We write scopes in that form so they can sit inside an application, and we price them from our published rates.",
      },
      {
        question: "Does AI work with Raiser’s Edge or Bloomerang?",
        answer:
          "Yes, through their exports, integrations or APIs, depending on your edition and plan. Most useful work, such as lapse-risk flags or stewardship drafts, needs clean giving history and accurate consent fields. We check data quality first, because AI built on a messy donor database produces confident but wrong segments.",
      },
      {
        question: "How do we protect beneficiary data?",
        answer:
          "Keep identifiable case notes out of general AI tools, use anonymised or aggregated data for reporting, and approve specific tools with appropriate data terms. A short AI policy and staff training make those rules practical. Where beneficiaries are children or vulnerable adults, safeguarding procedures take priority over any efficiency gain.",
      },
    ],
    relatedPosts: [
      "ai-readiness-checklist-small-business",
      "ai-consulting-cost",
      "how-to-choose-an-ai-consultant",
    ],
    relatedCases: [],
  },
];
