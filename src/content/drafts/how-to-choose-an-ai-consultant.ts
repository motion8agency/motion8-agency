import type { Post } from "@/content/posts";

export const post: Post = {
  slug: "how-to-choose-an-ai-consultant",
  title: "How to choose an AI consultant (and the red flags to avoid)",
  metaTitle: "How to Choose an AI Consultant: Red Flags | Motion 8 Agency",
  metaDescription:
    "How to choose an AI consultant: the questions to ask, the red flags to avoid, AI consultant vs AI agency vs in-house, and what good deliverables look like.",
  excerpt:
    "The right AI consultant leaves you with a fixed scope, a way to measure success and outputs you own. Here is how to test for that before you sign.",
  published: "2026-12-01",
  readingMinutes: 7,
  category: "AI",
  intro: [
    "Choose an AI consultant on evidence, not enthusiasm: a fixed scope with named deliverables, a plan for measuring whether the work succeeded, clear ownership of everything produced, and no dependence on a single vendor. Ask how they would test your first use case. Walk away from anyone promising results before they have seen your data.",
    "The market is crowded and the vocabulary is shared, so most proposals sound alike on the first call. The differences show up in the details: what you will receive, how success is judged, and what happens when the engagement ends. Below are the questions that surface those differences, the red flags worth walking away from, and how to decide between a consultant, an agency and an in-house hire.",
  ],
  sections: [
    {
      heading: "What separates a useful AI consultant from a costly one?",
      body: [
        "A good AI consultant helps you decide what to do with AI, in what order and at what cost, then helps you prove it works on your own data. The output is better decisions and a tested plan, not a slide deck full of possibilities.",
        "In practice that means understanding your processes before your technology, finding the few use cases where value and feasibility overlap, naming the data and risk issues that would block them, and designing a small, measured test before anyone commits to a large build.",
        "It also means saying no. Some use cases are not ready, some are cheaper solved without AI, and some are better bought than built. A consultant who never recommends against spending is not giving you advice.",
      ],
    },
    {
      heading: "What questions should you ask before hiring an AI consultant?",
      body: [
        "Ask questions that reveal how they handle scope, measurement, ownership and risk, because those decide whether the engagement is useful. Credentials and tool lists matter less.",
        "What exactly will we receive, in what format, and by when? Look for named documents and dates, not activities.",
        "How would you measure whether our first use case works? A good answer mentions a baseline, an evaluation set built from real examples, and a decision rule agreed in advance.",
        "Which tools and vendors do you have commercial relationships with? Referral fees and partnerships are not wrong in themselves, but you should know about them.",
        "Who owns the outputs: documents, prompts, evaluation data, code and configurations? The answer should be you, in writing.",
        "Who will do the work? Meet the person who will run the engagement, not only the person selling it.",
        "What would you advise us not to do? The answer shows whether they have listened.",
      ],
    },
    {
      heading: "Why is a missing scope or evaluation plan a red flag?",
      body: [
        "Without a fixed scope you cannot tell whether the work is finished, and without an evaluation plan you cannot tell whether it worked. Either gap turns an engagement into open-ended billing.",
        "Watch for proposals built around activities, such as “discovery”, “exploration” or “ongoing optimisation”, with no defined output or end point. Open-ended phases are sometimes legitimate, but they should be short, priced and followed by a written scope.",
        "The evaluation gap is subtler. A pilot judged by a demo will look good, because demos are chosen to look good. Ask how the system will be tested on real cases it has not seen, how errors will be counted, and what result would mean stopping. If nobody can define a correct output, the use case is not ready to build.",
      ],
    },
    {
      heading: "How do you spot vendor lock-in and ownership problems?",
      body: [
        "Lock-in shows up as recommendations that only work with one platform, and ownership problems as contracts that leave prompts, data or code with the consultant. Both are cheap to prevent before signing and expensive to unwind after.",
        "Ask why a particular model or platform was chosen and what the alternative would be. A sound recommendation explains the trade-off; a locked-in one cannot name an alternative.",
        "Check where things will live. Accounts, repositories, vector stores and API keys should sit in your organisation’s accounts from day one, not the consultant’s.",
        "Read the intellectual property clause. Deliverables, evaluation sets, prompt libraries and any code should transfer to you on payment. Some consultants reuse their own frameworks, which is reasonable, but you need a licence to keep using whatever your system depends on.",
      ],
    },
    {
      heading: "Which hype claims should make you walk away?",
      body: [
        "Walk away from guaranteed savings, fixed percentage gains or headcount reductions promised before the consultant has seen your data and processes. Nobody can know those numbers in advance.",
        "Be equally wary of claims that a tool is fully autonomous, never makes mistakes, or needs no human review. Every AI system makes errors; the question is how often, how they are caught and what they cost.",
        "Be cautious with case studies you cannot check. Ask what was measured, over what period and against what baseline. A credible consultant will tell you what did not work as readily as what did.",
        "And treat urgency as a sales tactic. A good use case will still be a good use case after a two-week audit.",
      ],
    },
    {
      heading: "AI consultant vs AI agency vs in-house: which is right?",
      body: [
        "Use an independent consultant for advice and direction, an AI agency when you need advice and delivery from one accountable team, and in-house hires once AI is a permanent, growing part of how you operate. Many businesses use all three at different stages.",
        "An independent consultant is often the most affordable route to senior judgement, but usually cannot build what they recommend, so you will need a second supplier for delivery.",
        "An agency can carry the work from audit to pilot to production, which removes the handover gap. The trade-off is that an agency may lean towards building. Ask whether they would recommend buying an existing tool when that is the better answer. Motion 8 Agency works on the agency model, and that is the question we would expect you to put to us.",
        "In-house is right when the volume of AI work is steady and strategic. Hiring before you know what you need is the expensive version. A fractional leader can bridge the gap until you do.",
      ],
    },
    {
      heading: "What do good AI consulting deliverables look like?",
      body: [
        "Good deliverables are specific enough to act on without the consultant in the room: a prioritised list of use cases with reasons, a roadmap with costs and owners, an evaluation plan, and the policies needed to run it. If you could not hand it to another supplier, it is not finished.",
        "A use-case backlog should rate each idea on value, feasibility, data readiness and risk, with the reasoning written down.",
        "A roadmap should sequence the work, name owners, estimate costs including licences and internal time, and state what would cause a change of course.",
        "An evaluation plan should define the baseline, the test set, the metrics and the decision rule.",
        "Policy and governance documents should be usable by staff and fit your existing approval paths. Treat them as readiness and process work done alongside your legal counsel, not as legal advice.",
      ],
    },
    {
      heading: "How should you run the selection process?",
      body: [
        "Shortlist two or three providers, give each the same brief, and compare written proposals on scope, evaluation, ownership and who does the work. Price matters, but only after those four are comparable.",
        "Write a one-page brief: the business problem, the processes involved, the data you think is relevant, constraints such as sensitive data, and what a good outcome would look like.",
        "Start small. A fixed-price audit or workshop is a low-risk way to see how a provider works before committing to a larger engagement. Motion 8 Agency publishes its prices for that reason, so you can compare like with like.",
        "Check references on the things that matter: did they deliver what was scoped, were problems raised early, and did the client keep full control of what was built?",
      ],
    },
  ],
  faqs: [
    {
      question: "What is the difference between an AI consultant and an AI agency?",
      answer:
        "An AI consultant mainly advises: assessing readiness, prioritising use cases and shaping strategy and governance. An AI agency usually advises and also builds, taking work through pilot to production with one team. Choose a consultant when you need direction, and an agency when you want a single accountable partner from plan to working system.",
    },
    {
      question: "Should an AI consultant be independent of AI vendors?",
      answer:
        "Not necessarily, but they should be open about it. Partnerships can bring useful expertise and pricing. What matters is that recommendations explain the trade-offs, name alternatives, and disclose any referral fees or commercial relationships. Ask directly, and get the answer in writing before the engagement starts.",
    },
    {
      question: "How long should a first AI consulting engagement last?",
      answer:
        "Short enough to judge the provider on real output. Readiness audits and use-case workshops typically run from a day to a few weeks; pilots usually take a couple of months. Avoid committing to long retainers before you have seen a completed deliverable and know whether the working relationship suits you.",
    },
    {
      question: "What should an AI consulting contract include?",
      answer:
        "Named deliverables with dates, the people doing the work, a change process for scope, an evaluation method for any pilot, confidentiality and data-handling terms, and an intellectual property clause transferring outputs to you on payment. It should also state where systems and accounts will live, ideally in your own organisation from the start.",
    },
    {
      question: "Can an AI consultant guarantee results?",
      answer:
        "No credible one will before seeing your data and processes. They can commit to scope, timeline, method and a clear evaluation, so you will know whether something worked. Treat any promise of fixed savings or percentage gains in an early sales conversation as a reason to look harder at everything else in the proposal.",
    },
  ],
  related: [
    { name: "AI Consulting", href: "/ai-automation/ai-consulting" },
    { name: "Enterprise AI Consulting", href: "/ai-automation/enterprise-ai-consulting" },
    { name: "AI Readiness Audit", href: "/ai-automation/ai-readiness-audit" },
    { name: "Fractional Chief AI Officer", href: "/ai-automation/fractional-chief-ai-officer" },
  ],
};
