import type { ServiceDetailMap } from "./types";

export const AI_AUTOMATION_DETAILS: ServiceDetailMap = {
  "ai-automation/ai-agents-chatbots": {
    h1: "AI Agent & Chatbot Development Company",
    tagline: "Assistants that know your business and know when to stop.",
    intro: [
      "Motion 8 Agency is an AI agent and chatbot development company that builds support, sales and internal-operations assistants grounded in your own documentation, tickets and product data. A chatbot answers questions; an agent can also act — look up an order, update a CRM record, open a ticket — through tools you explicitly grant it. Most of what we ship is an agent with a chat interface on top, scoped to one workflow with real volume rather than a general-purpose FAQ bot.",
      "The model is rarely the hard part. What decides whether an agent helps or embarrasses you is retrieval quality, the boundaries on what it is allowed to write, and the escalation path for the moment it is out of its depth. We tune a confidence threshold with you, below which the agent hands over to a person with the full conversation, the sources it retrieved and its own uncertainty attached, so nobody has to ask the customer to repeat themselves.",
      "Before anything goes live we build an evaluation set from your real conversation history, agree an accuracy target and model the inference cost per resolved conversation. Launch starts narrow — the high-volume, low-risk question types — and widens only when the evaluation numbers and live transcripts justify it. We are model-agnostic, choosing between Anthropic, OpenAI and self-hosted open-weight models on your data, latency and budget rather than on leaderboards.",
    ],
    deliverables: [
      {
        title: "Ticket and conversation audit",
        body: "Historical tickets and chat logs clustered by intent and volume, so the first release targets questions that are frequent, well documented and low-risk — and the ones that should stay with humans are named in writing.",
      },
      {
        title: "Grounded knowledge layer",
        body: "Help-centre content, internal documentation and live product or order data indexed with hybrid search and reranking. Answers cite the passage they came from, and gaps in the source material are reported back rather than papered over by the model.",
      },
      {
        title: "Scoped tool access",
        body: "Connections to your helpdesk, CRM, order system or internal APIs with read and write access separated. Refunds, cancellations and record changes sit behind explicit confirmation steps and scoped permissions.",
      },
      {
        title: "Human handover design",
        body: "Escalation rules, confidence thresholds and the handover payload — conversation, retrieved sources and the reason the agent stopped — routed into the queue your team already works from.",
      },
      {
        title: "Evaluation suite and monitoring",
        body: "A regression set that runs on every prompt, model or retrieval change, plus post-launch review of flagged conversations, escalation rate and cost per resolved conversation.",
      },
    ],
    timeline: [
      {
        phase: "Audit",
        duration: "Week 1",
        body: "Pull ticket history, map intents by volume and risk, and confirm which systems the agent needs to read from and write to. The output is one scoped use case and a list of what stays human.",
      },
      {
        phase: "Structure",
        duration: "Weeks 1–2",
        body: "Agree data access, permission boundaries and the accuracy target. Build the evaluation set from real conversations and model inference cost per conversation before the build starts.",
      },
      {
        phase: "Publish",
        duration: "Weeks 3–6",
        body: "Ship the first use case to a limited slice of traffic with escalation live from day one. Scope widens only once evaluation and transcript review support it; the next use case waits until this one is measured.",
      },
      {
        phase: "Track",
        duration: "Monthly from launch",
        body: "Accuracy against the evaluation set, escalation quality, cost per resolved conversation and hours returned to the team — reported monthly, including the conversations that went wrong.",
      },
    ],
    goodFit: [
      "Support or ops teams where a recurring set of questions about orders, accounts or policies fills a large share of the queue",
      "Companies whose answers exist somewhere — a helpdesk, a wiki, a spreadsheet — even if they need consolidating first",
      "Teams that tried an off-the-shelf bot, removed it after confident wrong answers, and want the escalation path done properly",
      "Products that need an agent to act inside your systems, not just answer, with permissions you control",
    ],
    notFit: [
      "Teams wanting a fully autonomous agent with no human escalation on consequential decisions",
      "Very low-volume queues where evaluation and upkeep would outweigh the hours an agent could return",
      "Anyone after a generic chat widget with no access to real data behind it",
    ],
    stack: [
      "Anthropic Claude",
      "OpenAI GPT models",
      "Open-weight models (Llama, Mistral)",
      "LangGraph",
      "LlamaIndex",
      "pgvector",
      "Python",
      "Zendesk and HubSpot APIs",
    ],
    engagement:
      "A focused single-use-case agent typically ships in 3–6 weeks; multi-tool agents integrating several systems usually run 6–10 weeks. You get a fixed project quote after the discovery call, with model API usage scaling with volume, and post-launch tuning is available on a monthly retainer.",
    relatedCases: ["support-automation-with-escalation"],
    relatedPosts: ["ai-customer-support-agent-build-vs-buy", "rag-vs-fine-tuning"],
  },

  "ai-automation/workflow-automation": {
    h1: "Business Workflow Automation Services",
    tagline: "Hours back, every week, quietly.",
    intro: [
      "Our business workflow automation services take repetitive operational work — lead routing, invoice handling, data entry between systems, onboarding checklists, report compilation — and make it run on its own, with error handling and monitoring built in from the start. The best first candidates are usually the processes that quietly consume days each month and survive only because nobody has had a free week to fix them.",
      "Discovery ranks candidate processes on hours returned against build cost, using a baseline of how long the manual version takes and how often it goes wrong. It regularly concludes that some ideas on the list are not worth automating, and we say so. Where rules alone fail — invoices in five layouts, free-text emails, scanned forms — a language model handles extraction or classification as one step inside an otherwise deterministic workflow, with schema validation on its output and a human review queue for low-confidence cases.",
      "We build in n8n, Make or Zapier when orchestration is straightforward and move to custom Python services when volume, reliability or data sensitivity justify it: the cheapest tool that survives the load, not the most impressive one. Every workflow fails loudly and safely — retries with backoff, a dead-letter queue, alerting to a named owner and a documented manual fallback — and one workflow goes live and gets measured before the second one starts.",
    ],
    deliverables: [
      {
        title: "Process audit and ROI ranking",
        body: "Each candidate process mapped step by step with current hours, error rate and frequency recorded, then ranked on hours returned against build and running cost.",
      },
      {
        title: "Workflows in your existing tools",
        body: "Automations across your CRM, helpdesk, finance tools, spreadsheets and internal systems, built in n8n, Make, Zapier or custom code depending on volume and sensitivity — no platform migration required.",
      },
      {
        title: "Document and unstructured-data steps",
        body: "Model-based extraction and classification for inputs rules cannot handle, with validation on every output and a confidence threshold that routes uncertain cases to a person.",
      },
      {
        title: "Failure handling and alerting",
        body: "Retries, idempotent writes where the target systems allow it, dead-letter queues, alerts to a named owner and a written manual fallback for each workflow.",
      },
      {
        title: "Plain-language runbook",
        body: "What each workflow does, which systems it touches and how to pause it, documented so your team can own it later without reverse-engineering the logic.",
      },
    ],
    timeline: [
      {
        phase: "Audit",
        duration: "Week 1",
        body: "Walk through the processes costing the most time, baseline hours and error rates, and agree which single workflow goes first.",
      },
      {
        phase: "Structure",
        duration: "Weeks 1–2",
        body: "Confirm system access and API limits, decide where a model step is genuinely needed, define validation rules and the failure path, and estimate cost per run including any inference.",
      },
      {
        phase: "Publish",
        duration: "Weeks 1–4",
        body: "A single well-defined workflow can be live in about a week; multi-system automations take two to four weeks including testing against real data. The next workflow starts once this one is measured.",
      },
      {
        phase: "Track",
        duration: "Monthly",
        body: "Hours returned, error rate, failure alerts and cost per run reported monthly, with a review of any process changes that mean a workflow needs updating.",
      },
    ],
    goodFit: [
      "Operations, finance, sales or support teams with a high-frequency process that follows a consistent pattern",
      "Companies whose tools do not talk to each other, so someone copies data between them by hand",
      "Teams whose last no-code automation broke silently and who want one built with proper error handling",
      "Founders who want the payback period as a number before committing to a build",
    ],
    notFit: [
      "Processes still changing week to week — automate once the process has settled, not before",
      "One-off or quarterly tasks where the build cost will never be repaid in hours",
      "Problems that are really missing software, which custom development will serve better than stitched-together tools",
    ],
    stack: [
      "n8n",
      "Make",
      "Zapier",
      "Python",
      "OpenAI and Anthropic APIs",
      "Postgres",
      "AWS Lambda",
      "Slack alerting",
    ],
    engagement:
      "A single, well-defined workflow can be live in as little as a week; multi-system automations usually take two to four weeks including testing against real data. Every build is quoted before work starts, and ongoing monitoring is available after launch.",
    relatedCases: ["support-automation-with-escalation"],
    relatedPosts: ["marketing-automation-stack-by-stage"],
  },

  "ai-automation/ai-integration": {
    h1: "AI Integration Services for Existing Products",
    tagline: "AI features your users would actually miss.",
    intro: [
      "Our AI integration services add language-model and machine-learning features — search, summarisation, drafting, classification, recommendations, in-product assistants — to the product you already ship, inside your existing codebase and without a replatform. Adding AI is the easy decision; the useful one is choosing the single feature whose latency, running cost and failure modes are worth carrying.",
      "We start from a real user problem and work backwards: what the feature must do, how good it has to be before anyone would use it, and what happens when it is wrong. Candidate models — frontier models from OpenAI, Anthropic or Google for hard reasoning, smaller or open-weight models for high-volume narrow tasks — are benchmarked on your actual data for accuracy, latency and cost per request, and that projection is in front of you before anyone commits to a build.",
      "Features ship behind feature flags to a small slice of users first, with an evaluation harness running on every prompt or model change so quality is measured rather than judged by feel. Every feature degrades gracefully: confidence thresholds, human review on consequential actions, easy correction paths and a fallback to the deterministic behaviour that existed before. Features that break badly when the model misses do not ship.",
    ],
    deliverables: [
      {
        title: "Feature scoping",
        body: "A shortlist of candidate features judged against user problems, data availability and the cost of a wrong output, narrowed to the one worth building first with a written success metric.",
      },
      {
        title: "Model benchmark and cost model",
        body: "Candidate models tested on your data for accuracy, latency and cost per use, with caching, routing of cheap tasks to cheap models and hard rate limits designed in to keep the bill predictable.",
      },
      {
        title: "Evaluation harness",
        body: "A versioned test set scored on every change to prompts, retrieval or model version, so regressions surface in CI rather than in support tickets.",
      },
      {
        title: "Production integration",
        body: "The feature built to your code standards as a service or API call, with versioned prompts, observability on latency and errors, and documentation your team can maintain.",
      },
      {
        title: "Degradation and fallback paths",
        body: "Defined behaviour for timeouts, provider outages, low-confidence outputs and user corrections, so the product keeps working when the model does not.",
      },
    ],
    timeline: [
      {
        phase: "Audit",
        duration: "Week 1",
        body: "Review the product, the data it holds and the user problems on the roadmap; agree the single feature to build first and how success will be measured.",
      },
      {
        phase: "Structure",
        duration: "Weeks 1–2",
        body: "Benchmark candidate models, model cost per use, decide exactly what data the model may see, and build the evaluation set before writing feature code.",
      },
      {
        phase: "Publish",
        duration: "Weeks 3–6",
        body: "Build and release behind a flag to a small cohort, widening as adoption, quality and cost hold up. The second feature waits until the first is measured.",
      },
      {
        phase: "Track",
        duration: "Monthly",
        body: "Adoption, task completion, output quality, latency and cost per use reported monthly, alongside any model upgrades worth testing against the evaluation set.",
      },
    ],
    goodFit: [
      "Product teams with a live product, real users and a specific problem a model could take on",
      "Engineering teams who want a working AI feature in their codebase without hiring an ML team first",
      "Companies that need a cost-per-use projection before committing to a feature that scales with usage",
      "Teams with data-residency constraints that may call for self-hosted or region-locked models",
    ],
    notFit: [
      "Roadmaps where the goal is to say the product has AI rather than to solve a user problem",
      "Products without enough usage yet to tell whether a feature is helping",
      "Features where a wrong output is costly and there is no room for review, correction or fallback",
    ],
    stack: [
      "OpenAI API",
      "Anthropic API",
      "Google Gemini API",
      "Open-weight models (Llama, Mistral)",
      "TypeScript and Node.js",
      "Python",
      "pgvector",
      "LaunchDarkly or in-house feature flags",
    ],
    engagement:
      "A single, well-scoped feature typically ships in 3–6 weeks from audit to staged rollout. You get a fixed-scope quote before any build work starts, plus a separate estimate of ongoing model API costs.",
    relatedCases: ["support-automation-with-escalation"],
    relatedPosts: ["rag-vs-fine-tuning"],
  },

  "ai-automation/llm-fine-tuning-rag": {
    h1: "RAG & LLM Fine-Tuning Services",
    tagline: "Answers grounded in your knowledge, with receipts.",
    intro: [
      "Our RAG and LLM fine-tuning services ground a language model in your own knowledge — documentation, policies, contracts, product data, support history — so answers come from your sources and cite the passage they used. The two techniques solve different problems: retrieval supplies facts the model was never trained on, while fine-tuning changes how it behaves. Roughly four in five projects we scope need retrieval and not tuning, even when the brief says otherwise.",
      "The quality of a RAG system is decided long before the model is called. Chunking that respects document structure, embeddings suited to your vocabulary, hybrid keyword and vector search, reranking, and metadata filters for permissions and freshness matter more than which model sits at the end. A sync job re-embeds changed content on a schedule or webhook, so retrieval stays current without a redeploy, and low retrieval confidence triggers a fallback instead of a guess.",
      "Fine-tuning earns its cost when you need a consistent output format at scale, domain vocabulary the base model gets wrong, or lower latency and cost than a long retrieval prompt allows. Several hundred high-quality examples usually beat tens of thousands of noisy ones, and building that dataset properly is part of the work. Before launch we score retrieval relevance, answer correctness and hallucination rate on a held-out set of real questions. Data stays where your compliance requires: your cloud on enterprise API tiers with training disabled, or open-weight models inside your own VPC.",
    ],
    deliverables: [
      {
        title: "Source audit and document pipeline",
        body: "An inventory of sources, owners, access rules and update frequency, then ingestion with structure-aware chunking, embedding and a sync job for changed content.",
      },
      {
        title: "Retrieval layer",
        body: "Hybrid search with reranking and metadata filtering in pgvector, Pinecone or a managed alternative inside your own cloud account, with document permissions enforced at query time.",
      },
      {
        title: "Citation-backed answering",
        body: "Responses linked to the source passage they came from, a fallback when retrieval confidence is low, and output filtering before anything reaches the user.",
      },
      {
        title: "Fine-tuning, where warranted",
        body: "Dataset design and curation, training on hosted or open-weight models, and a head-to-head comparison against the untuned baseline so the tuning has to prove its cost.",
      },
      {
        title: "Evaluation set and regression testing",
        body: "Held-out real questions scored for retrieval relevance, answer correctness and hallucination rate, rerun on every change to chunking, prompts or models.",
      },
    ],
    timeline: [
      {
        phase: "Audit",
        duration: "Week 1",
        body: "Map the sources, who owns them and how often they change; collect the questions users actually ask; decide whether retrieval alone answers the problem.",
      },
      {
        phase: "Structure",
        duration: "Weeks 1–2",
        body: "Agree data location and access controls, build the evaluation set, set accuracy and fallback thresholds, and estimate cost per query.",
      },
      {
        phase: "Publish",
        duration: "Weeks 3–5",
        body: "Ship the retrieval pipeline for one use case and measure it before adding another. Fine-tuning, messier sources or stricter evaluation extend the build to 6–10 weeks.",
      },
      {
        phase: "Track",
        duration: "Monthly",
        body: "Retrieval relevance, answer quality, hallucination rate and cost per query reported monthly, with flagged sessions reviewed and stale or unindexed content traced back to source.",
      },
    ],
    goodFit: [
      "Teams whose answers depend on specific, current internal knowledge rather than general knowledge",
      "Support, sales engineering or operations functions spending hours searching documents for the same answers",
      "Companies with compliance requirements that dictate where data and embeddings may live",
      "Products needing a consistent output format or domain behaviour that prompting alone has not delivered",
    ],
    notFit: [
      "Teams set on fine-tuning to teach a model facts that change — retrieval handles that better and cheaper",
      "Knowledge bases so thin or contradictory that the first job is writing the documentation, not indexing it",
      "Use cases where nobody can say what a correct answer looks like, so there is nothing to evaluate against",
    ],
    stack: [
      "LlamaIndex",
      "LangGraph",
      "pgvector",
      "Pinecone",
      "OpenAI and Anthropic APIs",
      "Open-weight models (Llama, Mistral)",
      "Hugging Face Transformers",
      "Python",
    ],
    engagement:
      "A focused RAG pipeline over a well-defined data source usually ships in 3–5 weeks; fine-tuning, messier sources or tighter evaluation requirements extend that to 6–10 weeks. Scoped and quoted after discovery, once we have seen your data.",
    relatedCases: ["support-automation-with-escalation"],
    relatedPosts: ["rag-vs-fine-tuning"],
  },

  "ai-automation/predictive-analytics-ml": {
    h1: "Predictive Analytics & Custom ML Model Development",
    tagline: "Forecasts that admit what they do not know.",
    intro: [
      "Predictive analytics and custom machine learning models turn your historical data into scores and forecasts you can act on in advance: which accounts are likely to churn, how much demand to expect next week, which leads deserve a sales call, what a customer is likely to be worth. A single confident number is rarely what a decision needs, so every model we ship reports its uncertainty alongside the prediction and comes with a plan for when it drifts.",
      "The first question is whether your data supports the model at all. A short feasibility phase looks at event volume, how many outcomes you have actually observed, label quality and how much the world has changed since the data was collected. Sometimes the honest answer is no, and the right advice is to fix instrumentation and revisit in two quarters. When the answer is yes, we report the achievable baseline on holdout data and let you decide whether it clears the bar for the decision the model is meant to inform.",
      "The model family follows the target — classification for churn, fraud and lead scoring, regression for demand and lifetime value, clustering for segmentation — and we usually start with gradient-boosted trees before anything heavier. Validation uses a time-based holdout the model never saw, plus explainability checks so you can see which signals drive a prediction. Deployment is a real-time API, a nightly batch job or a feed into your warehouse, with drift monitoring and a retraining schedule attached from day one.",
    ],
    deliverables: [
      {
        title: "Data feasibility assessment",
        body: "Your data reviewed against the target you want to predict, with leakage checks, a baseline model and a written go or no-go before any modelling promise is made.",
      },
      {
        title: "Target and metric definition",
        body: "The prediction target, the decision it informs and the metric it is judged on — precision and recall, calibration, mean absolute error — agreed before training starts.",
      },
      {
        title: "Model build and validation",
        body: "Feature pipelines from your warehouse or event data, models validated on time-based holdouts, calibrated probabilities and per-prediction explanations.",
      },
      {
        title: "Deployment as a monitored service",
        body: "Versioned models served as an API, batch scoring job or warehouse table, logging inputs, predictions and eventual outcomes so live performance can be measured.",
      },
      {
        title: "Drift detection and retraining",
        body: "Alerts when input distributions or live accuracy move past agreed thresholds, and a scheduled retraining pipeline that compares each candidate against the model in production.",
      },
    ],
    timeline: [
      {
        phase: "Audit",
        duration: "Weeks 1–2",
        body: "Feasibility on your data: event volume, outcome counts, label quality and a baseline. It ends with an honest recommendation, including when the answer is not yet.",
      },
      {
        phase: "Structure",
        duration: "Weeks 2–3",
        body: "Define the target, the success metric and the decision it feeds; agree which fields the model may access and which identifiers are hashed or excluded.",
      },
      {
        phase: "Publish",
        duration: "Weeks 4–7",
        body: "Train, validate on holdout data and deploy one single-target model where it is actually used. Recommendation and multi-signal systems typically run 8–12 weeks.",
      },
      {
        phase: "Track",
        duration: "Monthly",
        body: "Live accuracy against outcomes, calibration, drift, serving cost and the business metric the model supports, reported monthly, with retraining when thresholds are crossed.",
      },
    ],
    goodFit: [
      "Companies with months to years of history on the outcome they want to predict, in a warehouse or database we can query",
      "Teams with a specific decision — retention outreach, inventory, sales prioritisation, fraud review — waiting on a better signal",
      "Growth and finance leads who want error bars alongside a forecast",
      "Revenue teams whose lead scoring was invented in a meeting and needs replacing with something validated",
    ],
    notFit: [
      "Early products without enough observed outcomes yet — the model would learn noise",
      "Problems a generic off-the-shelf tool already solves well, which we will tell you to buy instead",
      "Teams expecting a guaranteed accuracy figure before anyone has looked at the data",
    ],
    stack: [
      "Python",
      "scikit-learn",
      "XGBoost",
      "PyTorch",
      "dbt",
      "BigQuery or Snowflake",
      "AWS SageMaker",
      "MLflow",
    ],
    engagement:
      "A focused single-target model typically takes 4–7 weeks from scoping through validated deployment; recommendation and multi-signal systems usually run 8–12 weeks. A fixed project quote follows the data review, with hosting and retraining available on retainer.",
    relatedCases: ["b2b-saas-demand-engine"],
    relatedPosts: ["marketing-automation-stack-by-stage"],
  },

  "ai-automation/computer-vision-generative-ai": {
    h1: "Computer Vision & Generative AI Development",
    tagline: "Vision and generation at production volume.",
    intro: [
      "Computer vision and generative AI development covers two kinds of pipeline: models that look at images, video or documents and decide something — detection, classification, segmentation, OCR — and models that produce images or video at volume. The gap between a convincing demo and a working system is the input: real pipelines see blurred phone photos, poor lighting, unusual angles and overnight batches in the tens of thousands.",
      "We start with off-the-shelf APIs and pre-trained foundation models whenever they clear your accuracy bar, because that is faster and cheaper. Fine-tuning comes in when generic models plateau on your imagery, which is common for niche products, industrial settings and brand-specific generation; a few hundred well-labelled examples often beats training from scratch, and we can run the labelling process if you do not have one. Evaluation uses a held-out set weighted toward the failure modes that matter to you — rare defect types, edge cases, bad captures — rather than the average image.",
      "Production work is mostly inference engineering: batching, quantisation, choosing between cloud GPUs and on-device or edge deployment, and measuring the accuracy you trade for speed instead of assuming it. Where errors are expensive, a human review queue sits behind a confidence threshold. For generative work, model licensing and training-data provenance affect what you can commercially use, so we build on models whose terms permit your use case, add automated brand and quality checks, and put a human approval gate on anything customer-facing.",
    ],
    deliverables: [
      {
        title: "Task and data assessment",
        body: "The visual decision defined precisely, representative samples gathered from your real environment, and existing APIs tested against them before anything custom is built.",
      },
      {
        title: "Vision pipelines",
        body: "Detection, classification, segmentation and OCR connected to your image storage, product database or operational systems via API, batch job or edge deployment.",
      },
      {
        title: "Generative image and video workflows",
        body: "Generation at volume with prompt and reference controls, automated quality and brand-compliance checks, and a human approval gate for customer-facing output.",
      },
      {
        title: "Labelling and fine-tuning",
        body: "Labelling guidelines, managed annotation and fine-tuning on your imagery where generic models plateau, compared against the baseline so the custom work has to earn its place.",
      },
      {
        title: "Inference optimisation and review queues",
        body: "Batching, quantisation and edge deployment where latency or privacy require it, plus confidence-based routing to human review where mistakes are costly.",
      },
    ],
    timeline: [
      {
        phase: "Audit",
        duration: "Week 1",
        body: "Define the visual task, collect representative samples including the bad ones, and test off-the-shelf models against them to set a baseline.",
      },
      {
        phase: "Structure",
        duration: "Weeks 1–2",
        body: "Agree the accuracy target, evaluation set, review thresholds, image handling and licensing position, and model cost per image or per generation.",
      },
      {
        phase: "Publish",
        duration: "Weeks 3–6",
        body: "Ship one pipeline on existing models into production and measure it before the next. Projects needing data collection, annotation and custom fine-tuning usually run 8–14 weeks.",
      },
      {
        phase: "Track",
        duration: "Monthly",
        body: "Accuracy on the held-out set and live samples, review-queue volume, throughput and cost per image reported monthly, with retraining as the image distribution shifts.",
      },
    ],
    goodFit: [
      "Teams with a repeatable visual decision — matching products to a catalogue, flagging defects, extracting fields from documents",
      "Ecommerce and content teams needing on-brand imagery at volumes manual production cannot reach",
      "Products where images should stay on-device or inside your network for latency or privacy reasons",
      "Teams with a vision model already in production that is underperforming and needs an audit",
    ],
    notFit: [
      "Visual tasks without labelled examples or an agreed pass/fail standard to test the model against",
      "High-stakes visual decisions where you want no human review at all",
      "Generative use cases that depend on rights the available models’ licences cannot grant",
    ],
    stack: [
      "PyTorch",
      "OpenCV",
      "Ultralytics YOLO",
      "Hugging Face Transformers",
      "Stable Diffusion and FLUX",
      "ONNX Runtime",
      "AWS SageMaker",
      "Python",
    ],
    engagement:
      "A scoped feature built on off-the-shelf models typically ships in 3–6 weeks; projects needing data collection, annotation and custom fine-tuning usually run 8–14 weeks. A fixed project quote follows discovery, with inference or generation costs scaling with usage.",
    relatedCases: [],
    relatedPosts: [],
  },

  "ai-automation/ai-consulting": {
    h1: "AI Consulting Services for Small Business & Enterprise",
    tagline: "AI advice that ends in something working.",
    intro: [
      "AI consulting services help a business decide where AI will actually save time or money, what it will cost, and how to adopt it safely. Motion 8 Agency runs that work as a fixed ladder: a readiness audit, a discovery workshop, a strategy or policy, team training, a pilot, and fractional AI leadership when you need it ongoing.",
      "Smaller companies usually start with AI consulting for small business: a two-week AI readiness audit, a usage policy and a half-day of AI training for teams, so staff use tools like ChatGPT or Microsoft 365 Copilot well and safely. Larger organisations need enterprise AI consulting — governance, security review and a portfolio of use cases owned by named leaders — and often a fractional Chief AI Officer to keep it moving between board meetings.",
      "Every engagement ends in something you own outright: the audit report, the roadmap, the policies, the training material and any code from a pilot. Because strategy and engineering sit on the same team, a recommendation can become a working pilot without a handover — but the plan is written so any competent team could deliver it, and we will say when the right answer is to buy an existing tool or to wait.",
    ],
    deliverables: [
      {
        title: "AI Readiness Audit",
        body: "A fixed-price review of your processes, data, tools and risk, ending in a ranked list of use cases with estimated cost, effort and payback. The usual first step.",
      },
      {
        title: "Use-case discovery workshop",
        body: "One facilitated day with leadership and team leads to surface, score and shortlist AI opportunities, with a written summary of what to pilot first and what to leave alone.",
      },
      {
        title: "Strategy, policy and governance",
        body: "A roadmap with owners and budgets; an AI usage policy and approved-tools list for smaller teams; or a full governance framework for enterprises, prepared for your legal counsel to review.",
      },
      {
        title: "Team AI training",
        body: "Hands-on sessions built around your own workflows and approved tools, from a half-day workshop to a six-week cohort with practice between sessions.",
      },
      {
        title: "Pilot or proof of concept",
        body: "One use case built and measured against a baseline before anyone commits to a wider rollout, delivered by the engineers who would support it afterwards.",
      },
      {
        title: "Fractional Chief AI Officer",
        body: "Senior AI leadership for 8–16 hours a week: owning the roadmap, vendor decisions, governance and reporting to your leadership team.",
      },
    ],
    timeline: [
      {
        phase: "Audit",
        duration: "Weeks 1–3",
        body: "Interviews, tool and data review, and a ranked, costed list of use cases. Small businesses finish in two weeks, mid-market in three; enterprise audits are scoped separately.",
      },
      {
        phase: "Structure",
        duration: "Weeks 3–5",
        body: "A discovery workshop to agree priorities, then the policy, roadmap or governance framework that fits your size — each with named owners and decision points.",
      },
      {
        phase: "Publish",
        duration: "Weeks 5–12",
        body: "Staff training on the approved tools and one pilot built and measured against its baseline. The second use case waits until the first has results.",
      },
      {
        phase: "Track",
        duration: "Monthly",
        body: "Optional ongoing support — a fractional Chief AI Officer, hourly advisory or a managed service — reviewing adoption, cost and results against the roadmap.",
      },
    ],
    goodFit: [
      "Owners and leadership teams who know AI matters but have no clear first use case",
      "Companies where staff already use ChatGPT or similar tools with no policy behind it",
      "Organisations that want an independent plan before committing budget to a vendor or platform",
      "Teams that want strategy and the engineers who can build it under one roof",
    ],
    notFit: [
      "Buyers looking for a slide deck to satisfy a board, with no intention of acting on it",
      "Companies that need formal legal advice on AI regulation — we work alongside your counsel, not instead of them",
      "Teams expecting guaranteed savings figures before anyone has looked at their processes",
    ],
    stack: [
      "ChatGPT Enterprise",
      "Microsoft 365 Copilot",
      "Claude",
      "Google Gemini",
      "n8n",
      "Make",
      "Zapier",
      "Notion and Confluence",
    ],
    engagement:
      "Audits, workshops, policy packs and training are fixed-price; pilots are quoted within a published range; fractional leadership runs on a monthly retainer. All prices are in USD, work is remote-first with agreed time-zone overlap, and on-site sessions are available by arrangement.",
    relatedCases: ["support-automation-with-escalation"],
    relatedPosts: [
      "ai-consulting-cost",
      "how-to-choose-an-ai-consultant",
      "ai-readiness-checklist-small-business",
    ],
    pricing: {
      heading: "AI consulting pricing",
      intro:
        "Published prices in USD. Most engagements start with the audit and move up the ladder only when the previous step justifies it.",
      tiers: [
        {
          name: "AI Readiness Audit — Small Business",
          price: "$2,500",
          priceFrom: 2500,
          unit: "one-off",
          duration: "2 weeks",
          bestFor: "Small businesses taking a first, low-risk step",
          includes: [
            "Interviews and tool review",
            "Ranked, costed use cases",
            "Readout and written report",
          ],
          featured: true,
        },
        {
          name: "Use-Case Discovery Workshop",
          price: "$3,500",
          priceFrom: 3500,
          unit: "one-off",
          duration: "1 day",
          bestFor: "Leadership teams that need to agree priorities quickly",
          includes: [
            "One facilitated day with leaders and team leads",
            "Scored and shortlisted use cases",
            "Written summary and next steps",
          ],
        },
        {
          name: "Pilot / Proof of Concept",
          price: "$10,000–$25,000",
          priceFrom: 10000,
          priceTo: 25000,
          unit: "one-off",
          bestFor: "A chosen use case with the data to support it",
          includes: [
            "One use case built and measured",
            "Evaluation against an agreed baseline",
            "Code and documentation you own",
          ],
        },
        {
          name: "Fractional Chief AI Officer",
          price: "$6,000–$12,000 / month",
          priceFrom: 6000,
          priceTo: 12000,
          unit: "month",
          duration: "3-month minimum",
          bestFor: "Companies that need a senior owner for AI",
          includes: [
            "8–16 hours a week",
            "Roadmap, vendors and governance",
            "Monthly leadership reporting",
          ],
        },
        {
          name: "Hourly advisory",
          price: "$200 / hour",
          priceFrom: 200,
          unit: "hour",
          bestFor: "Occasional questions and second opinions",
          includes: [
            "Ad-hoc questions answered",
            "Vendor and proposal reviews",
            "Booked as needed",
          ],
        },
        {
          name: "AI Managed Service",
          price: "$2,500–$8,000 / month",
          priceFrom: 2500,
          priceTo: 8000,
          unit: "month",
          bestFor: "Teams running AI in production that want it looked after",
          includes: [
            "Monitoring of live AI workflows",
            "Prompt, model and workflow improvements",
            "Monthly report on accuracy and cost",
          ],
        },
      ],
      note: "The audit fee is credited against any build started within 90 days. Mid-market and enterprise audits, strategy and governance are priced on their own pages.",
    },
  },

  "ai-automation/ai-consulting-for-small-business": {
    h1: "AI Consultant for Small Business: Audit, Policy & Training",
    tagline: "Practical AI for teams without an AI department.",
    intro: [
      "An AI consultant for small business helps a team of 5 to 200 people find the few tasks where AI will genuinely save hours, set rules for how staff use tools like ChatGPT, and get the first project live without hiring a specialist. It starts with a fixed-price $2,500 audit and stays proportionate to your size and budget.",
      "A common starting point: staff already use AI tools on their own, nobody is sure what data is going into them, and the owner suspects there is time to win back but cannot see where. The AI Readiness Audit answers both halves — where the hours are and what the risks are — and ends with a short, ranked list of changes, each with a cost and an honest estimate of effort.",
      "From there the ladder is short. An AI policy pack gives staff clear rules, a half-day training session teaches them to use the approved tools on their own work, and Motion 8 Agency’s engineers can build the first automation if it needs building. Everything is remote-first, priced in USD, and yours to keep.",
    ],
    deliverables: [
      {
        title: "Fixed-price readiness audit",
        body: "Interviews with the people doing the work, a review of your tools and data, and a ranked list of use cases with cost, effort and estimated time saved, delivered in two weeks.",
      },
      {
        title: "AI policy pack",
        body: "An AI usage policy, an approved-tools list and plain-language staff guidance on what data can go into which tool, written for your business and ready for your HR adviser or counsel to review.",
      },
      {
        title: "Tool settings review",
        body: "A check of how Microsoft 365 Copilot, Google Gemini or ChatGPT is configured — sharing, data retention, admin controls — so the tools you already pay for are set up safely.",
      },
      {
        title: "Half-day team training",
        body: "A practical session for up to 20 people using your own documents and tasks, covering prompting, checking outputs and the policy, with a reference guide afterwards.",
      },
      {
        title: "First quick win, built",
        body: "Where the audit finds a clear candidate — inbox triage, quote drafting, report compilation — we can build it in Zapier, Make or n8n as a separately quoted follow-on.",
      },
    ],
    timeline: [
      {
        phase: "Audit",
        duration: "Weeks 1–2",
        body: "Kickoff, short interviews, a review of tools and current AI use, then a readout with a ranked list of use cases and a recommended first step.",
      },
      {
        phase: "Structure",
        duration: "Week 3",
        body: "Policy pack drafted and reviewed with you, approved-tools list agreed, and tool settings tightened where the audit found gaps.",
      },
      {
        phase: "Publish",
        duration: "Weeks 3–6",
        body: "Team training on the approved tools, and — if you choose — the first automation built and measured against the time it used to take.",
      },
    ],
    goodFit: [
      "Owner-led businesses of 5 to 200 staff with repeated admin, inbox, quoting or reporting work",
      "Teams already using ChatGPT or Copilot informally, with no policy in place",
      "Owners who want a fixed price and a clear answer before spending more",
      "Professional services firms, agencies and online retailers where time on documents and email adds up",
    ],
    notFit: [
      "Businesses that need a custom AI product built from day one — AI integration is the better route",
      "Teams without repeated processes yet, where there is little for AI to take on",
      "Anyone wanting the policy to serve as legal advice — it is prepared for your counsel or HR adviser to review",
    ],
    stack: [
      "ChatGPT Team and Enterprise",
      "Microsoft 365 Copilot",
      "Google Gemini for Workspace",
      "Claude",
      "Zapier",
      "Make",
      "n8n",
      "HubSpot",
    ],
    engagement:
      "The $2,500 audit, the policy pack, the workshop and the training are all fixed-price. Builds are quoted separately after the audit, and the audit fee is credited against any build started within 90 days.",
    relatedCases: ["support-automation-with-escalation"],
    relatedPosts: [
      "ai-readiness-checklist-small-business",
      "ai-consulting-cost",
      "how-to-choose-an-ai-consultant",
    ],
    pricing: {
      heading: "Small business AI consulting prices",
      intro: "Fixed prices in USD. Start with the audit, or pick the single piece you need.",
      tiers: [
        {
          name: "AI Readiness Audit",
          price: "$2,500",
          priceFrom: 2500,
          unit: "one-off",
          duration: "2 weeks",
          bestFor: "Owners who want to know where AI fits first",
          includes: [
            "Interviews and tool review",
            "Ranked, costed use cases",
            "Readout and written report",
          ],
          featured: true,
        },
        {
          name: "Use-Case Discovery Workshop",
          price: "$3,500",
          priceFrom: 3500,
          unit: "one-off",
          duration: "1 day",
          bestFor: "Leadership teams agreeing priorities together",
          includes: [
            "Facilitated day with owners and team leads",
            "Scored and shortlisted use cases",
            "Written summary and next steps",
          ],
        },
        {
          name: "AI Policy Pack",
          price: "$3,000",
          priceFrom: 3000,
          unit: "one-off",
          bestFor: "Teams already using AI tools without rules",
          includes: [
            "AI usage policy",
            "Approved-tools list",
            "Plain-language staff guidance",
          ],
        },
        {
          name: "Team AI Training — Half Day",
          price: "$2,500",
          priceFrom: 2500,
          unit: "one-off",
          duration: "Half day, up to 20 people",
          bestFor: "Staff who need safe, practical habits fast",
          includes: [
            "Exercises on your own tasks",
            "Output checking and data rules",
            "Reference guide to keep",
          ],
        },
      ],
      note: "The audit fee is credited against any build started within 90 days.",
    },
  },

  "ai-automation/enterprise-ai-consulting": {
    h1: "Enterprise AI Consulting & Strategy Services",
    tagline: "AI strategy that survives security review.",
    intro: [
      "Enterprise AI consulting helps a larger organisation move from scattered AI experiments to a governed portfolio: which use cases to fund, which to stop, who owns each one, and what controls they need. Motion 8 Agency delivers it as an audit, a strategy and roadmap, and a governance framework, then supports delivery through pilots or fractional leadership.",
      "The hard parts in an enterprise are rarely the model. They are data access across systems with different owners, identity and permissions, logging that satisfies audit, vendor and contract risk, and a business case that holds up when finance asks for it. Our partner James deCrescenzo has spent more than 25 years in IT architecture, cloud and cybersecurity, and the work is shaped by that: architecture and security review sit inside the strategy rather than arriving afterwards as objections.",
      "Regulation is handled as readiness and process work alongside your legal counsel — an inventory of AI systems, use-case risk classification, documented data flows and human-oversight controls that support your obligations under frameworks such as the EU AI Act, GDPR or HIPAA. We do not give legal advice. Every deliverable, from the roadmap to the governance framework, belongs to you, and we work remote-first across US, UK, European, Gulf and Australian hours, with on-site sessions by arrangement.",
    ],
    deliverables: [
      {
        title: "Enterprise AI readiness audit",
        body: "A review of your data estate, architecture, security posture, existing AI use (sanctioned and not), skills and operating model, with a written findings report and risk register.",
      },
      {
        title: "Use-case portfolio",
        body: "Candidate use cases from across business units scored on value, feasibility, data readiness and risk, with a shortlist to fund, a list to park and the reasoning for each.",
      },
      {
        title: "Strategy and roadmap",
        body: "A 12 to 24-month plan with owners, budgets, build-versus-buy decisions, platform choices and decision gates where a use case must prove itself before it scales.",
      },
      {
        title: "Governance framework",
        body: "AI policy, roles and approval workflow, model and vendor assessment criteria, an AI system inventory and monitoring requirements, prepared alongside your legal, risk and security teams.",
      },
      {
        title: "Reference architecture",
        body: "How models, retrieval, identity, logging and data residency fit your existing cloud — Azure, AWS or Google Cloud — so pilots are built on patterns security has already reviewed.",
      },
      {
        title: "Executive and team enablement",
        body: "Leadership briefings and role-based training so the people funding AI and the people using it share the same picture of what it can and cannot do.",
      },
    ],
    timeline: [
      {
        phase: "Audit",
        duration: "Weeks 1–4",
        body: "Stakeholder interviews across business units, IT and security; inventory of current AI use; review of data, architecture and controls.",
      },
      {
        phase: "Structure",
        duration: "Weeks 4–8",
        body: "Use-case portfolio scored and agreed, roadmap and governance framework drafted with your legal, risk and security teams, reference architecture reviewed.",
      },
      {
        phase: "Publish",
        duration: "Weeks 8–16",
        body: "First pilots built on the reference architecture and measured against agreed baselines, with role-based training for the teams involved.",
      },
      {
        phase: "Track",
        duration: "Quarterly",
        body: "Portfolio reviews against decision gates, governance updates as tools and obligations change, and optional fractional Chief AI Officer support between reviews.",
      },
    ],
    goodFit: [
      "Organisations with several business units where AI use is spreading faster than governance",
      "CIOs, CTOs and COOs asked by the board for an AI plan with numbers behind it",
      "Regulated or security-conscious sectors that need controls designed in from the start",
      "Companies that want strategy and delivery capacity without engaging two firms",
    ],
    notFit: [
      "Organisations seeking formal legal opinions on AI regulation — that stays with your counsel",
      "Programmes that need a large consulting bench embedded on site for many months",
      "Teams that want a strategy document with no intention of funding a pilot",
    ],
    stack: [
      "Microsoft 365 Copilot",
      "Azure OpenAI",
      "ChatGPT Enterprise",
      "Claude",
      "Google Gemini and Vertex AI",
      "Amazon Bedrock",
      "Confluence",
      "Python",
    ],
    engagement:
      "Enterprise audits, strategy and governance are scoped after a call and quoted as fixed engagements, starting from the prices below. Pilots and fractional leadership are priced separately.",
    relatedCases: ["support-automation-with-escalation"],
    relatedPosts: ["how-to-choose-an-ai-consultant", "ai-consulting-cost", "rag-vs-fine-tuning"],
    pricing: {
      heading: "Enterprise AI consulting pricing",
      intro:
        "Starting prices in USD. Enterprise work is scoped after a call, because the size of the estate drives the effort.",
      tiers: [
        {
          name: "AI Readiness Audit — Enterprise",
          price: "From $25,000",
          priceFrom: 25000,
          unit: "one-off",
          duration: "Scoped after a call",
          bestFor: "Multiple business units, systems and risk owners",
          includes: [
            "Data, architecture and security review",
            "Inventory of current AI use",
            "Findings report and risk register",
          ],
        },
        {
          name: "Use-Case Discovery Workshop",
          price: "$8,000",
          priceFrom: 8000,
          unit: "one-off",
          duration: "1 day",
          bestFor: "Executive teams aligning on priorities",
          includes: [
            "Facilitated day with business and IT leaders",
            "Scored use-case shortlist",
            "Written summary and next steps",
          ],
        },
        {
          name: "AI Strategy & Roadmap",
          price: "From $40,000",
          priceFrom: 40000,
          unit: "one-off",
          bestFor: "Boards and executives needing a funded plan",
          includes: [
            "Use-case portfolio and business cases",
            "Platform and build-versus-buy decisions",
            "Roadmap with owners and decision gates",
          ],
        },
        {
          name: "AI Governance Framework",
          price: "$20,000–$60,000",
          priceFrom: 20000,
          priceTo: 60000,
          unit: "one-off",
          bestFor: "Organisations scaling AI under regulatory scrutiny",
          includes: [
            "Policy, roles and approval workflow",
            "AI system inventory and risk classification",
            "Prepared alongside your legal counsel",
          ],
        },
      ],
      note: "The audit fee is credited against any build started within 90 days. Mid-market organisations can use the $7,500 Growth audit, with strategy and roadmap work from $12,000 to $30,000.",
    },
  },

  "ai-automation/ai-readiness-audit": {
    h1: "AI Readiness Audit & Assessment Services",
    tagline: "Know where AI pays before you spend on it.",
    intro: [
      "An AI readiness audit, or AI readiness assessment, is a fixed-price review of your processes, data, tools and risks that shows where AI will save real time or money, what each opportunity costs, and what must be fixed first. It takes two to three weeks for small and mid-sized businesses.",
      "The audit looks at four things. Processes: where hours go, how often work repeats and where errors creep in. Data: whether the information a use case needs exists, is accessible and is clean enough. Tools: what you already pay for — Microsoft 365, Google Workspace, HubSpot — and what staff are using unofficially. Risk: what data is going where, who approves new tools, and what controls you would need before going further.",
      "It is deliberately sceptical. Some ideas on your list will not be worth doing, some are better solved by a tool you can buy, and a few will need data work before AI can help; the report says so. Motion 8 Agency credits the audit fee against any build started within 90 days, so the audit is not a sunk cost if you go ahead — and if you take the plan to another team, it is written so they can deliver it.",
    ],
    deliverables: [
      {
        title: "Stakeholder and process interviews",
        body: "Conversations with leadership and the people who do the work, mapping the processes that consume the most time and the decisions inside them.",
      },
      {
        title: "Shadow AI and tool inventory",
        body: "Which AI tools staff already use, what data goes into them, and how your existing licences are configured, so risk is visible before anything new is added.",
      },
      {
        title: "Data readiness check",
        body: "Whether the data each candidate use case depends on exists, who owns it, where it lives and whether it is good enough to use.",
      },
      {
        title: "Ranked use-case list",
        body: "Each opportunity scored on value, effort, cost and risk, with a build, buy or wait recommendation and an indicative budget.",
      },
      {
        title: "Report and readout",
        body: "A written report and a live readout with your leadership, including the first step we would take — and the ones we would not.",
      },
    ],
    timeline: [
      {
        phase: "Kickoff",
        duration: "Days 1–3",
        body: "Agree scope, interviewees and access, and book the readout date so the end point is fixed from the start.",
      },
      {
        phase: "Discovery",
        duration: "Weeks 1–2",
        body: "Interviews, tool and licence review, current AI use, and a look at the data behind each candidate use case.",
      },
      {
        phase: "Analysis",
        duration: "Week 2 (Week 3 for Growth)",
        body: "Score use cases on value, effort, cost and risk; test the leading candidates against the data; draft the report.",
      },
      {
        phase: "Readout",
        duration: "End of week 2 or 3",
        body: "Walk your leadership through the findings and the ranked plan, agree the first step, and hand over the report.",
      },
    ],
    goodFit: [
      "Businesses that want an independent view before buying an AI tool or hiring for it",
      "Leaders with a long list of AI ideas and no way to choose between them",
      "Companies where staff use AI informally and leadership wants to understand the exposure",
      "Teams preparing a board or investor update that needs an AI plan grounded in facts",
    ],
    notFit: [
      "Teams that have already chosen and scoped a use case — a pilot is the quicker route",
      "Organisations needing a penetration test or a compliance certification audit",
      "Anyone expecting the audit to rubber-stamp a decision that has already been made",
    ],
    stack: [
      "Microsoft 365 Copilot",
      "Google Gemini for Workspace",
      "ChatGPT Enterprise",
      "Claude",
      "HubSpot",
      "Notion and Confluence",
      "Zapier, Make and n8n",
      "Python for data profiling",
    ],
    relatedCases: ["support-automation-with-escalation"],
    relatedPosts: [
      "ai-readiness-checklist-small-business",
      "ai-consulting-cost",
      "ai-customer-support-agent-build-vs-buy",
    ],
    pricing: {
      heading: "AI readiness audit pricing",
      intro: "Three fixed scopes in USD. Pick the one that matches the number of teams and systems involved.",
      tiers: [
        {
          name: "Small Business",
          price: "$2,500",
          priceFrom: 2500,
          unit: "one-off",
          duration: "2 weeks",
          bestFor: "Small businesses with one or two core teams",
          includes: [
            "Interviews and process mapping",
            "Tool, licence and current AI use review",
            "Ranked, costed use cases and readout",
          ],
          featured: true,
        },
        {
          name: "Growth",
          price: "$7,500",
          priceFrom: 7500,
          unit: "one-off",
          duration: "3 weeks",
          bestFor: "Mid-market companies with several departments",
          includes: [
            "Everything in Small Business",
            "Multiple departments and systems",
            "Deeper data readiness review",
          ],
        },
        {
          name: "Enterprise",
          price: "From $25,000",
          priceFrom: 25000,
          unit: "one-off",
          duration: "Scoped after a call",
          bestFor: "Multiple business units and risk owners",
          includes: [
            "Architecture and security review",
            "Governance and operating-model gaps",
            "Findings report and risk register",
          ],
        },
      ],
      note: "The audit fee is credited against any build started within 90 days of the readout.",
    },
  },

  "ai-automation/ai-training-for-teams": {
    h1: "AI Training for Employees & Teams: Hands-On Workshops",
    tagline: "Training on your work, not on generic demos.",
    intro: [
      "AI training for employees teaches your teams to use tools like ChatGPT, Microsoft 365 Copilot, Gemini or Claude on their own day-to-day work: drafting, summarising, analysis and research, with clear rules on checking outputs and protecting data. Sessions are live, hands-on and built from your real tasks, so the skills transfer the next morning.",
      "Generic AI courses teach prompts in the abstract, and adoption stalls when people go back to their desks and cannot see how it applies. Before each session we collect a handful of representative tasks from each team — anonymised where needed — and build the exercises around them. Attendees leave with prompts and checklists for their own role, not a slide deck.",
      "Training also covers judgement: when not to use AI, how to spot a confident wrong answer, and what information must never go into an unapproved tool. If you do not yet have an AI usage policy, Motion 8 Agency can write one first so the training teaches rules you have actually adopted. All material is yours to reuse internally.",
    ],
    deliverables: [
      {
        title: "Pre-session task collection",
        body: "A short intake with team leads to gather real examples and confirm which tools, plans and settings attendees have.",
      },
      {
        title: "Live workshops",
        body: "Half-day or full-day hands-on sessions for up to 20 people, with exercises on your own documents and workflows.",
      },
      {
        title: "Six-week cohort",
        body: "Weekly live sessions with practice assignments between them, so new habits are tested on real work and refined with the group.",
      },
      {
        title: "Role-based prompt library",
        body: "Reusable prompts, templates and checking steps for each team, delivered in Notion, Confluence or your intranet.",
      },
      {
        title: "Policy and safe-use module",
        body: "Plain-language guidance on data handling, output checking and approved tools, aligned with your AI policy.",
      },
    ],
    timeline: [
      {
        phase: "Intake",
        duration: "1–2 weeks before",
        body: "Collect real tasks from team leads, confirm tools and access, and agree the measures you will use to judge the training.",
      },
      {
        phase: "Sessions",
        duration: "Half day, full day or six weeks",
        body: "Live, hands-on training on your own work. Cohorts meet weekly with assignments in between.",
      },
      {
        phase: "Handover",
        duration: "After the sessions",
        body: "Prompt library, exercises and guides handed over for internal reuse. Follow-up support is agreed when we scope the sessions.",
      },
    ],
    goodFit: [
      "Teams that have AI licences but low or uneven usage",
      "Organisations rolling out Microsoft 365 Copilot, Gemini or ChatGPT Enterprise that want adoption to stick",
      "Managers who want consistent, safe practice across a department",
      "Businesses that have just adopted an AI policy and need staff to follow it",
    ],
    notFit: [
      "Engineering teams wanting deep machine-learning or model-training courses",
      "Groups larger than 20 in one session — split them into cohorts instead",
      "Buyers looking for accredited certification; this is practical training, not a certificate programme",
    ],
    stack: [
      "ChatGPT Team and Enterprise",
      "Microsoft 365 Copilot",
      "Google Gemini for Workspace",
      "Claude",
      "Notion and Confluence",
      "Zapier and Make",
    ],
    engagement:
      "Fixed prices per session or cohort, in USD. Remote by default, with in-person delivery by arrangement.",
    relatedCases: [],
    relatedPosts: ["ai-readiness-checklist-small-business", "how-to-choose-an-ai-consultant"],
    pricing: {
      heading: "Team AI training pricing",
      intro: "Fixed prices in USD for up to 20 people per workshop.",
      tiers: [
        {
          name: "Half-day workshop",
          price: "$2,500",
          priceFrom: 2500,
          unit: "one-off",
          duration: "Half day, up to 20 people",
          bestFor: "Fundamentals and safe use for one team",
          includes: [
            "Exercises on your own tasks",
            "Output checking and data rules",
            "Reference guide to keep",
          ],
        },
        {
          name: "Full-day workshop",
          price: "$4,500",
          priceFrom: 4500,
          unit: "one-off",
          duration: "Full day, up to 20 people",
          bestFor: "Role-specific workflows and longer practice",
          includes: [
            "Everything in the half day",
            "Role-based workflows",
            "Team prompt library",
          ],
        },
        {
          name: "Six-week cohort",
          price: "$9,000",
          priceFrom: 9000,
          unit: "one-off",
          duration: "6 weeks",
          bestFor: "Teams that want habits to last",
          includes: [
            "Weekly live sessions",
            "Practice assignments on real work",
            "Prompt library and progress review",
          ],
        },
      ],
      note: "Remote by default; in-person delivery is available by arrangement.",
    },
  },

  "ai-automation/fractional-chief-ai-officer": {
    h1: "Fractional Chief AI Officer Services",
    tagline: "AI leadership on the calendar, not on the payroll.",
    intro: [
      "A fractional Chief AI Officer is a senior AI leader who works part-time inside your business — typically 8 to 16 hours a week — to own the AI roadmap, choose vendors, run governance and make sure pilots turn into measured results. It gives you executive-level AI direction without the cost or commitment of a full-time hire.",
      "The role exists because AI decisions now cut across every function — which tools staff may use, which vendor contracts to sign, which use cases to fund, how to answer customers asking about your AI use — and in many companies nobody owns them. A fractional CAIO holds that portfolio, runs a regular AI review with your leadership, and keeps one current view of what is live, what is being tested and what it costs.",
      "Motion 8 Agency’s fractional CAIO works with the backing of the wider team: engineers who can build pilots, trainers for staff enablement, and partner James deCrescenzo’s 25-plus years in IT architecture, cloud and cybersecurity for the harder architecture and security calls. Engagements run remote-first with agreed overlap in your working hours, on-site days by arrangement, and everything produced — roadmaps, policies, vendor assessments — belongs to you.",
    ],
    deliverables: [
      {
        title: "AI roadmap ownership",
        body: "A living roadmap of use cases, owners, budgets and status, reviewed with leadership every month and adjusted as results come in.",
      },
      {
        title: "Vendor and platform decisions",
        body: "Evaluation of AI tools, platforms and providers against your requirements — data handling, contract terms, total cost — with a written recommendation.",
      },
      {
        title: "Governance in practice",
        body: "Keeping the AI policy, approved-tools list and system inventory current, running approvals for new use cases and coordinating with your legal and security advisers.",
      },
      {
        title: "Delivery oversight",
        body: "Steering pilots and builds — by our engineers, your team or another vendor — against agreed success measures, and calling a halt when something is not working.",
      },
      {
        title: "Leadership and board reporting",
        body: "A monthly summary of what is live, what it is returning, what it costs and which risks need a decision.",
      },
    ],
    timeline: [
      {
        phase: "Onboard",
        duration: "Month 1",
        body: "Stakeholder interviews, a review of current AI use, tools and contracts, and a baseline roadmap agreed with leadership.",
      },
      {
        phase: "Prioritise",
        duration: "Month 2",
        body: "Use cases ranked and owners named, governance gaps closed, and the first pilot scoped with a success measure.",
      },
      {
        phase: "Deliver",
        duration: "Month 3",
        body: "Pilots measured against their baselines, the monthly reporting rhythm in place, and a decision on the next quarter.",
      },
      {
        phase: "Review",
        duration: "End of month 3",
        body: "A joint review of results and priorities, and an agreed next step: continue, change the level of support, or hand over to an internal lead.",
      },
    ],
    goodFit: [
      "Companies spending on AI tools or projects with no single senior owner",
      "Leadership teams not yet ready to hire a full-time Chief AI Officer or Head of AI",
      "Businesses with several AI initiatives running in different departments",
      "Boards or investors asking for a credible AI plan and someone accountable for it",
    ],
    notFit: [
      "Companies that need a full-time, on-site executive from day one",
      "Teams looking mainly for hands-on engineering hours — a pilot or dedicated team fits better",
      "Engagements shorter than three months",
    ],
    stack: [
      "ChatGPT Enterprise",
      "Microsoft 365 Copilot",
      "Claude",
      "Google Gemini",
      "n8n",
      "HubSpot",
      "Notion and Confluence",
      "Python",
    ],
    relatedCases: ["support-automation-with-escalation"],
    relatedPosts: ["how-to-choose-an-ai-consultant", "ai-consulting-cost"],
    pricing: {
      heading: "Fractional Chief AI Officer pricing",
      tiers: [
        {
          name: "Fractional Chief AI Officer",
          price: "$6,000–$12,000 / month",
          priceFrom: 6000,
          priceTo: 12000,
          unit: "month",
          duration: "8–16 hours a week",
          bestFor: "Companies that need a senior, accountable owner for AI",
          includes: [
            "AI roadmap and use-case portfolio",
            "Vendor, platform and governance decisions",
            "Delivery oversight and monthly reporting",
          ],
          featured: true,
        },
      ],
      note: "Three-month minimum engagement. Ad-hoc AI advisory outside a retainer is available at $200 per hour. All prices in USD.",
    },
  },
};
