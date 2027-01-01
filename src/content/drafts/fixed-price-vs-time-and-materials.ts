import type { Post } from "@/content/posts";

export const post: Post = {
  slug: "fixed-price-vs-time-and-materials",
  title: "Fixed price vs time and materials: which software contract should you choose?",
  metaTitle: "Fixed Price vs Time and Materials | Motion 8 Agency",
  metaDescription:
    "Fixed price vs time and materials for software projects: who carries the risk, when each contract fits, how capped and hybrid models work, and what to sign.",
  excerpt:
    "The contract type decides who pays when the estimate is wrong. Here is how to match fixed price, time and materials or a hybrid to what you actually know about the project.",
  published: "2027-01-02",
  readingMinutes: 10,
  category: "Software",
  intro: [
    "Choose a fixed price when the scope can be written down, tested and left alone until delivery. Choose time and materials when you expect to learn and change direction as you build. If you are somewhere between the two, pay for a short discovery phase first, then fix the price of each phase or cap the total.",
    "This guide is for founders, operations leads and procurement teams comparing proposals for custom software. It explains who carries the risk under each model, where the hybrids help, and which clauses matter. It draws on published US and UK government contracting guidance, checked in January 2027. It is general information, so work with your legal counsel on the contract itself.",
  ],
  sections: [
    {
      heading: "What is the difference between fixed price and time and materials?",
      body: [
        "Under a fixed-price contract you pay an agreed amount for an agreed result, however long it takes the supplier. Under time and materials you pay for the hours worked at agreed rates, plus any agreed expenses. The practical difference is who pays when the estimate turns out to be wrong.",
        "With a fixed price, the supplier absorbs an overrun on the agreed scope. In return, the supplier needs that scope to hold still, and will normally price in some allowance for the unknowns. Anything outside the written scope becomes a change request with its own cost.",
        "With time and materials, you absorb the overrun, but you also keep the benefit when something proves easier than expected. You can reorder priorities at any point, drop features you no longer want and stop when the product is good enough. The price of that freedom is that somebody on your side has to steer.",
        "Neither model makes software cheaper by itself. Each one puts the uncertainty in a different place, and a sensible choice starts with how much uncertainty you really have.",
      ],
    },
    {
      heading: "When is a fixed-price contract the right choice?",
      body: [
        "A fixed price is right when both sides could read the scope and agree, without a debate, whether the finished work meets it. Migrations, defined integrations, a marketing site with approved designs, an audit, or a first release with a locked feature list are all good candidates.",
        "It also suits buyers who need one approved number, for example where a board or a grant sets the budget, and buyers who cannot spare someone to manage priorities every week.",
        "The main risk is a false sense of certainty. The UK government’s Contracting for Agile guidance note describes what happens when a contract is signed against an imperfect specification: change requests, overruns or scope reductions that only show themselves much later. A fixed price on a vague brief delays the argument about money without preventing it.",
        "Be careful with a quote that arrives quickly and without questions. Either the supplier has added a generous margin for what it does not know, or it has not noticed what it does not know. The second case costs you more, because the pressure to recover the loss tends to fall on testing, documentation and the seniority of the people assigned.",
      ],
    },
    {
      heading: "When does time and materials make more sense?",
      body: [
        "Time and materials makes sense when the work cannot be estimated honestly in advance: a new product still looking for its shape, an old codebase nobody has examined, AI features that depend on how your data behaves, or continuous improvement of a live system.",
        "The US Federal Acquisition Regulation takes a similar line for government buyers. It allows a time-and-materials contract only when it is not possible at the outset to estimate the extent or duration of the work, or its costs, with reasonable confidence. You are not bound by that rule as a private company, but it is a useful test: if the work can be estimated, ask why it is not being priced.",
        "The same regulation is blunt about the weakness. It says this contract type provides no positive profit incentive for the contractor to control costs or work efficiently, which is why it calls for oversight. The UK guidance adds that the buyer bears the risk of poor quality, though it accepts that time and materials may be the most suitable approach in some cases.",
        "So choose it only if you can supervise it. That means a product owner who sets priorities, working software demonstrated every week or two, and timesheets that map to items you recognise. If nobody on your side has the time, a flexible contract turns into an open tab.",
      ],
    },
    {
      heading: "Which hybrid contract models work for software projects?",
      body: [
        "The most useful hybrids are paid discovery followed by a fixed-price build, a fixed price per phase, and time and materials with a cap. Each gives you some of the certainty of a fixed price without pretending that everything is known on day one.",
        "Discovery, then fix: a short first phase produces the written scope, the technical approach and a list of risks. The build is then priced against that document. The UK guidance points to discovery as the place where time and materials is more likely to be appropriate, followed by a move to a more structured model. You can also buy discovery itself at a fixed price, since its outputs are easy to define. Make sure you own those outputs and can take them to another supplier.",
        "Fixed price per phase: you agree a price for the next release or a set of sprints, and agree the following one when you get there. The commitment stays small, both sides re-estimate with better information, and you have a natural point to stop.",
        "Capped time and materials: you pay for actual hours up to a ceiling. The wording of the cap matters more than the number. In US federal contracts the contractor exceeds the ceiling at its own risk. In a private contract, a cap may mean that the supplier must finish the agreed scope at its own expense, or only that work stops when the money runs out. Those are very different promises, so have the contract state which one you are buying.",
        "A monthly team rate is a close relative: you pay for a stable group of people and direct their backlog. It fits long-running product work, and our guide to hiring a dedicated development team covers it in detail.",
      ],
    },
    {
      heading: "How do you choose the right contract for your project?",
      body: [
        "Answer five questions about the project before you discuss price. If most answers point to certainty, ask for a fixed price. If most point to learning, use time and materials with controls. If they are split, separate the project into parts and contract each part differently.",
        "Can you write acceptance criteria today? If you can describe how each feature will be tested, the scope is ready to be fixed. If you can only describe the goal, it is not.",
        "How likely is the scope to change? Be honest about stakeholders who have not seen the plan yet, and about what you expect to learn from your first users. How much depends on things neither side controls, such as a third-party API, old data or an external approval? Those are poor things to fix a price on until somebody has investigated them.",
        "Who will manage the work on your side, and for how many hours a week? And what hurts more: paying somewhat above the budget, or receiving exactly what was specified and finding it is no longer what you need?",
        "An example: a distributor wants a customer ordering portal connected to an ageing stock system. The portal screens can be specified, so they suit a fixed price. The stock system has no documentation, so the connection starts with a short, capped investigation and is priced once its findings are in. One project, two contract types, and nobody has to guess.",
      ],
    },
    {
      heading: "What should the contract include under either model?",
      body: [
        "Whichever model you choose, the contract should settle scope, acceptance, changes, payment, ownership and exit. Most disputes come from one of those being left to goodwill, and all of them are easier to agree before work begins.",
        "Scope and exclusions: list what is included and, just as importantly, what is not. Data migration, content entry, third-party licence fees, hosting, accessibility and post-launch support are the usual surprises. Acceptance: state how work is tested, how long you have to review it, and what counts as a defect to be fixed free of charge as opposed to a new request.",
        "Changes: a fixed-price contract needs a simple written process in which each change is described, priced and approved before anyone starts. Under time and materials, you need an agreed threshold at which the supplier must warn you that an estimate is about to be exceeded.",
        "Payment: tie fixed-price instalments to working deliverables you can check, not to calendar dates. For time and materials, agree named roles and rates, a monthly budget, itemised invoices and notice before any rate or team change.",
        "Ownership and exit: the code, designs and documentation should be assigned to you, and the repositories and cloud accounts should be in your name from the start. Add a notice period and a handover obligation. Access is the protection people forget; if you hold the repository, ending a contract is an inconvenience instead of a crisis.",
      ],
    },
    {
      heading: "How do you compare a fixed-price quote with a time-and-materials estimate?",
      body: [
        "Compare them on the same scope and the same assumptions, not on the headline figure. A fixed quote is a commitment with exclusions; an estimate is a forecast with none of the risk removed. Ask each bidder for the information that the other format would have shown you.",
        "Ask the fixed-price bidder for its assumptions, its exclusions, the rates it will charge for changes, and who will do the work. Ask the time-and-materials bidder for a low, expected and high estimate, what would push the project towards the high end, and how you would find out.",
        "Then budget for the whole thing. Set aside a contingency under both models: for changes in one, for overruns in the other. Include the time of your own people, and the cost of running the product after launch. Our article on MVP development cost explains which scope decisions move those numbers most.",
        "Finally, notice how each supplier reacts when you ask what could go wrong. A specific answer is a better sign than a low price.",
        "Motion 8 Agency prices discovery as a fixed piece of work, quotes a fixed price where the scope is truly defined, such as an integration or a migration, and usually runs longer builds at a monthly team rate. Clients own the code and IP from the first commit in every case. If you have proposals in front of you and want to talk through which model fits, contact us.",
      ],
    },
  ],
  faqs: [
    {
      question: "Is fixed price more expensive than time and materials?",
      answer:
        "It can be, because a careful supplier includes an allowance for risk that you pay whether or not anything goes wrong. Time and materials removes that allowance but leaves you to fund any overrun. On well-understood work the gap is often small. On uncertain work, the fixed quote will usually be either high, or low and followed by change requests.",
    },
    {
      question: "Can you use agile development with a fixed-price contract?",
      answer:
        "Yes. The usual approach is to fix the budget and the timeframe, agree the outcomes, and let the detailed feature list flex within them. UK government guidance describes setting a fixed price for a whole agile project or for each sprint cycle. What does not work is fixing price, deadline and every feature, then calling the process agile.",
    },
    {
      question: "What is a not-to-exceed clause in a software contract?",
      answer:
        "It is a ceiling on what you can be charged under a time-and-materials agreement. Check what happens when the ceiling is reached: whether the supplier must complete the agreed scope at its own cost, or may simply stop. Also ask for an early warning, for example when most of the budget has been used, so you can cut scope while there is still a choice.",
    },
    {
      question: "Can we switch from time and materials to fixed price mid-project?",
      answer:
        "Yes, and it is often sensible once the uncertain parts have been built. Pick a clean point, such as the end of a release, and write down what is finished, what remains and how it will be accepted. Ask for a price on the remainder only. Agree who is responsible for defects in the earlier work, because that is where confusion tends to start.",
    },
    {
      question: "How do you stop a time-and-materials project running over budget?",
      answer:
        "Set a monthly budget and review it against working software, not hours alone. Order the backlog so the most valuable work is done first, which means you can stop early and still have something useful. Ask for a refreshed estimate to completion at every review. If it rises twice in a row, pause and cut scope before approving more time.",
    },
  ],
  related: [
    { name: "Custom Software Development", href: "/software-development/custom-software-development" },
    { name: "MVP development cost and timeline: what drives the number", href: "/blog/mvp-development-cost" },
    { name: "How to hire a dedicated development team and keep control", href: "/blog/hire-dedicated-development-team" },
    { name: "Outsourcing software development to India", href: "/blog/outsourcing-software-development-to-india" },
  ],
};
