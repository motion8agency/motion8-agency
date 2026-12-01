import type { PolicyTemplate } from "./types";

export const aiPolicyTemplate: PolicyTemplate = {
  slug: "ai-policy-template",
  metaTitle: "Free AI Policy Template (Acceptable Use) | Motion 8 Agency",
  metaDescription:
    "Free AI acceptable use policy template for employees: approved tools, data rules, human review, IP, disclosure and incident reporting. Ready to adapt.",
  h1: "Free AI Policy Template: AI Acceptable Use Policy",
  lede:
    "A ready-to-adapt AI acceptable use policy for your staff. Copy it, replace the placeholders with your details, check it with your legal adviser and share it with your team.",
  answer:
    "An AI acceptable use policy is a written set of rules explaining how employees may use AI tools at work. It names approved tools, lists data that must never be entered, sets out acceptable and prohibited uses, requires human review of outputs, and explains how to report incidents, so staff can use AI productively without exposing the business.",
  sections: [
    {
      heading: "Why every business needs an AI acceptable use policy",
      body: [
        "Staff are often already using AI chat tools, sometimes on personal accounts, whether or not the business has approved them. Without clear rules, customer details, contracts or passwords can end up in tools you don’t control, and AI-generated mistakes can reach customers unchecked.",
        "A short, plain-language policy fixes that. It tells people what they can do, not just what they can’t, which encourages safe experimentation instead of hidden use. It also gives you a documented position if a client, insurer, auditor or regulator asks how you manage AI.",
      ],
    },
    {
      heading: "How to adapt this AI policy template",
      body: [
        "Replace every placeholder in square brackets, such as [Company Name] and [AI Lead], with your own details. List the AI tools you actually approve, and remove any clauses that don’t apply to you. Keep the language simple so every employee can understand it.",
        "Check the policy against the laws and rules that apply where you operate and in your industry. Depending on location, that may include GDPR and the EU AI Act, UK GDPR, CCPA and other US state privacy laws, PIPEDA in Canada, the Australian Privacy Act or the UAE’s PDPL, plus any sector rules in finance, healthcare or legal services.",
      ],
    },
    {
      heading: "Rolling the policy out to your team",
      body: [
        "Publishing a policy is not the same as adopting it. Introduce it in a team meeting, explain the reasoning behind the data rules, and show examples of good and bad use. Ask every employee to sign the acknowledgement and keep a record.",
        "Pair the policy with practical training so people know how to use the approved tools well. Review it at least every six months, because AI tools, vendor terms and regulations change quickly.",
      ],
    },
    {
      heading: "Going beyond a template",
      body: [
        "A template is a starting point. Businesses handling regulated data, building AI into customer-facing products or operating across several jurisdictions usually need a fuller governance framework: risk assessments for each use case, vendor due diligence and clear approval workflows.",
        "Motion 8 Agency helps teams put that in place as part of AI governance work, and the AI Readiness Audit ($2,500 for small businesses) includes a review of your current AI use, data risks and policy gaps.",
      ],
    },
  ],
  faqs: [
    {
      question: "What should an AI acceptable use policy include?",
      answer:
        "At minimum: purpose and scope, a list of approved tools, data that must never be entered, acceptable and prohibited uses, a requirement for human review of outputs, rules on intellectual property and disclosure, security and access controls, how to report incidents, training expectations, who owns the policy, a review schedule and an employee acknowledgement.",
    },
    {
      question: "What are the risks of having no AI policy at work?",
      answer:
        "Without written rules, staff decide for themselves what goes into AI tools. Customer data or contracts can end up in personal accounts you don’t control, unchecked AI errors can reach clients, and you have no documented answer when a client, insurer or auditor asks how you manage AI. A short policy closes those gaps at little cost.",
    },
    {
      question: "Is this AI policy template legally binding?",
      answer:
        "The template becomes part of your workplace rules once you adopt it and employees acknowledge it, but it is not legal advice. Employment and privacy laws differ between the USA, UK, EU, Canada, Australia and the UAE. Have a qualified legal adviser review your adapted version before you roll it out to staff.",
    },
    {
      question: "Can employees use free AI tools like ChatGPT at work?",
      answer:
        "That is your decision, and the policy should state it clearly. Many businesses restrict work use to business or enterprise versions of AI tools, because those plans typically offer stronger data protection and admin controls than free personal accounts. Check each vendor’s current terms on data retention and model training before approving it.",
    },
    {
      question: "How often should an AI policy be reviewed?",
      answer:
        "Review it at least every six months, and sooner if you adopt a major new AI tool, a vendor changes its data terms, a relevant law changes or an incident occurs. Assign a named owner, such as your AI Lead, to run the review and communicate any changes to staff, then collect fresh acknowledgements.",
    },
  ],
  related: [
    { name: "AI governance and policy", href: "/ai-automation/ai-governance-policy" },
    { name: "AI training for teams", href: "/ai-automation/ai-training-for-teams" },
    { name: "AI Readiness Audit", href: "/ai-automation/ai-readiness-audit" },
    { name: "AI readiness checklist for small businesses", href: "/blog/ai-readiness-checklist-small-business" },
  ],
  title: "[Company Name] AI Acceptable Use Policy",
  disclaimer:
    "This is a template for general information only and is not legal advice. Laws and regulations vary by country, state and industry. Adapt this policy to your business and have it reviewed by your legal counsel before adopting it.",
  clauses: [
    {
      heading: "1. Purpose and scope",
      body: [
        "This policy explains how employees of [Company Name] may use artificial intelligence (AI) tools at work. Its purpose is to help everyone use AI productively while protecting our customers, our people, our data and our reputation.",
        "It applies to all employees, contractors, temporary staff and anyone else working on behalf of [Company Name], on any device, whenever they use AI tools for company work or with company information.",
        "“AI tools” means any software that generates or analyses text, images, audio, video or code using AI, including chat assistants, writing and meeting assistants, image generators, coding assistants and AI features built into other software.",
      ],
    },
    {
      heading: "2. Approved tools",
      body: [
        "You may only use AI tools listed as approved by [AI Lead]. The current approved list is: [list approved tools and the account type, e.g. company business or enterprise accounts].",
        "Use approved tools only through company-provided accounts. Do not use personal AI accounts for company work.",
        "To request a new tool, contact [AI Lead]. New tools are assessed for security, data handling, vendor terms and cost before approval. Do not connect AI tools, browser extensions or plug-ins to company systems without approval.",
      ],
    },
    {
      heading: "3. Data you must never enter into AI tools",
      body: [
        "Unless [AI Lead] has approved a specific tool and use for that data in writing, you must never enter the following into any AI tool:",
        "Personal information about customers, employees or other individuals, such as names combined with contact details, ID numbers, financial details, health information or other sensitive personal data.",
        "Passwords, API keys, access tokens, security codes or any other credentials.",
        "Confidential company information, including unreleased financials, pricing strategy, contracts, legal matters, trade secrets and source code that is not approved for AI use.",
        "Information covered by a non-disclosure agreement or client confidentiality terms, and any regulated data (for example payment card, health or financial records) subject to legal or industry rules.",
        "If you are unsure whether information is allowed, do not enter it. Ask [AI Lead] first, or remove identifying details before using the tool.",
      ],
    },
    {
      heading: "4. Acceptable uses",
      body: [
        "Provided you follow this policy, you are encouraged to use approved AI tools to:",
        "Draft, edit and summarise internal documents, emails and notes.",
        "Brainstorm ideas, outlines and options for marketing, planning and problem-solving.",
        "Research general topics, while checking facts against reliable sources.",
        "Analyse non-sensitive or anonymised data, and help write formulas, scripts or code that you will review and test.",
        "Prepare first drafts of customer-facing content, which must be reviewed by a person before it is sent or published.",
      ],
    },
    {
      heading: "5. Prohibited uses",
      body: [
        "You must not use AI tools to:",
        "Make final decisions about hiring, firing, pay, promotion, credit, eligibility or other matters that significantly affect individuals without meaningful human review.",
        "Create content that is unlawful, discriminatory, harassing, deceptive or defamatory, or that infringes anyone else’s rights.",
        "Impersonate a real person, or create fake reviews, testimonials or misleading claims.",
        "Get around security controls, access data you are not authorised to see, or monitor colleagues without approval.",
        "Provide professional advice (for example legal, financial or medical) to customers without review by a qualified person.",
      ],
    },
    {
      heading: "6. Human review and accuracy",
      body: [
        "AI tools can produce content that sounds confident but is wrong, out of date, biased or made up. You are responsible for any work you produce with AI, just as if you had written it yourself.",
        "Before using AI output, check facts, figures, names, quotations, links and references against reliable sources. Review code for errors and security issues before it is used.",
        "Any AI-assisted content sent to customers, published externally or used in a decision must be reviewed and approved by a person with the right knowledge.",
      ],
    },
    {
      heading: "7. Intellectual property and ownership of outputs",
      body: [
        "Work you create using AI tools as part of your job belongs to [Company Name], in line with your employment or contractor agreement.",
        "The legal position on copyright in AI-generated content varies between countries and may not give full protection. For important assets such as logos, product names or key content, involve [AI Lead] before relying on AI-generated material.",
        "Do not enter third-party copyrighted material into AI tools unless you have the right to do so, and do not ask AI tools to reproduce or closely imitate protected works, brands or the style of a specific living creator for commercial use.",
      ],
    },
    {
      heading: "8. Transparency and disclosure",
      body: [
        "Be honest about AI use. If a customer, colleague or partner asks whether AI was used in your work, tell them.",
        "Disclose AI use where the law, a contract or a client requires it, and where people would reasonably expect to know, for example when a customer is chatting with an AI assistant rather than a person.",
        "Follow [Company Name]’s guidance on labelling AI-generated images, audio or video: [insert disclosure guidance].",
      ],
    },
    {
      heading: "9. Security and access",
      body: [
        "Protect your AI tool accounts in the same way as other company accounts: use strong unique passwords, turn on multi-factor authentication and never share login details.",
        "Where available, use settings that stop the vendor using company data to train its models, and follow any data retention settings set by [AI Lead].",
        "Be alert to AI-enabled scams, such as convincing phishing emails or voice and video impersonation. Verify unusual requests for payments, data or access through a separate trusted channel.",
        "Access to approved AI tools is removed when you leave [Company Name] or change roles.",
      ],
    },
    {
      heading: "10. Incident reporting",
      body: [
        "Report the following to [AI Lead] and [IT/Security contact] immediately, and in any case within [24 hours]:",
        "Any restricted data entered into an AI tool by mistake.",
        "AI output that has caused, or could cause, harm, such as incorrect information sent to a customer.",
        "Use of unapproved AI tools for company work, or any suspected security issue involving an AI tool.",
        "Reporting quickly allows us to limit any harm and meet legal obligations, such as data breach notification deadlines. Reports made in good faith will not lead to disciplinary action for the person reporting.",
      ],
    },
    {
      heading: "11. Training",
      body: [
        "All staff must complete [Company Name]’s AI training before using approved AI tools for work, and refresher training when this policy or the approved tools change significantly.",
        "Training covers how to use approved tools effectively, how to protect data, how to check outputs, and how to report concerns.",
      ],
    },
    {
      heading: "12. Roles and ownership",
      body: [
        "[AI Lead] owns this policy. They maintain the approved tools list, review new tool requests, answer questions and coordinate incident response with [IT/Security contact].",
        "Managers make sure their teams understand and follow this policy.",
        "Every employee is responsible for using AI tools in line with this policy. Breaches may lead to disciplinary action in line with [Company Name]’s disciplinary procedure.",
      ],
    },
    {
      heading: "13. Review cadence",
      body: [
        "[AI Lead] will review this policy at least every six months, and sooner if we adopt a significant new AI tool, a vendor changes its terms, relevant laws change or an incident shows the policy needs updating.",
        "Policy version: [version number]. Last reviewed: [date]. Next review due: [date].",
      ],
    },
    {
      heading: "14. Acknowledgement",
      body: [
        "I confirm that I have read and understood the [Company Name] AI Acceptable Use Policy, and I agree to follow it. I understand that I can ask [AI Lead] if I have questions.",
        "Name: ____________________",
        "Role: ____________________",
        "Signature: ____________________",
        "Date: ____________________",
      ],
    },
  ],
};
