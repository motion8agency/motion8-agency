import { SITE } from "@/content/site";

/**
 * Open roles. Each renders at /careers/<slug> and on /careers, in the sitemap,
 * llms-full.txt and JobPosting schema. Delete a role here once it is filled:
 * its page then returns 404, which is what Google asks for with closed jobs.
 * Only publish pay and terms the owner has confirmed.
 */
export type Role = {
  slug: string;
  title: string;
  kind: "Internship" | "Full-time";
  /** True when the role can be fully remote as well as hybrid. */
  remote?: boolean;
  /** Subject line applicants use, so the inbox can be filtered. */
  subject: string;
  metaTitle: string;
  metaDescription: string;
  /** One line for the card on /careers. */
  summary: string;
  h1: string;
  lede: string;
  duration?: string;
  /** Shown as written. `stipend` also feeds the schema. */
  pay: string;
  stipend?: { min: number; max: number };
  work: string[];
  fit: string[];
  gain: { title: string; body: string }[];
  /** What to send besides a CV. */
  send: string;
  posted: string;
};

/** Where the work happens. `remote` roles can also be done fully from home. */
export const locationOf = (role: Role) =>
  role.remote ? "Hybrid in Ahmedabad, or remote" : "Hybrid, Ahmedabad";

const INTERN_GAIN = [
  {
    title: "Real projects",
    body: "Your work goes into projects for international clients, not a practice folder.",
  },
  {
    title: "Something new in AI",
    body: "You get a chance to work on India’s upcoming AI intelligence layer.",
  },
  {
    title: "People to learn from",
    body: "You work with the marketers, engineers and designers who run the work, and get feedback on yours.",
  },
];

export const ROLES: Role[] = [
  {
    slug: "marketing-intern",
    title: "Marketing Intern",
    kind: "Internship",
    remote: true,
    subject: "Marketing",
    metaTitle: "Marketing Internship, Ahmedabad or Remote | Motion 8 Agency",
    metaDescription:
      "Three-month marketing internship at Motion 8 Agency, hybrid in Ahmedabad or remote. Content, social media and campaigns. ₹5,000–10,000 a month.",
    summary: "Help companies get seen through content, social media, search and campaigns.",
    h1: "Marketing Intern",
    lede: "Good companies stay invisible all the time. Spend three months helping ours get seen, through content, social media, search and campaigns.",
    duration: "3 months",
    pay: "₹5,000–10,000 a month",
    stipend: { min: 5000, max: 10000 },
    work: [
      "Write and schedule posts, captions and short articles",
      "Research what customers search for, and what competitors publish",
      "Help set up campaigns and keep track of how they perform",
      "Use AI tools to work faster, then check what they give you",
    ],
    fit: [
      "You write clearly in English",
      "You notice why some posts work and others get ignored",
      "You ask questions early and finish what you start",
      "You’re curious about AI. Experience is a bonus, not a requirement",
    ],
    gain: INTERN_GAIN,
    send: "Add a link to anything you’ve written, designed or posted. A college project or a personal page counts.",
    posted: "2026-12-30",
  },
  {
    slug: "sales-intern",
    title: "Sales Intern",
    kind: "Internship",
    remote: true,
    subject: "Sales",
    metaTitle: "Sales Internship, Ahmedabad or Remote | Motion 8 Agency",
    metaDescription:
      "Three-month sales internship at Motion 8 Agency, hybrid in Ahmedabad or remote. Learn research, outreach and calls. ₹5,000–10,000 a month.",
    summary: "Help the right companies find us through research, outreach, calls and follow-ups.",
    h1: "Sales Intern",
    lede: "Every project here starts with someone starting a conversation. Spend three months learning how, through research, outreach, calls and follow-ups.",
    duration: "3 months",
    pay: "₹5,000–10,000 a month",
    stipend: { min: 5000, max: 10000 },
    work: [
      "Research companies and find the right person to speak to",
      "Write short, personal emails and LinkedIn messages",
      "Join calls, take notes and learn to run them yourself",
      "Follow up on time and keep our CRM up to date",
    ],
    fit: [
      "You speak and write English comfortably",
      "You like talking to people you don’t know yet",
      "You hear “no” and move on to the next one",
      "You’re organised enough that nobody has to chase you",
    ],
    gain: INTERN_GAIN,
    send: "Add three or four lines on a time you persuaded someone. It doesn’t have to be about sales.",
    posted: "2026-12-30",
  },
  {
    slug: "content-creator",
    title: "In-House Content Creator",
    kind: "Full-time",
    subject: "Content Creator",
    metaTitle: "Content Creator Job in Ahmedabad | Motion 8 Agency",
    metaDescription:
      "Motion 8 Agency is hiring an in-house content creator in Ahmedabad. Plan, shoot and edit short video, reels and posts for our own brands. Hybrid role.",
    summary: "Plan, shoot and edit the videos and posts that show people what we do.",
    h1: "In-House Content Creator",
    lede: "We build software, AI and marketing, and far too little of it gets filmed. Come and own how Motion 8 looks, sounds and shows up online.",
    pay: "Discussed on the first call",
    work: [
      "Come up with ideas and turn them into scripts people watch to the end",
      "Shoot and edit reels, short videos and photos",
      "Get our team comfortable on camera, or step in front of it yourself",
      "Make content for Motion 8 Agency and Motion 8 Labs, our AI education brand",
      "See what works, and make more of it",
    ],
    fit: [
      "You can shoot and edit on your own, on a phone or a camera",
      "You know Instagram and LinkedIn need different things",
      "You can explain something technical in plain words",
      "You’d rather publish this week than polish for a month",
    ],
    gain: [
      {
        title: "Your own channel to build",
        body: "You decide what we make and how it looks, with the founder close by for quick answers.",
      },
      {
        title: "Plenty to film",
        body: "Client projects, AI builds and our courses at Motion 8 Labs give you plenty of stories.",
      },
      {
        title: "A team behind you",
        body: "Designers, marketers and developers work alongside you, so good ideas get made.",
      },
    ],
    send: "Add links to three pieces you made yourself, and tell us what you did on each.",
    posted: "2026-12-30",
  },
  {
    slug: "sales-development-representative",
    title: "Sales Development Representative (SDR)",
    kind: "Full-time",
    subject: "SDR",
    metaTitle: "SDR Job in Ahmedabad (Hybrid) | Motion 8 Agency",
    metaDescription:
      "Motion 8 Agency is hiring a Sales Development Representative in Ahmedabad. Research companies, start conversations and book sales calls. Hybrid role.",
    summary: "Start conversations with companies abroad and turn the good ones into booked calls.",
    h1: "Sales Development Representative",
    lede: "You’ll be the first person a future client hears from. Find companies we can help, start the conversation and book the call.",
    pay: "Discussed on the first call",
    work: [
      "Build lists of companies that fit, mostly outside India",
      "Reach out by email, LinkedIn and phone, with a real reason each time",
      "Ask good questions and work out who we can genuinely help",
      "Book calls for the team and brief them properly beforehand",
      "Keep the CRM accurate, and tell us what prospects keep saying",
    ],
    fit: [
      "You’ve done outreach, calling or sales before and can talk about your results",
      "Your spoken and written English is strong",
      "You’re comfortable talking to people in other countries and time zones",
      "You research before you write, and you follow up without being told",
    ],
    gain: [
      {
        title: "Something worth selling",
        body: "Software, AI and marketing from one team, so you can offer what the client needs.",
      },
      {
        title: "International clients",
        body: "You’ll speak with founders and business leaders in several countries.",
      },
      {
        title: "A direct line to the founder",
        body: "What you hear from prospects shapes what we offer and how we talk about it.",
      },
    ],
    send: "Add a short cold email you’d send to a company of your choice, asking for a first call.",
    posted: "2026-12-30",
  },
];

export const getRole = (slug: string) => ROLES.find((r) => r.slug === slug);

/** Opens the applicant's email app with the subject and an outline filled in. */
export const applyHref = (subject: string) =>
  `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
    [
      "Hi Motion 8,",
      "",
      "Name:",
      "Phone:",
      "City:",
      "Links to my work:",
      "Why this role, in a few lines:",
      "",
      "My CV is attached.",
    ].join("\r\n"),
  )}`;
