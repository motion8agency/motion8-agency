import type { IndustryPage } from "./types";

export const industries: IndustryPage[] = [
  {
    slug: "manufacturing",
    name: "Manufacturing",
    metaTitle: "AI Consulting for Manufacturing | Motion 8 Agency",
    metaDescription:
      "AI consulting for manufacturers: vision quality inspection, maintenance triage, SOP search and CPQ quoting, planned around SAP, Epicor, MES and ISO 9001.",
    h1: "AI Consulting for Manufacturing",
    lede: "Plants already have the data: inspection images, historian tags, work orders and years of SOPs. The hard part is choosing which line or process to start with, connecting AI to the ERP and MES without disturbing production, and keeping every change inside the quality system your auditors and customers expect.",
    answer:
      "AI helps manufacturers by catching defects with vision on the line, triaging maintenance requests before they reach a planner, letting operators search SOPs and work instructions in plain language, and speeding quotes for configured products. The work starts with one process, real data from the ERP and MES, and a quality-system route for every change.",
    whoFor: [
      "Discrete manufacturers in industrial equipment, automotive supply, electronics and fabricated metal, from single-plant mid-market firms to multi-site groups",
      "Process manufacturers in food and beverage, chemicals, plastics and life sciences, where batch records and recipes drive the work",
      "Operations, quality, maintenance and engineering leaders who need a plan that both IT and the plant floor accept",
      "Manufacturers in the USA, UK/EU, Canada, Australia and the UAE selling into audited or regulated supply chains",
    ],
    useCases: [
      {
        title: "Vision-based quality inspection",
        problem:
          "Manual visual inspection misses intermittent defects late in a shift, and rejects are logged inconsistently, so root-cause analysis starts from thin evidence.",
        approach:
          "A vision model flags suspect parts at the station and routes them to an inspector who makes the accept or reject call; those decisions become labelled data for retraining.",
        dataNeeded:
          "Labelled images of good and defective parts, camera and lighting at the station, nonconformance records from the QMS",
        effort: "High",
      },
      {
        title: "Maintenance work-order triage",
        problem:
          "Requests arrive as vague free text like ‘line 3 noisy again’, so planners chase details and priority depends on who raised it loudest.",
        approach:
          "AI classifies each request by asset, failure mode and urgency, pulls related past work orders and drafts a structured order for the planner to approve.",
        dataNeeded:
          "Work-order history and asset hierarchy from Fiix, UpKeep, SAP PM or another CMMS",
        effort: "Medium",
      },
      {
        title: "SOP and work-instruction search",
        problem:
          "Operators and new technicians can’t find the right revision of a procedure quickly, so they ask a senior colleague or work from memory.",
        approach:
          "A retrieval assistant answers only from released, controlled documents, cites the document and revision, and says so when the answer isn’t there.",
        dataNeeded:
          "Controlled SOPs, work instructions and drawings from your document control system",
        effort: "Low",
      },
      {
        title: "Quote-to-order for configured products",
        problem:
          "Configure-to-order and engineer-to-order quotes wait on engineers to interpret RFQ emails, specs and drawings, and turnaround time often decides who wins the job.",
        approach:
          "AI extracts requirements from RFQs and drawings, matches them to past quotes and configuration rules, and prepares a draft quote and BOM for an estimator to check and price.",
        dataNeeded:
          "RFQ emails and attachments, historical quotes, CPQ rules, item master and routings from the ERP",
        effort: "Medium",
      },
      {
        title: "Predictive maintenance on critical assets",
        problem:
          "Unplanned downtime on bottleneck equipment is expensive, yet sensor data sits in the historian with little use beyond trend screens.",
        approach:
          "Models trained on vibration, temperature and current tags alongside failure history estimate risk on a few critical assets; an alert opens a work order for review rather than stopping a line.",
        dataNeeded:
          "Historian tags (for example AVEVA PI), failure and repair history from the CMMS",
        effort: "High",
      },
      {
        title: "Nonconformance and CAPA drafting",
        problem:
          "Quality engineers spend hours writing up nonconformances and corrective actions, and similar issues across lines or sites go unlinked.",
        approach:
          "AI drafts the NCR summary, suggests related past issues and proposes containment steps; a quality engineer edits and approves every record.",
        dataNeeded:
          "NCR and CAPA history, customer complaints and inspection results from the QMS",
        effort: "Low",
      },
    ],
    regulations: [
      {
        name: "ISO 9001",
        note: "Requires control of documented information, so AI-retrieved or AI-drafted work instructions must trace to released revisions and follow your document control.",
      },
      {
        name: "IATF 16949",
        note: "Automotive suppliers manage changes to inspection methods and control plans through change control, and sometimes customer approval, before a vision system replaces a manual check.",
      },
      {
        name: "FDA 21 CFR Part 11",
        note: "Covers electronic records and signatures in FDA-regulated manufacturing; AI tools that create or change regulated records need validation, audit trails and access controls.",
      },
      {
        name: "ITAR and EAR export controls",
        note: "Controlled technical data such as drawings limits which hosted AI services and which people may process it, which often points to private deployment.",
      },
      {
        name: "EU AI Act",
        note: "AI acting as a safety component of machinery under EU product law can be high-risk; the 2026 Digital Omnibus set those duties to apply from August 2028.",
      },
    ],
    risks: [
      {
        title: "Models that drift with the process",
        body: "A new supplier, a lighting change or a die change can shift what ‘normal’ looks like. We set up monitoring on reject rates and model confidence, with a retraining route owned by quality rather than by a vendor.",
      },
      {
        title: "Opening paths into the plant network",
        body: "Connecting AI to MES, PLCs or historians can create routes into OT systems. We favour read-only access through existing integration layers, agreed with your OT and IT security owners.",
      },
      {
        title: "Answers from obsolete documents",
        body: "An assistant that quotes a superseded SOP is worse than none. Retrieval indexes released revisions only, cites the revision and re-syncs when document control releases a change.",
      },
      {
        title: "Decisions nobody signed off",
        body: "Accept, reject and priority calls stay with named roles. AI proposes; the inspector, planner or engineer decides, and their decision is recorded alongside the suggestion.",
      },
    ],
    systems: [
      "SAP S/4HANA and SAP PM",
      "Epicor Kinetic",
      "Plex Smart Manufacturing",
      "Infor CloudSuite Industrial (SyteLine)",
      "Microsoft Dynamics 365",
      "MES platforms",
      "AVEVA PI and other historians",
      "Fiix and UpKeep",
      "Siemens Teamcenter and other PLM",
      "QMS and document control systems",
    ],
    howWeStart: [
      {
        title: "AI readiness audit across ERP, MES and plant data",
        body: "We review the systems, data quality and skills any plant AI project depends on, and rank the first opportunities. $7,500 for growth businesses; multi-site enterprises from $25,000.",
        href: "/ai-automation/ai-readiness-audit",
      },
      {
        title: "Data readiness for images and historian tags",
        body: "Before any vision or maintenance model, we check labelling, tag naming, failure codes and how data can leave the plant safely. Scoped after a call.",
        href: "/ai-automation/ai-data-readiness",
      },
      {
        title: "A pilot on one station or asset class",
        body: "A computer vision or retrieval pilot on a single line, with acceptance criteria agreed by quality and operations before anything is built. Scoped after a call.",
        href: "/ai-automation/computer-vision-generative-ai",
      },
    ],
    faqs: [
      {
        question: "Can AI quality inspection work with the cameras we already have?",
        answer:
          "Sometimes. Existing cameras can work if resolution, angle and lighting show the defect consistently, and lighting and fixturing often matter more than the model. We assess a sample of real images from the station first, so you know whether new hardware is needed before any model work is costed.",
      },
      {
        question: "Does AI have to connect directly to our ERP and MES?",
        answer:
          "Not at the start. Many first projects read exported data or use existing integration layers and write nothing back. Write access to SAP, Epicor or an MES comes later, once a pilot has proved itself and your IT and OT owners have agreed which transactions AI may draft and who approves them.",
      },
      {
        question: "How do we keep AI inside ISO 9001 or IATF 16949 controls?",
        answer:
          "Treat it like any other change to a controlled process. Instructions an assistant retrieves stay under document control, a vision station gets a change record and validation, and accept or reject decisions keep a named owner. We prepare the technical documentation; your quality manager and registrar decide what conformity requires.",
      },
      {
        question: "We handle ITAR or export-controlled drawings. Can we still use AI?",
        answer:
          "Often, with the right deployment. Controlled technical data generally shouldn’t go to public AI services without careful review, so private deployment in your own environment, with access limited to authorised staff, is the usual route. Your export compliance officer and counsel decide what is permitted; we design technical controls to match.",
      },
      {
        question: "Is predictive maintenance realistic for a mid-sized plant?",
        answer:
          "On a few critical assets, often yes. It needs sensor history and, just as important, recorded failures to learn from. Many plants find their CMMS failure codes too inconsistent to start with, so triaging and cleaning work orders comes first and makes later prediction possible.",
      },
      {
        question: "Who from Motion 8 Agency works on a manufacturing engagement?",
        answer:
          "A senior lead supported by partner James deCrescenzo, who has more than 25 years in application design, IT architecture, cloud and cybersecurity, plus engineers from our team of 25 across the USA, UAE and India. Work is remote by default, with on-site time agreed where a pilot needs it, and documents stay in your systems.",
      },
    ],
    relatedPosts: [
      "rag-vs-fine-tuning",
      "ai-consulting-cost",
      "how-to-choose-an-ai-consultant",
    ],
    relatedCases: [],
  },
  {
    slug: "logistics",
    name: "Logistics",
    metaTitle: "AI Consulting for Logistics & Freight | Motion 8 Agency",
    metaDescription:
      "AI consulting for 3PLs, forwarders and carriers: BOL and customs document extraction, exception triage and ETA prediction that fit your TMS and WMS.",
    h1: "AI Consulting for Logistics and Freight",
    lede: "Freight runs on documents and email: bills of lading, commercial invoices, packing lists, rate confirmations and a constant stream of status updates. AI can take much of the rekeying and inbox sorting off your team, provided it fits the TMS, WMS and customs workflow you already run and leaves filings with the people accountable for them.",
    answer:
      "AI helps logistics businesses by extracting data from bills of lading, commercial invoices and customs documents, sorting carrier and customer email into actions, surfacing shipment exceptions earlier, and predicting ETAs from history and live telematics. The right start is one high-volume workflow, measured against your own error rates, with humans approving anything filed.",
    whoFor: [
      "Third-party logistics providers running multi-client warehouses and transport management",
      "Freight forwarders and customs brokers handling ocean, air and cross-border road freight",
      "Asset-based carriers and fleets, from regional trucking to multi-country operations",
      "Operations, customer service and IT leaders in the USA, UK/EU, Canada, Australia and the UAE, including Gulf hub and free-zone operators",
    ],
    useCases: [
      {
        title: "Freight document extraction",
        problem:
          "Teams rekey shippers, consignees, weights, HS codes and Incoterms from BOLs, commercial invoices and packing lists arriving as PDFs, scans and photos, and every typo becomes a billing dispute or customs query.",
        approach:
          "AI reads each document, fills the shipment record and flags low-confidence fields and mismatches between documents for an operator to confirm.",
        dataNeeded:
          "Sample document sets by lane and customer, target fields in CargoWise or your TMS",
        effort: "Medium",
      },
      {
        title: "Carrier and customer email triage",
        problem:
          "Shared inboxes mix rate requests, booking confirmations, delay notices and POD requests, and urgent messages sit behind routine ones.",
        approach:
          "AI classifies each email, links it to the shipment reference, drafts routine replies and routes exceptions to the right desk; a coordinator edits and sends.",
        dataNeeded:
          "Shared mailboxes in Outlook or Gmail, shipment references from the TMS",
        effort: "Low",
      },
      {
        title: "Exception management",
        problem:
          "Missed pickups, rolled bookings, customs holds and temperature excursions are often found when the customer calls, not when the first signal appears.",
        approach:
          "Rules and models watch milestones, telematics and carrier updates, group related alerts into a single exception and suggest a next action; a planner owns the resolution.",
        dataNeeded:
          "Milestone events from the TMS and visibility platforms, Samsara or other telematics feeds",
        effort: "Medium",
      },
      {
        title: "ETA prediction",
        problem:
          "Carrier ETAs are optimistic and static, so warehouses plan dock labour and customers plan production around dates that slip.",
        approach:
          "A model trained on your lane history, dwell times and live positions predicts an arrival window with a confidence range, shown beside the carrier’s own ETA.",
        dataNeeded:
          "Shipment history with actual arrival times, GPS and ELD data, port or terminal events",
        effort: "High",
      },
      {
        title: "Customs classification support",
        problem:
          "Brokers classify new items from vague invoice descriptions, and misclassification brings delays, extra duty or penalties.",
        approach:
          "AI suggests candidate HS codes with its reasoning from product descriptions and your past entries; a licensed broker or classification specialist makes the final call.",
        dataNeeded:
          "Past entries and rulings your team relies on, product master data, invoice descriptions",
        effort: "Medium",
      },
      {
        title: "Freight audit and invoice matching",
        problem:
          "Carrier invoices with accessorials such as detention, lumper and liftgate are hard to match to rate confirmations and contracts, so overbilling slips through.",
        approach:
          "AI matches each invoice to the load, rate confirmation and contract rates, explains discrepancies and queues them for an analyst to dispute or approve.",
        dataNeeded:
          "Carrier invoices, rate confirmations, contract tariffs, proof-of-delivery documents",
        effort: "Low",
      },
    ],
    regulations: [
      {
        name: "US customs filing (CBP ACE and ISF)",
        note: "The importer and filer remain responsible for the accuracy of declared data, so AI-extracted values, parties and HS codes need human review before submission.",
      },
      {
        name: "EU Union Customs Code and ICS2",
        note: "ICS2 requires precise goods descriptions and party details in advance of arrival, so extraction should flag vague or missing data rather than guess.",
      },
      {
        name: "GDPR and UK GDPR",
        note: "Consignee contacts and driver location data are personal data, which shapes what enters AI tools, where it is processed and how long it is kept.",
      },
      {
        name: "FMCSA hours of service and ELD rules",
        note: "In the US, dispatch suggestions and ETA predictions have to respect drivers’ legal hours recorded on ELDs, never plan against them.",
      },
      {
        name: "EU AI Act",
        note: "AI that allocates tasks to, or monitors and evaluates, warehouse staff or drivers can be high-risk employment AI, with duties applying from December 2027.",
      },
    ],
    risks: [
      {
        title: "Confident extraction errors",
        body: "A wrong weight or HS code read with high confidence is worse than a blank field. We measure field-level accuracy on your documents, cross-check values between documents and send uncertain fields to a person.",
      },
      {
        title: "Mixing data between clients",
        body: "3PLs and forwarders hold data for many shippers under different contracts. Retrieval and prompts are partitioned by client, so one customer’s data never appears in another’s answer or email.",
      },
      {
        title: "Fragile integrations",
        body: "Logistics stacks combine TMS, WMS, carrier portals, EDI and email. We connect through supported APIs and EDI where they exist and log every write, so a carrier format change fails visibly rather than silently.",
      },
      {
        title: "Drivers and staff feeling watched",
        body: "Telematics and productivity data can feel like surveillance. We keep each use specific and documented, and involve HR, works councils or unions where they apply.",
      },
    ],
    systems: [
      "CargoWise",
      "MercuryGate",
      "Descartes",
      "Manhattan Associates",
      "Blue Yonder",
      "Oracle Transportation Management",
      "Samsara",
      "project44 or FourKites",
      "EDI (X12 and EDIFACT)",
      "Outlook and Gmail shared inboxes",
    ],
    howWeStart: [
      {
        title: "Use-case workshop with operations and customer service",
        body: "One facilitated day to rank document, email, exception and ETA ideas by volume, cost of errors and data readiness. $3,500 for small businesses, $8,000 for enterprise.",
        href: "/ai-automation/ai-use-case-workshop",
      },
      {
        title: "Integration plan for your TMS and inboxes",
        body: "We map how AI reads from and writes to CargoWise or your TMS, EDI and shared mailboxes, with logging and approval points at each step. Scoped after a call.",
        href: "/ai-automation/ai-integration",
      },
      {
        title: "ETA or exception model on your own history",
        body: "Where shipment history is deep enough, a predictive pilot on selected lanes, judged against the carrier ETA it has to beat. Scoped after a call.",
        href: "/ai-automation/predictive-analytics-ml",
      },
    ],
    faqs: [
      {
        question: "Can AI read the messy freight documents we actually receive?",
        answer:
          "Usually, including scans, photos and multi-page PDFs, though accuracy varies by document type and sender. We test on a sample of your real BOLs, commercial invoices and packing lists, measure field-level accuracy, and set confidence thresholds so uncertain fields go to an operator instead of straight into the shipment record.",
      },
      {
        question: "Will AI file customs entries for us?",
        answer:
          "We don’t recommend it. AI can prepare data, suggest HS codes and flag inconsistencies between documents, but the filer stays accountable for what is declared. The design keeps a licensed broker or trained specialist reviewing and submitting every entry, with both the AI suggestion and their decision recorded.",
      },
      {
        question: "Does this work with CargoWise or our existing TMS?",
        answer:
          "It is designed to. Most document and email work writes to the shipment record through supported APIs, EDI or the system’s own import tools rather than screen-scraping. Where a system has no usable interface, we say so early and look at alternatives such as structured imports or a staging queue.",
      },
      {
        question: "How accurate can ETA prediction get?",
        answer:
          "It depends on your lanes and data, so we won’t quote a number in advance. Predictions improve with clean history of actual arrival times and live position data. A pilot runs on selected lanes and is judged against the carrier ETA you use today; if it doesn’t beat it, it stops.",
      },
      {
        question: "Can we use telematics and driver data without upsetting drivers?",
        answer:
          "Yes, if the purpose is clear and limited. Using location data to predict arrivals is different from scoring individual drivers, which can raise employment-law and EU AI Act questions. We document each use, minimise personal data and bring in HR, counsel and worker representatives where required.",
      },
      {
        question: "What does Motion 8 Agency bring to a logistics project?",
        answer:
          "Integration and security depth rather than a logistics product to sell. Partner James deCrescenzo has more than 25 years in application design, IT architecture, cloud and cybersecurity, and our team of 25 across the USA, UAE and India works across the time zones freight runs in. You keep every model, prompt and document.",
      },
    ],
    relatedPosts: ["ai-consulting-cost", "how-to-choose-an-ai-consultant"],
    relatedCases: [],
  },
  {
    slug: "construction",
    name: "Construction",
    metaTitle: "AI Consulting for Construction | Motion 8 Agency",
    metaDescription:
      "AI consulting for contractors and developers: RFI and submittal review, bid document analysis, daily logs and takeoffs, built around Procore and ACC.",
    h1: "AI Consulting for Construction",
    lede: "Construction projects generate thousands of documents that someone has to read against the contract: specs, drawings, RFIs, submittals, daily reports and change orders. AI can do much of the first read, as long as it works inside Procore or Autodesk Construction Cloud, keeps the project record intact and leaves engineering and safety judgement with qualified people.",
    answer:
      "AI helps construction firms by reviewing submittals against specifications, drafting RFI responses from the project record, analysing bid and tender documents for scope and risk, summarising daily logs and safety reports, and speeding quantity takeoffs. Each use keeps a qualified person signing off and the project record in your existing platform.",
    whoFor: [
      "General contractors and construction managers running commercial, residential, infrastructure or fit-out projects",
      "Specialty trade contractors in MEP, electrical, concrete, steel and finishes who live on submittals and takeoffs",
      "Developers and owner’s representatives managing design teams, budgets and handover documentation",
      "Firms in the USA, UK, Canada, Australia and the UAE, from single-office contractors to multi-region groups",
    ],
    useCases: [
      {
        title: "Submittal review against specs",
        problem:
          "Reviewers check product data and shop drawings against long specification sections by hand, and a missed requirement surfaces at installation or inspection.",
        approach:
          "AI compares each submittal with the relevant spec section and flags gaps, substitutions and missing items; the architect, engineer or PM makes the review decision.",
        dataNeeded:
          "Project specifications, submittal packages and the submittal log in Procore or ACC",
        effort: "Medium",
      },
      {
        title: "RFI drafting and search",
        problem:
          "Many RFIs ask questions already answered in the drawings, specs or an earlier RFI, and slow responses hold up work on site.",
        approach:
          "AI searches the project record for related answers, drafts a response with references and notes possible cost or schedule impact; the design team reviews and issues it.",
        dataNeeded: "Drawings, specifications, RFI log and meeting minutes",
        effort: "Low",
      },
      {
        title: "Bid and tender document analysis",
        problem:
          "Estimators get days to read hundreds of pages of tender documents, and onerous clauses or scope gaps get missed under deadline.",
        approach:
          "AI extracts scope by trade, unusual contract terms, liquidated damages, insurance and bonding requirements into a bid/no-bid brief the estimating lead verifies.",
        dataNeeded:
          "Tender packages, conditions of contract, your past bid notes and qualifications",
        effort: "Low",
      },
      {
        title: "Daily logs and safety reports",
        problem:
          "Superintendents write daily reports at the end of a long day, quality varies, and near misses or delays buried in free text never reach the people who need them.",
        approach:
          "AI turns voice notes and photos into a structured daily log with manpower, weather and delay entries, and highlights safety observations for the safety manager to review.",
        dataNeeded:
          "Daily logs, site photos, voice notes, observation and incident forms",
        effort: "Medium",
      },
      {
        title: "Estimating takeoff assistance",
        problem:
          "Quantity takeoffs from drawing sets are slow and repetitive, so estimators spend their time counting instead of pricing risk.",
        approach:
          "AI-assisted tools detect and count repeated elements and measure areas on drawings; an estimator checks every quantity before it reaches the estimate.",
        dataNeeded:
          "PDF drawing sets or BIM models, your cost database and assemblies",
        effort: "High",
      },
      {
        title: "Change events and notice deadlines",
        problem:
          "Change events pile up, and linking them to the schedule and to contractual notice periods is manual work that slips.",
        approach:
          "AI groups change events, drafts notices referencing the relevant clauses and flags schedule activities they may affect; the project manager decides what is submitted.",
        dataNeeded:
          "Change events, the contract, Primavera P6 or Microsoft Project schedule",
        effort: "Medium",
      },
    ],
    regulations: [
      {
        name: "OSHA recordkeeping (29 CFR 1904)",
        note: "Covered US employers must record work-related injuries and illnesses; AI can surface incidents from daily reports, but recordability decisions stay with a trained person.",
      },
      {
        name: "CDM 2015 and RIDDOR (UK)",
        note: "Set duties for planning and managing health and safety and for reporting specified incidents; AI summaries support those duty holders rather than replacing their judgement.",
      },
      {
        name: "Building Safety Act 2022 (UK)",
        note: "For higher-risk buildings, accurate digital information must be kept and handed over as the ‘golden thread’, so AI-generated records need traceable sources.",
      },
      {
        name: "Contract notice and record-keeping terms",
        note: "Standard forms such as AIA, ConsensusDocs, NEC and FIDIC set notice periods and records duties; AI can flag deadlines, but project leads and counsel decide what is sent.",
      },
      {
        name: "GDPR, UK GDPR and site privacy",
        note: "Site cameras and worker photos capture personal data, which limits how footage can be used to train or run safety models in the UK and EU.",
      },
    ],
    risks: [
      {
        title: "AI that reads like engineering advice",
        body: "A drafted RFI answer can look like a design decision. Outputs are labelled as drafts with references, and only authorised reviewers issue responses or approve submittals.",
      },
      {
        title: "Working from the wrong revision",
        body: "Projects churn through drawing revisions. Retrieval uses the current set from Procore or ACC, cites sheet and revision, and flags any answer that relies on a superseded document.",
      },
      {
        title: "Confidential tender and owner data",
        body: "Bid documents and owner information are often under NDA. We use enterprise AI services configured so your inputs aren’t used for training, or private deployment where contracts demand it.",
      },
      {
        title: "Tools the site won’t use",
        body: "Superintendents drop anything that adds steps. We pilot with one project team, build on the voice and photo capture they already use, and cut features that add work.",
      },
    ],
    systems: [
      "Procore",
      "Autodesk Construction Cloud",
      "Primavera P6",
      "Microsoft Project",
      "Sage Intacct Construction",
      "Sage 300 CRE",
      "Viewpoint Vista",
      "Buildertrend",
      "Bluebeam Revu",
      "SharePoint and email",
    ],
    howWeStart: [
      {
        title: "AI readiness audit for project and back-office data",
        body: "We review how documents flow through Procore or ACC, accounting and email, and rank the first opportunities. $2,500 for small businesses, $7,500 for growth businesses.",
        href: "/ai-automation/ai-readiness-audit",
      },
      {
        title: "Automate one document workflow",
        body: "Daily logs, RFI drafting or submittal pre-checks on a live project, with approval steps built in and the record kept in your platform. Scoped after a call.",
        href: "/ai-automation/workflow-automation",
      },
      {
        title: "Private AI for confidential bids",
        body: "Where tender terms or owner contracts restrict data handling, we deploy models in your own cloud with access tied to project roles. Scoped after a call.",
        href: "/ai-automation/private-ai-deployment",
      },
    ],
    faqs: [
      {
        question: "Can AI review submittals for us?",
        answer:
          "It can do the first pass. AI compares a submittal with the relevant specification section and lists apparent deviations, missing data and substitutions with page references. The architect, engineer or project manager still reviews and decides, because approval carries professional and contractual responsibility that software cannot hold.",
      },
      {
        question: "Does this work inside Procore or Autodesk Construction Cloud?",
        answer:
          "That is the intent. Both platforms offer APIs, so AI can read RFIs, submittals, drawings and daily logs and write drafts back for people to review. Some ideas overlap with the platforms’ own AI features, and we will tell you where the built-in option is good enough.",
      },
      {
        question: "Is AI takeoff accurate enough to bid from?",
        answer:
          "Not without an estimator checking it. AI-assisted takeoff is good at counting repeated items and measuring areas on clean drawings, and weaker on poor scans or complex assemblies. Treat it as a faster first pass; the estimator verifies quantities and owns the number that goes into the bid.",
      },
      {
        question: "Can AI help with safety reporting and OSHA logs?",
        answer:
          "It can help find what matters. AI can pull incidents, near misses and hazards out of daily reports and observations and route them to the safety manager. Decisions on OSHA recordability, RIDDOR reports or investigations stay with trained people, and the AI never files anything with a regulator.",
      },
      {
        question: "We are a small contractor. Is this worth it?",
        answer:
          "Often, if you start narrow. Bid document summaries and daily log drafting rely on tools many small firms can afford, and a $2,500 readiness audit for small businesses shows which one fits before you spend more. Custom builds such as takeoff models usually make sense only at higher volumes.",
      },
      {
        question: "Who would work on our project?",
        answer:
          "A named Motion 8 Agency lead who learns your estimating, field and closeout process first, backed by partner James deCrescenzo’s security and architecture experience and our engineers. We work remotely unless a site visit helps, and drawings, RFIs and photos stay in your own Procore, ACC or SharePoint.",
      },
    ],
    relatedPosts: [
      "ai-readiness-checklist-small-business",
      "ai-consulting-cost",
    ],
    relatedCases: [],
  },
  {
    slug: "saas",
    name: "SaaS",
    metaTitle: "AI Consulting for SaaS Companies | Motion 8 Agency",
    metaDescription:
      "AI consulting for B2B SaaS: support deflection, churn signals, RFP answers and in-product AI features, with SOC 2, GDPR and EU AI Act obligations in view.",
    h1: "AI Consulting for SaaS Companies",
    lede: "SaaS companies meet AI twice: inside the business, where support, sales and customer success can move faster, and inside the product, where customers expect AI features and security reviewers ask hard questions about them. Both need the same discipline on data, evaluation and cost, and the second also changes your compliance posture.",
    answer:
      "AI helps B2B SaaS companies by deflecting repetitive support tickets, spotting churn signals in usage and conversations, drafting RFP and security questionnaire answers, and shipping AI features customers actually use. The work balances speed with evaluation, inference cost, SOC 2 and GDPR commitments, and the obligations the EU AI Act places on AI features.",
    whoFor: [
      "B2B SaaS companies from Series A to growth stage, and established software firms modernising older products",
      "Founders, CTOs and product leaders deciding which AI features to build and how to run them safely",
      "Heads of support, customer success, sales engineering and RevOps who need to scale without adding headcount at the same rate",
      "Teams selling into the USA, UK/EU, Canada, Australia and the UAE, where enterprise buyers review AI during security assessments",
    ],
    useCases: [
      {
        title: "Support ticket deflection",
        problem:
          "Tier-one tickets repeat the same how-to questions, and help-centre articles fall out of date with every release.",
        approach:
          "An assistant in Zendesk or Intercom answers from current docs and resolved tickets, cites its sources and hands off to an agent with context when unsure or when asked.",
        dataNeeded:
          "Help centre, resolved tickets, release notes and product documentation",
        effort: "Medium",
      },
      {
        title: "Churn and expansion signals",
        problem:
          "Customer success sees churn risk late because usage data, support sentiment and call notes live in different systems.",
        approach:
          "Models score accounts on usage trends from the warehouse and summarise support and call themes; CSMs see the reasons beside the score and choose the play.",
        dataNeeded:
          "Product usage in Snowflake or BigQuery, CRM in Salesforce or HubSpot, support history",
        effort: "High",
      },
      {
        title: "RFP and security questionnaire answers",
        problem:
          "Sales engineers rewrite the same answers for every RFP and security questionnaire, and inconsistent answers create contractual risk.",
        approach:
          "AI drafts answers from an approved answer library, your SOC 2 report and policies, marks anything without a source and routes it to the owner for approval.",
        dataNeeded:
          "Approved answer library, past RFPs, security policies and trust centre content",
        effort: "Low",
      },
      {
        title: "In-product AI features",
        problem:
          "Customers expect copilots, summaries and natural-language search, but a feature that invents answers or costs too much per call damages both trust and margin.",
        approach:
          "We define the feature against a measurable user job, build an evaluation set before launch, and design tenant isolation, cost limits and fallbacks into the architecture.",
        dataNeeded:
          "Product data model, tenant boundaries, sample user tasks and a usage-based cost model",
        effort: "High",
      },
      {
        title: "Engineering triage in Jira",
        problem:
          "Bug reports arrive from support with missing steps, duplicates go unnoticed, and engineers spend time routing instead of fixing.",
        approach:
          "AI flags likely duplicates, suggests component and severity, and drafts reproduction steps from the linked ticket; a triage owner confirms before assignment.",
        dataNeeded:
          "Jira issues, linked support tickets and component ownership",
        effort: "Low",
      },
      {
        title: "Sales call and pipeline summaries",
        problem:
          "Reps spend hours updating CRM fields, and forecast calls rely on memory rather than what customers actually said.",
        approach:
          "AI summarises calls into agreed CRM fields and next steps and flags risk language; reps confirm each update before it syncs to Salesforce or HubSpot.",
        dataNeeded:
          "Call recordings or transcripts captured with consent, CRM opportunity data",
        effort: "Medium",
      },
    ],
    regulations: [
      {
        name: "SOC 2",
        note: "Adding a model provider or AI feature changes your system description, vendor management and change control, and auditors will expect to see it covered.",
      },
      {
        name: "ISO/IEC 27001 and ISO/IEC 42001",
        note: "27001 governs information security management; 42001 is the AI management system standard some enterprise buyers now ask about.",
      },
      {
        name: "GDPR, UK GDPR and customer DPAs",
        note: "Model providers that process customer personal data are usually subprocessors, which can trigger notice duties under your DPAs and transfer assessments.",
      },
      {
        name: "EU AI Act",
        note: "Transparency duties, such as telling users they’re interacting with AI, apply from August 2026; features used in hiring or credit can be high-risk from December 2027.",
      },
      {
        name: "CCPA/CPRA",
        note: "California’s privacy law now covers business contact data too, so CRM and support data used with AI needs the same rights handling as consumer data.",
      },
    ],
    risks: [
      {
        title: "Cross-tenant data leakage",
        body: "Retrieval or caching that ignores tenant boundaries can show one customer’s data to another. We enforce tenant filters in the retrieval layer and test for leakage before launch.",
      },
      {
        title: "Prompt injection through customer content",
        body: "Features that read user-supplied text, emails or files can be steered by that content. We red-team features and limit which tools and data the model can reach.",
      },
      {
        title: "Inference cost eroding margin",
        body: "A popular AI feature can cost more per customer than it earns. We model cost per tenant, set usage limits and choose model sizes per task before pricing is fixed.",
      },
      {
        title: "Shipping on demos instead of evaluations",
        body: "Without a test set, every prompt change is a guess. We build evaluations from real user tasks so quality is measured on each release rather than judged from a demo.",
      },
    ],
    systems: [
      "Zendesk",
      "Intercom",
      "Salesforce",
      "HubSpot",
      "Snowflake",
      "BigQuery",
      "Jira",
      "Gong",
      "Segment",
      "AWS, Azure or Google Cloud model services",
    ],
    howWeStart: [
      {
        title: "AI strategy and roadmap for product and operations",
        body: "A costed plan that separates internal AI from product AI, with owners, budgets and decision gates. $12,000–$30,000 for mid-market companies; enterprise from $40,000.",
        href: "/ai-automation/ai-strategy-roadmap",
      },
      {
        title: "Agent design for support and sales engineering",
        body: "We define the agent’s scope, tools, escalation rules and evaluation set before anything is built. Scoped after a call.",
        href: "/ai-automation/ai-agent-strategy",
      },
      {
        title: "Security testing before launch",
        body: "Prompt injection, data leakage and abuse testing of your in-product AI features, with findings your security team and SOC 2 auditor can use. Scoped after a call.",
        href: "/ai-automation/ai-security-llm-testing",
      },
    ],
    faqs: [
      {
        question: "Should we build AI features in-house or use a vendor’s?",
        answer:
          "It depends on whether the feature differentiates your product. Commodity capabilities such as transcription or generic summaries are usually bought through APIs. Features that depend on your data model and workflows are usually worth building, with retrieval over your own data. The roadmap writes down the reasoning behind each decision.",
      },
      {
        question: "How does adding AI affect our SOC 2 audit?",
        answer:
          "It adds scope rather than starting over. A new model provider becomes a vendor to assess, prompts and model versions fall under change management, and customer data flows need documenting in your system description. We prepare the technical evidence; your auditor decides how it maps to the criteria.",
      },
      {
        question: "Do we need to tell customers we’re using an LLM provider?",
        answer:
          "Often yes. If the provider processes customer personal data, it is usually a subprocessor, and many DPAs require advance notice of new subprocessors. Enterprise contracts may add further terms. Your counsel confirms what applies; we map the data flows so the notice and your trust page say exactly what happens.",
      },
      {
        question: "Does the EU AI Act apply to our SaaS product?",
        answer:
          "If EU users touch your AI features, parts of it likely do. Many features carry transparency duties, such as disclosing that users are interacting with AI. Features in listed areas, like recruitment or creditworthiness, can be high-risk with heavier obligations. We prepare the inventory and documentation; your counsel confirms the classification.",
      },
      {
        question: "Can AI deflect support tickets without hurting CSAT?",
        answer:
          "It can when it is grounded and knows when to stop. Answers must come from current documentation with citations, and the assistant should hand off quickly, with context, when confidence is low or the customer asks for a person. We track resolution and CSAT for AI-handled conversations from day one.",
      },
      {
        question: "Why bring in Motion 8 Agency for SaaS AI features?",
        answer:
          "We bring software engineering as well as advice: our engineers build LLM features, integrations and evaluation sets, and partner James deCrescenzo has 25+ years in application design, IT architecture, cloud and cybersecurity. That combination matters when an AI feature has to pass a customer’s security review.",
      },
    ],
    relatedPosts: [
      "rag-vs-fine-tuning",
      "ai-customer-support-agent-build-vs-buy",
      "ai-consulting-cost",
    ],
    relatedCases: ["b2b-saas-demand-engine"],
  },
];
