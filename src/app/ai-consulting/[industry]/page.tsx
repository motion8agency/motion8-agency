import Link from "next/link";
import { notFound } from "next/navigation";
import { FaqSection } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { Nav } from "@/components/Nav";
import { PageHero } from "@/components/PageHero";
import { PillarMotif } from "@/components/motion/PillarMotif";
import { SplitReveal } from "@/components/motion/Reveal";
import { MidCta } from "@/components/service/MidCta";
import { Reveal } from "@/components/service/Reveal";
import { SectionNav, type SectionLink } from "@/components/service/SectionNav";
import {
  AnswerBlock,
  EYEBROW,
  EYEBROW_DARK,
  EYEBROW_LIGHT,
  H2,
  SECTION,
} from "@/components/tools/ToolShared";
import { CASE_STUDIES } from "@/content/cases";
import { INDUSTRIES, getIndustry, type IndustryUseCase } from "@/content/industries";
import { POSTS } from "@/content/posts";
import { SITE } from "@/content/site";
import { absolute, breadcrumbSchema, buildMetadata, faqSchema } from "@/lib/seo";

const CONTACT = "/contact?service=ai-consulting";
const HUB = "/ai-automation/ai-consulting";

/** Industry name mid-sentence: "Law firms" → "law firms", but "SaaS" stays "SaaS". */
const inSentence = (name: string) =>
  /[A-Z]/.test(name.slice(1)) ? name : name.charAt(0).toLowerCase() + name.slice(1);

/* Badge tone per effort level: the label carries the meaning, colour only reinforces it. */
const EFFORT_TONE: Record<IndustryUseCase["effort"], string> = {
  Low: "border-edge-stone bg-cream text-light-body",
  Medium: "border-terracotta/40 bg-terracotta/10 text-terracotta-dark",
  High: "border-terracotta-dark bg-terracotta-dark text-white",
};

type Params = { params: Promise<{ industry: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return INDUSTRIES.map((i) => ({ industry: i.slug }));
}

export async function generateMetadata({ params }: Params) {
  const { industry: slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) return {};
  return buildMetadata({
    title: industry.metaTitle,
    description: industry.metaDescription,
    path: `/ai-consulting/${industry.slug}`,
  });
}

/** Six other industries, taken in order after this one so links spread evenly. */
function otherIndustries(slug: string) {
  const at = INDUSTRIES.findIndex((i) => i.slug === slug);
  const n = INDUSTRIES.length;
  return Array.from({ length: Math.min(6, n - 1) }, (_, k) => INDUSTRIES[(at + 1 + k) % n]);
}

export default async function IndustryPage({ params }: Params) {
  const { industry: slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) notFound();

  const path = `/ai-consulting/${industry.slug}`;
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "AI & Automation", path: "/ai-automation" },
    { name: "AI Consulting", path: HUB },
    { name: "By industry", path: "/ai-consulting" },
    { name: industry.name, path },
  ];

  const relatedPosts = industry.relatedPosts
    .map((s) => POSTS.find((p) => p.slug === s))
    .filter((p): p is (typeof POSTS)[number] => Boolean(p));
  const relatedCases = industry.relatedCases
    .map((s) => CASE_STUDIES.find((c) => c.slug === s))
    .filter((c): c is (typeof CASE_STUDIES)[number] => Boolean(c));
  const others = otherIndustries(industry.slug);

  const sections: SectionLink[] = [
    { id: "who", label: "Who it's for" },
    { id: "use-cases", label: "Use cases" },
    { id: "regulations", label: "Regulations" },
    { id: "risks", label: "Risks" },
    { id: "systems", label: "Systems" },
    { id: "start", label: "How we start" },
    { id: "faq", label: "FAQ" },
    ...(relatedPosts.length || relatedCases.length ? [{ id: "reading", label: "Further reading" }] : []),
    { id: "industries", label: "Other industries" },
  ];

  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${absolute(path)}#service`,
    name: industry.h1,
    description: industry.metaDescription,
    serviceType: "AI consulting",
    url: absolute(path),
    provider: { "@id": `${SITE.url}/#organization` },
    areaServed: SITE.areaServed,
    audience: { "@type": "BusinessAudience", audienceType: industry.name },
  };

  return (
    <>
      <JsonLd schemas={[breadcrumbSchema(crumbs), faqSchema(industry.faqs), service]} />

      <Nav solid />

      <main id="main">
        <PageHero
          crumbs={crumbs}
          eyebrow={`AI consulting — ${industry.name}`}
          heading={industry.h1}
          lede={industry.lede}
          primary={{ label: "Start a Project", href: CONTACT }}
          secondary={{ label: "All industries", href: "/ai-consulting" }}
          motif={<PillarMotif pillar="ai-automation" />}
        />

        <AnswerBlock answer={industry.answer} />
        <div aria-hidden className="h-14 bg-cream md:h-20" />

        <SectionNav items={sections} />

        {/* Who this is for */}
        <Reveal as="section" id="who" className={`${SECTION} bg-stone text-light-body`}>
          <div className="grid gap-10 md:grid-cols-[300px_1fr] md:gap-12 lg:grid-cols-[380px_1fr] lg:gap-14">
            <div>
              <div className={EYEBROW_LIGHT}>Fit</div>
              <SplitReveal as="h2" className={H2}>
                Who this is for
              </SplitReveal>
            </div>
            <ul className="m-0 list-none p-0">
              {industry.whoFor.map((item, i) => (
                <li
                  key={item}
                  data-reveal
                  className={`grid grid-cols-[48px_1fr] items-start gap-4 border-t border-edge-stone py-5 ${
                    i === industry.whoFor.length - 1 ? "border-b" : ""
                  }`}
                >
                  <span className="pt-0.5 text-[12px] font-extrabold tracking-[.14em] text-terracotta-dark">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[16px] font-bold leading-[1.6] md:text-[17px]">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        {/* Use cases */}
        <Reveal as="section" id="use-cases" className={`${SECTION} bg-cream text-light-body`}>
          <div className={EYEBROW_LIGHT}>Where AI earns its keep</div>
          <SplitReveal as="h2" className={H2}>
            {`AI use cases for ${inSentence(industry.name)}`}
          </SplitReveal>
          <ul className="m-0 mt-10 grid list-none gap-5 p-0 md:grid-cols-2">
            {industry.useCases.map((uc) => (
              <li
                key={uc.title}
                data-reveal
                className="flex min-w-0 flex-col rounded-card border border-edge-card bg-white p-7 md:p-8"
              >
                <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-3">
                  <h3 className="m-0 min-w-0 flex-1 text-[19px] font-extrabold leading-[1.3] tracking-[-0.015em] md:text-[21px]">
                    {uc.title}
                  </h3>
                  <span
                    className={`shrink-0 rounded-pill border px-3 py-1 text-[11.5px] font-extrabold uppercase tracking-[.1em] ${EFFORT_TONE[uc.effort]}`}
                  >
                    {uc.effort} effort
                  </span>
                </div>
                <dl className="m-0 mt-5 space-y-4 text-[15px] leading-[1.7]">
                  <div>
                    <dt className={`${EYEBROW} text-light-muted`}>Problem</dt>
                    <dd className="m-0 mt-1.5 text-light-muted">{uc.problem}</dd>
                  </div>
                  <div>
                    <dt className={`${EYEBROW} text-light-muted`}>Approach</dt>
                    <dd className="m-0 mt-1.5">{uc.approach}</dd>
                  </div>
                  <div className="border-t border-edge-card pt-4">
                    <dt className={`${EYEBROW} text-light-muted`}>Data needed</dt>
                    <dd className="m-0 mt-1.5 text-[14px] text-light-muted">{uc.dataNeeded}</dd>
                  </div>
                </dl>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Regulations */}
        <Reveal as="section" id="regulations" className={`${SECTION} bg-ground text-dark-body`}>
          <div className="grid gap-10 md:grid-cols-[300px_1fr] md:gap-12 lg:grid-cols-[380px_1fr] lg:gap-14">
            <div>
              <div className={EYEBROW_DARK}>Compliance</div>
              <SplitReveal as="h2" className={`${H2} text-white`}>
                Regulations that shape AI here
              </SplitReveal>
              <p className="m-0 mt-6 max-w-[40ch] text-[14px] leading-[1.7] text-dark-muted">
                We do readiness and documentation work alongside your legal counsel — not legal advice.
              </p>
            </div>
            <dl className="m-0">
              {industry.regulations.map((reg, i) => (
                <div
                  key={reg.name}
                  data-reveal
                  className={`border-t border-edge-rule py-5 ${
                    i === industry.regulations.length - 1 ? "border-b" : ""
                  }`}
                >
                  <dt className="text-[16px] font-extrabold leading-[1.4] text-white md:text-[17px]">
                    {reg.name}
                  </dt>
                  <dd className="m-0 mt-2 max-w-[70ch] text-[15px] leading-[1.7] text-dark-muted">
                    {reg.note}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>

        {/* Risks */}
        <Reveal as="section" id="risks" className={`${SECTION} bg-stone text-light-body`}>
          <div className={EYEBROW_LIGHT}>Risk</div>
          <SplitReveal as="h2" className={H2}>
            Risks we plan for
          </SplitReveal>
          <ul className="m-0 mt-10 grid list-none p-0 md:grid-cols-2 md:gap-x-14">
            {industry.risks.map((risk) => (
              <li key={risk.title} data-reveal className="min-w-0 border-t border-edge-stone py-7">
                <h3 className="m-0 text-[19px] font-extrabold leading-[1.3] tracking-[-0.015em] md:text-[21px]">
                  {risk.title}
                </h3>
                <p className="m-0 mt-2.5 text-[15px] leading-[1.75] text-light-muted">{risk.body}</p>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Systems */}
        <section id="systems" className={`${SECTION} bg-cream text-light-body`}>
          <div className="grid gap-8 md:grid-cols-[300px_1fr] md:gap-12 lg:grid-cols-[380px_1fr] lg:gap-14">
            <div>
              <div className={EYEBROW_LIGHT}>Stack</div>
              <SplitReveal as="h2" className={H2}>
                Systems we work with
              </SplitReveal>
            </div>
            <div>
              <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                {industry.systems.map((system) => (
                  <li
                    key={system}
                    className="rounded-pill border border-edge-stone px-3.5 py-1.5 text-[13px] font-bold"
                  >
                    {system}
                  </li>
                ))}
              </ul>
              <p className="m-0 mt-6 max-w-[60ch] text-[14px] leading-[1.7] text-light-muted">
                Named for compatibility only — no vendor partnership is implied. AI connects to what
                you already run rather than replacing it.
              </p>
            </div>
          </div>
        </section>

        {/* How we start */}
        <section id="start" className={`${SECTION} bg-ground text-dark-body`}>
          <div className={EYEBROW_DARK}>First steps</div>
          <SplitReveal as="h2" className={`${H2} text-white`}>
            How we start
          </SplitReveal>
          <ol className="m-0 mt-10 grid list-none gap-5 p-0 md:grid-cols-3">
            {industry.howWeStart.map((step, i) => (
              <li key={step.title} className="min-w-0">
                <Link
                  href={step.href}
                  className="group flex h-full flex-col rounded-card border border-edge-rule p-7 transition-colors duration-300 hover:border-terracotta-light md:p-8"
                >
                  <span
                    aria-hidden
                    className="text-[28px] font-extrabold tabular-nums leading-none tracking-[-0.03em] text-terracotta-light/70 md:text-[34px]"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="m-0 mt-5 text-[20px] font-extrabold leading-[1.3] tracking-[-0.015em] text-white transition-colors group-hover:text-terracotta-light">
                    <span className="sr-only">Step {i + 1}: </span>
                    {step.title}
                  </h3>
                  <p className="m-0 mt-3 flex-1 text-[15px] leading-[1.7] text-dark-muted">{step.body}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-[13px] font-bold text-terracotta-light">
                    Learn more
                    <span
                      aria-hidden
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>

          <MidCta
            dark
            href={CONTACT}
            text={`Want a scoped AI plan for ${inSentence(industry.name)}? Tell us the workflow you'd fix first and we reply within 24 hours.`}
          />
        </section>

        <FaqSection
          id="faq"
          heading={`AI consulting for ${inSentence(industry.name)} — questions`}
          faqs={industry.faqs}
          tone="stone"
        />

        {/* Related posts and case studies */}
        {(relatedPosts.length > 0 || relatedCases.length > 0) && (
          <Reveal as="section" id="reading" className={`${SECTION} bg-cream text-light-body`}>
            <div className={EYEBROW_LIGHT}>Further reading</div>
            <SplitReveal as="h2" className={H2}>
              Related articles and case studies
            </SplitReveal>
            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {relatedCases.map((study) => (
                <Link
                  key={study.slug}
                  href={`/case-studies/${study.slug}`}
                  data-reveal
                  className="group flex flex-col rounded-card bg-ink p-7 text-white md:p-8"
                >
                  <span className={EYEBROW_DARK}>Case study</span>
                  <h3 className="m-0 mt-3 text-[20px] font-extrabold leading-[1.3] tracking-[-0.015em] transition-colors group-hover:text-terracotta-light">
                    {study.title}
                  </h3>
                  <p className="m-0 mt-3 flex-1 text-[15px] leading-[1.7] text-dark-muted">
                    {study.summary}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-[13px] font-bold text-terracotta-light">
                    Read the case study
                    <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </span>
                </Link>
              ))}
              {relatedPosts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  data-reveal
                  className="group flex flex-col rounded-card border border-edge-card bg-white p-7 transition-shadow duration-300 hover:shadow-caseLight md:p-8"
                >
                  <span className={EYEBROW_LIGHT}>Article</span>
                  <h3 className="m-0 mt-3 text-[20px] font-extrabold leading-[1.3] tracking-[-0.015em] transition-colors group-hover:text-terracotta-dark">
                    {post.title}
                  </h3>
                  <p className="m-0 mt-3 flex-1 text-[15px] leading-[1.7] text-light-muted">
                    {post.excerpt}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-[13px] font-bold text-terracotta-dark">
                    Read the article
                    <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </Reveal>
        )}

        {/* Other industries */}
        <section id="industries" className={`${SECTION} border-t border-edge-nav bg-ground`}>
          <h2 className={EYEBROW_DARK}>AI consulting for other industries</h2>
          <ul className="m-0 mt-8 list-none gap-x-10 p-0 sm:columns-2 lg:columns-3">
            {others.map((other) => (
              <li key={other.slug} className="break-inside-avoid">
                <Link
                  href={`/ai-consulting/${other.slug}`}
                  className="group grid grid-cols-[1fr_auto] items-center gap-4 border-t border-edge-rule py-5 transition-colors hover:border-terracotta-light"
                >
                  <span className="text-[15px] font-bold text-dark-body transition-colors group-hover:text-terracotta-light">
                    {other.name}
                  </span>
                  <span
                    aria-hidden
                    className="text-dark-faint transition-transform duration-300 group-hover:translate-x-1 group-hover:text-terracotta-light"
                  >
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-2">
            <Link
              href="/ai-consulting"
              className="inline-flex min-h-11 items-center text-[14px] font-bold text-dark-body underline decoration-edge-rule decoration-1 underline-offset-[6px] transition-colors hover:text-terracotta-light"
            >
              See all industries
            </Link>
            <Link
              href={HUB}
              className="inline-flex min-h-11 items-center text-[14px] font-bold text-dark-body underline decoration-edge-rule decoration-1 underline-offset-[6px] transition-colors hover:text-terracotta-light"
            >
              AI consulting overview
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
