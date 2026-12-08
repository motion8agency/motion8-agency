import type { Post } from "@/content/posts";

export const post: Post = {
  slug: "eu-ai-act-for-smes",
  title: "EU AI Act for small businesses: what to do before December 2027",
  metaTitle: "EU AI Act for Small Businesses | Motion 8 Agency",
  metaDescription:
    "Does the EU AI Act apply to your small business? Provider vs deployer, the 2026 Omnibus timeline, high-risk uses SMEs hit, and a practical readiness checklist.",
  excerpt:
    "Most small businesses are deployers of low-risk AI, but hiring, credit and education tools can be high-risk, with obligations from 2 December 2027. Here is how to tell where you stand and what to prepare now.",
  published: "2026-12-09",
  readingMinutes: 9,
  category: "AI",
  intro: [
    "The EU AI Act applies to most small businesses that use AI with EU customers, staff or users, but usually lightly. If you only use everyday tools, your duties today are AI literacy and transparency. Hiring, credit scoring or student assessment tools can be high-risk, with obligations from 2 December 2027.",
    "Below is how to work out whether the Act applies to you, the timeline as it stands after the 2026 Digital Omnibus, what being a deployer of low-risk AI means in practice, the high-risk uses small firms actually run into, and a readiness checklist. This is a practical guide, not legal advice: confirm your own position with your legal counsel.",
  ],
  sections: [
    {
      heading: "Does the EU AI Act apply to my business?",
      body: [
        "It applies if you build or use AI systems in a professional capacity and either you are based in the EU, you place AI on the EU market, or the output of your AI is used in the EU. Your obligations then depend on your role, provider or deployer, and on how risky the use is.",
        "A provider develops an AI system, or has one developed, and puts it on the market or into service under its own name. A software company selling an AI-powered screening tool is a provider. So is a business that builds its own customer-facing chatbot on top of a model and offers it under its brand.",
        "A deployer uses an AI system under its own authority for professional purposes. A recruitment agency using a vendor’s CV-ranking tool, a lender using a third-party credit model, or an online shop running an off-the-shelf support chatbot is a deployer. Purely personal, non-professional use is outside the Act.",
        "Roles can shift. If you put your own name on a high-risk system, substantially modify it, or change its intended purpose so that it becomes high-risk, you can take on provider obligations. If you customise AI tools heavily, ask your counsel which role you hold for each one.",
      ],
    },
    {
      heading: "What is the EU AI Act timeline after the Digital Omnibus?",
      body: [
        "As it stands, prohibited practices and AI literacy have applied since 2 February 2025, general-purpose AI model rules since 2 August 2025, and transparency rules and national enforcement since 2 August 2026. High-risk rules for Annex III uses now apply from 2 December 2027, and for AI in regulated products from 2 August 2028.",
        "The 2026 Digital Omnibus on AI, Regulation (EU) 2026/1744, entered into force on 27 July 2026 and moved the high-risk deadlines. Stand-alone high-risk systems, such as those used in employment, education and credit, moved from August 2026 to 2 December 2027. AI embedded in products covered by EU product safety law moved to 2 August 2028.",
        "The Omnibus also added two prohibitions, on AI systems that generate non-consensual intimate imagery and child sexual abuse material, which apply from 2 December 2026. Providers of systems that generate synthetic content and were on the market before 2 August 2026 have until 2 December 2026 to meet the machine-readable marking duty.",
        "The AI literacy duty was softened. Providers and deployers must still take measures to support AI literacy among staff who operate AI on their behalf, but the Act no longer requires a specific or “sufficient” level for each person. Dates and details can be refined by guidance, so check the current text with your counsel before relying on any one of them.",
      ],
    },
    {
      heading: "What does the AI Act mean for SMEs using low-risk AI?",
      body: [
        "For most SMEs it means three things: do not use AI for any prohibited practice, support your staff’s AI literacy, and be open with people when they deal with AI or AI-generated content. Everyday tools such as writing assistants, spam filters or forecasting tools fall in the minimal-risk tier with no specific duties under the Act.",
        "The Act sorts AI into four tiers. Unacceptable-risk practices, such as social scoring or emotion recognition in the workplace, are banned. High-risk uses carry the heavy obligations. Limited or transparency-risk uses, such as chatbots and deepfakes, carry disclosure duties. Everything else is minimal risk.",
        "Transparency duties are split. Providers must design chatbots so people know they are talking to AI, unless that is obvious. Deployers must disclose deepfake image, audio or video content, and AI-generated text published to inform the public on matters of public interest, unless a person has reviewed it and taken editorial responsibility.",
        "Low risk under the AI Act does not mean low risk overall. Data protection law, consumer law and sector rules still apply to how you use AI, which is why a short AI policy is worth having even if the Act asks little of you. Our guide on how to write an AI policy covers what to put in it.",
      ],
    },
    {
      heading: "Which high-risk AI uses do small businesses actually hit?",
      body: [
        "The high-risk uses SMEs most often hit are in hiring and people management, credit decisions, education and assessment, and access to essential services such as insurance. These are listed in Annex III, and their obligations apply from 2 December 2027.",
        "Employment is the most common. AI used to target job adverts, screen or filter applications, rank candidates, or inform decisions on promotion, dismissal, task allocation or performance monitoring is high-risk. Recruitment agencies and any business using AI features in an applicant tracking system should check this first.",
        "Credit and insurance come next. AI that assesses creditworthiness or sets credit scores is high-risk, except when used to detect financial fraud, as is AI used for risk assessment and pricing in life and health insurance. Lenders, brokers and buy-now-pay-later providers are the usual SMEs affected.",
        "Education and training providers are also in scope when AI decides admissions, evaluates learning outcomes, assigns education levels or proctors tests. An online course provider that grades assessments with AI may be deploying a high-risk system.",
        "There is a filter. A system listed in Annex III may not be high-risk if it only performs a narrow procedural or preparatory task and does not materially influence the outcome, though anything that profiles people stays high-risk. Whether that filter applies to a particular tool is a judgement to make with your counsel.",
      ],
    },
    {
      heading: "What do deployers of high-risk AI have to do?",
      body: [
        "Deployers of high-risk AI must use the system according to the provider’s instructions, assign trained people to oversee it, keep the logs it produces, monitor how it performs and tell affected people it is being used. Providers carry the heavier duties, such as conformity assessment and technical documentation.",
        "Human oversight has to be real: the people overseeing the system need the competence, training and authority to question or override it. Where you control the input data, it must be relevant and sufficiently representative for the purpose.",
        "Automatically generated logs under your control must be kept for at least six months, unless other law says otherwise. If you suspect the system presents a risk, notify the provider and the relevant authority and suspend use.",
        "Employers must inform workers and their representatives before putting a high-risk system into use at work, and people subject to decisions made or assisted by an Annex III system must be told it is being used. Personal data processing alongside all of this remains subject to GDPR.",
      ],
    },
    {
      heading: "What should be on an EU AI Act compliance checklist?",
      body: [
        "A practical EU AI Act readiness checklist has eight items: an AI inventory, a risk classification for each use, vendor questions, transparency notices, AI literacy training, human oversight, log retention and an AI policy. Work through them in that order, because each step depends on the one before.",
        "1. AI inventory. List every AI tool and AI feature in use, including those built into software you already pay for, with the owner, purpose, data used and whether the output affects people in the EU.",
        "2. Classify each use. Record whether you are provider or deployer and which tier it sits in: prohibited, high-risk, transparency or minimal. Flag anything touching hiring, credit, insurance, education or worker monitoring for counsel review.",
        "3. Vendor questions. Ask suppliers of any potentially high-risk tool how they classify it, what their conformity plans are for December 2027, what instructions for use and logs they will provide, and how they support human oversight.",
        "4. Transparency notices. Make sure customer-facing chatbots say they are AI, and label deepfake media you publish. 5. AI literacy. Give staff role-appropriate training and keep a record of what was covered and when.",
        "6. Human oversight and 7. logs. For high-risk uses, name the trained people who review outputs and can override them, and confirm logs are retained for at least six months. 8. Policy. Pull it together in an AI policy; our free AI policy template is a starting point.",
        "Motion 8 Agency does this as readiness work alongside your legal counsel, through AI compliance readiness and AI governance and policy projects. For a small business, the AI Policy Pack ($3,000) covers the policy and rollout material.",
      ],
    },
    {
      heading: "What should businesses outside the EU do about the AI Act?",
      body: [
        "Businesses outside the EU, including in the UK, USA, Canada, Australia and the UAE, should map which of their AI systems are sold into the EU or produce output used there, because those systems can be in scope even with no EU office. Then apply the same checklist to those systems.",
        "The Act covers providers placing AI on the EU market wherever they are based, and providers and deployers outside the EU where the AI’s output is used in the EU. A US software firm selling an AI feature to EU customers, or a UAE company screening EU-based job applicants with AI, should assume the Act may reach them until counsel says otherwise.",
        "Non-EU providers of high-risk systems generally need an authorised representative in the EU before placing them on the market. If you sell AI products into the EU, factor that into your 2027 plans now.",
        "Your EU customers will also start asking questions. Expect procurement teams to request AI inventories, classifications and documentation, so having them ready shortens sales cycles as well as reducing risk.",
      ],
    },
  ],
  faqs: [
    {
      question: "Are SMEs exempt from the EU AI Act?",
      answer:
        "No, there is no general exemption, but the Act eases the load. SMEs can use simplified technical documentation, get priority access to regulatory sandboxes, and face fines capped at the lower of the fixed amount or the turnover percentage. The 2026 Omnibus extended some of these measures to small mid-caps. Check how they apply to you with your counsel.",
    },
    {
      question: "Is using ChatGPT or Copilot at work high-risk under the AI Act?",
      answer:
        "Not by itself. Using a general-purpose assistant to draft, summarise or brainstorm is normally minimal risk for the business using it. It becomes a different question if you use it to screen candidates, assess creditworthiness or grade students, because the use, not the tool, decides the risk tier. Record those uses in your AI inventory.",
    },
    {
      question: "What are the maximum fines under the EU AI Act?",
      answer:
        "Up to €35 million or 7% of worldwide annual turnover for prohibited practices, up to €15 million or 3% for most other breaches, and up to €7.5 million or 1% for supplying incorrect information to authorities. For larger firms the higher figure applies; for SMEs the lower one does. National authorities set the actual penalties.",
    },
    {
      question: "Does a website chatbot need an AI disclosure under the AI Act?",
      answer:
        "In most cases, yes, from 2 August 2026. The provider must design the chatbot so people are told they are interacting with AI unless that is obvious from context. If you build your own chatbot on a model, you may be the provider. If you use an off-the-shelf tool, check the vendor’s disclosure is switched on and visible.",
    },
    {
      question: "Is the December 2027 high-risk deadline likely to move again?",
      answer:
        "Nobody can promise it will not, but it is now set in law by Regulation (EU) 2026/1744 rather than a proposal. Planning on 2 December 2027 is the sensible assumption. High-risk readiness, especially vendor conformity and oversight processes, takes months, so starting in 2026 or early 2027 leaves time to absorb any further changes.",
    },
  ],
  related: [
    { name: "AI Compliance Readiness", href: "/ai-automation/ai-compliance-readiness" },
    { name: "AI Governance & Policy", href: "/ai-automation/ai-governance-policy" },
    { name: "How to write an AI policy", href: "/blog/how-to-write-an-ai-policy" },
    { name: "AI for recruitment and staffing", href: "/ai-consulting/recruitment-staffing" },
  ],
};
