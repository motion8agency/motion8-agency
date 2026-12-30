import { locationOf, ROLES } from "@/content/careers";
import { CASE_STUDIES } from "@/content/cases";
import { getFaqs } from "@/content/faqs";
import { INDUSTRIES } from "@/content/industries";
import { getServiceDetail } from "@/content/service-details";
import { PILLARS, PLATFORMS, PLATFORM_PARENT } from "@/content/pillars";
import { POSTS } from "@/content/posts";
import { HOME_FAQS, SITE } from "@/content/site";
import { aiPolicyTemplate } from "@/content/tools/ai-policy-template";
import { readinessQuiz } from "@/content/tools/readiness-quiz";
import { roiCalculator } from "@/content/tools/roi-calculator";

/**
 * /llms-full.txt — a full Markdown digest of the site for LLM ingestion
 * (llmstxt.org convention). Generated from the same content modules the pages
 * render from, at build time, so it can never drift from the live copy.
 * Curated index lives in public/llms.txt.
 */
export const dynamic = "force-static";

const url = (path: string) => (path === "/" ? SITE.url : `${SITE.url}${path}`);
const faqBlock = (faqs: { question: string; answer: string }[]) =>
  faqs.length
    ? ["#### FAQs", "", ...faqs.flatMap((f) => [`**Q: ${f.question}**`, "", f.answer, ""])]
    : [];
const list = (items: string[]) => items.map((i) => `- ${i}`);

function build(): string {
  const out: string[] = [];
  const push = (...lines: string[]) => out.push(...lines);

  push(
    `# ${SITE.name}`,
    "",
    `> ${SITE.description}`,
    "",
    `- Website: ${SITE.url}`,
    `- Email: ${SITE.email}`,
    `- Offices: ${SITE.offices}`,
    `- Founded: ${SITE.founded}`,
    `- Tagline: ${SITE.tagline}`,
    `- Contact: ${url("/contact")}`,
    `- Curated index: ${url("/llms.txt")}`,
    "",
    "## About",
    "",
    ...faqBlock(HOME_FAQS),
  );

  for (const p of PILLARS) {
    push(
      `## Pillar ${p.index}: ${p.name}`,
      "",
      `URL: ${url(`/${p.slug}`)}`,
      "",
      `**${p.h1}**`,
      "",
      p.lede,
      "",
      "Process:",
      ...p.process.map((s) => `${s.num}. ${s.title} — ${s.body}`),
      "",
      ...faqBlock(p.faqs),
    );
    for (const s of p.services) {
      const d = getServiceDetail(p.slug, s.slug);
      push(
        `### ${s.name}`,
        "",
        `URL: ${url(`/${p.slug}/${s.slug}`)}`,
        "",
        `**${d?.h1 ?? s.h1}**`,
        "",
        ...(d ? [...d.intro.flatMap((para) => [para, ""])] : [s.lede, ""]),
        "What's included:",
        ...list(s.includes),
        "",
        ...(d
          ? [
              "Deliverables:",
              ...list(d.deliverables.map((x) => `${x.title} — ${x.body}`)),
              "",
              "Good fit if:",
              ...list(d.goodFit),
              "",
              "Not a fit if:",
              ...list(d.notFit),
              "",
              ...(d.pricing
                ? [
                    `Pricing (USD) — ${d.pricing.heading}:`,
                    ...list(
                      d.pricing.tiers.map((t) =>
                        [t.name, t.price, t.duration].filter(Boolean).join(" — "),
                      ),
                    ),
                    ...(d.pricing.note ? ["", d.pricing.note] : []),
                    "",
                  ]
                : []),
            ]
          : []),
        ...faqBlock(getFaqs(`${p.slug}/${s.slug}`).length ? getFaqs(`${p.slug}/${s.slug}`) : s.faqs),
      );
    }
  }

  push(
    "## Ecommerce platforms",
    "",
    `Parent service: ${url(`/${PLATFORM_PARENT.pillar}/${PLATFORM_PARENT.service}`)}`,
    "",
  );
  for (const pl of PLATFORMS) {
    push(
      `### ${pl.name}`,
      "",
      `URL: ${url(`/platforms/${pl.slug}`)}`,
      "",
      `**${pl.h1}**`,
      "",
      pl.lede,
      "",
      "What's included:",
      ...list(pl.includes),
      "",
      ...faqBlock(pl.faqs),
    );
  }

  push(
    "## Case studies",
    "",
    "Client names are withheld. Measures are what each engagement is measured against (targets), not claimed results.",
    "",
  );
  for (const c of CASE_STUDIES) {
    push(
      `### ${c.title}`,
      "",
      `URL: ${url(`/case-studies/${c.slug}`)}`,
      "",
      `- Client: ${c.client}`,
      `- Industry: ${c.industry}`,
      `- Region: ${c.region}`,
      `- Pillar: ${c.pillar}`,
      `- Engagement: ${c.engagement}`,
      "",
      c.summary,
      "",
      "Challenge:",
      ...list(c.challenge),
      "",
      "Approach:",
      ...c.approach.map((a) => `- **${a.title}** — ${a.body}`),
      "",
      "Measured against:",
      ...list(c.measures),
      "",
      `Services: ${c.services.map((s) => `[${s.name}](${url(s.href)})`).join(", ")}`,
      "",
    );
  }

  push("## Blog", "", `Index: ${url("/blog")}`, "");
  for (const post of POSTS) {
    push(
      `### ${post.title}`,
      "",
      `URL: ${url(`/blog/${post.slug}`)}`,
      `Published: ${post.published}${post.updated ? ` · Updated: ${post.updated}` : ""} · Category: ${post.category} · ${post.readingMinutes} min read`,
      "",
      post.excerpt,
      "",
      ...post.intro.flatMap((para) => [para, ""]),
      "Sections:",
      ...list(post.sections.map((s) => s.heading)),
      "",
      ...faqBlock(post.faqs),
    );
  }

  push("## Free AI tools", "");
  const toolPage = (
    t: { slug: string; h1: string; lede: string; answer: string; sections: { heading: string; body: string[] }[]; faqs: { question: string; answer: string }[] },
    extra: string[],
  ) =>
    push(
      `### ${t.h1}`,
      "",
      `URL: ${url(`/${t.slug}`)}`,
      "",
      t.lede,
      "",
      t.answer,
      "",
      ...extra,
      ...t.sections.flatMap((s) => [`#### ${s.heading}`, "", ...s.body.flatMap((p) => [p, ""])]),
      ...faqBlock(t.faqs),
    );
  toolPage(readinessQuiz, [
    `Free, ungated quiz: ${readinessQuiz.questions.length} questions scored 0–3 across ${Array.from(
      new Set(readinessQuiz.questions.map((q) => q.dimension)),
    ).join(", ")}.`,
    "",
    "Score bands:",
    ...list(readinessQuiz.bands.map((b) => `${b.min}–${b.max}%: ${b.label} — ${b.summary}`)),
    "",
  ]);
  toolPage(roiCalculator, ["Formula:", ...list(roiCalculator.formula), ""]);
  toolPage(aiPolicyTemplate, [
    `Template: ${aiPolicyTemplate.title}`,
    "",
    `Disclaimer: ${aiPolicyTemplate.disclaimer}`,
    "",
    "Clauses:",
    ...list(aiPolicyTemplate.clauses.map((c) => c.heading)),
    "",
  ]);

  push(
    "## AI consulting by industry",
    "",
    `Index: ${url("/ai-consulting")} · Hub: ${url("/ai-automation/ai-consulting")}`,
    "",
    "Regulatory work is readiness and documentation alongside the client's legal counsel — not legal advice.",
    "",
  );
  for (const ind of INDUSTRIES) {
    push(
      `### ${ind.h1}`,
      "",
      `URL: ${url(`/ai-consulting/${ind.slug}`)}`,
      "",
      ind.answer,
      "",
      "Use cases:",
      ...ind.useCases.map(
        (u) =>
          `- **${u.title}** (${u.effort} effort) — Problem: ${u.problem} Approach: ${u.approach} Data needed: ${u.dataNeeded}`,
      ),
      "",
      "Regulations:",
      ...list(ind.regulations.map((r) => `${r.name} — ${r.note}`)),
      "",
      ...faqBlock(ind.faqs),
    );
  }

  push("## Careers", "", `Open roles: ${url("/careers")}`, "");
  for (const r of ROLES) {
    push(
      `### ${r.title}`,
      "",
      `URL: ${url(`/careers/${r.slug}`)}`,
      `${r.kind} · ${locationOf(r)} · ${r.duration ? `${r.duration} · ` : ""}Pay: ${r.pay} · Posted: ${r.posted}`,
      "",
      r.lede,
      "",
      "What you’ll do:",
      ...list(r.work),
      "",
      "You’ll fit if:",
      ...list(r.fit),
      "",
      `Apply: email ${SITE.email} with “${r.subject}” in the subject line. ${r.send}`,
      "",
    );
  }

  push("## Contact", "", `- Start a project: ${url("/contact")}`, `- Email: ${SITE.email}`, "");

  return out.join("\n");
}

export function GET() {
  return new Response(build(), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
