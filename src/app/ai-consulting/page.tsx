import Link from "next/link";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { Nav } from "@/components/Nav";
import { PageHero } from "@/components/PageHero";
import { PillarMotif } from "@/components/motion/PillarMotif";
import { SplitReveal } from "@/components/motion/Reveal";
import { MidCta } from "@/components/service/MidCta";
import { Reveal } from "@/components/service/Reveal";
import { EYEBROW_LIGHT, H2, SECTION } from "@/components/tools/ToolShared";
import { INDUSTRIES } from "@/content/industries";
import { absolute, breadcrumbSchema, buildMetadata } from "@/lib/seo";

const PATH = "/ai-consulting";
const HUB = "/ai-automation/ai-consulting";
const CONTACT = "/contact?service=ai-consulting";

/** Industry name mid-sentence: "Law firms" → "law firms", but "SaaS" stays "SaaS". */
const inSentence = (name: string) =>
  /[A-Z]/.test(name.slice(1)) ? name : name.charAt(0).toLowerCase() + name.slice(1);

export const metadata = buildMetadata({
  title: "AI Consulting by Industry | Motion 8 Agency",
  description:
    "AI consulting for 16 industries — fintech, law firms, healthcare clinics, ecommerce, logistics and more. Use cases, regulations, risks and how an engagement starts.",
  path: PATH,
});

/** Truncate on a word boundary to roughly `max` characters. */
function truncate(text: string, max = 170) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const space = cut.lastIndexOf(" ");
  return `${(space > max * 0.6 ? cut.slice(0, space) : cut).replace(/[\s,;:.—-]+$/, "")}…`;
}

export default function AiConsultingIndexPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "AI & Automation", path: "/ai-automation" },
    { name: "AI Consulting by Industry", path: PATH },
  ];

  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${absolute(PATH)}#industries`,
    name: "AI consulting by industry",
    numberOfItems: INDUSTRIES.length,
    itemListElement: INDUSTRIES.map((industry, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: industry.h1,
      url: absolute(`/ai-consulting/${industry.slug}`),
    })),
  };

  return (
    <>
      <JsonLd schemas={[breadcrumbSchema(crumbs), itemList]} />

      <Nav solid />

      <main id="main">
        <PageHero
          crumbs={crumbs}
          eyebrow="AI consulting — by industry"
          heading="AI Consulting by Industry"
          lede="Every industry runs on different systems, data and rules. Pick yours to see the AI use cases worth starting with, the regulations that shape them, and how an engagement begins."
          primary={{ label: "Start a Project", href: CONTACT }}
          secondary={{ label: "AI consulting overview", href: HUB }}
          motif={<PillarMotif pillar="ai-automation" />}
        />

        <Reveal as="section" id="industries" className={`${SECTION} bg-cream text-light-body`}>
          <div className="grid gap-6 md:grid-cols-[300px_1fr] md:gap-12 lg:grid-cols-[380px_1fr] lg:gap-14">
            <div>
              <div className={EYEBROW_LIGHT}>{INDUSTRIES.length} industries</div>
              <SplitReveal as="h2" className={H2}>
                Choose your industry
              </SplitReveal>
            </div>
            <p className="m-0 max-w-[70ch] text-[16px] leading-[1.75] text-light-muted md:pt-9">
              Each page is specific to its sector: real workflows, the systems you already run, the
              rules that apply and the risks we plan for. Regulatory work is readiness and
              documentation alongside your legal counsel — not legal advice.
            </p>
          </div>

          <ul className="m-0 mt-10 grid list-none gap-5 p-0 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {INDUSTRIES.map((industry) => (
              <li key={industry.slug} data-reveal className="min-w-0">
                <Link
                  href={`/ai-consulting/${industry.slug}`}
                  className="group flex h-full flex-col rounded-card border border-edge-card bg-white p-7 transition-shadow duration-300 hover:shadow-caseLight"
                >
                  <h3 className="m-0 text-[20px] font-extrabold leading-[1.3] tracking-[-0.015em] transition-colors group-hover:text-terracotta-dark">
                    {industry.name}
                  </h3>
                  <p className="m-0 mt-3 flex-1 text-[14.5px] leading-[1.7] text-light-muted">
                    {truncate(industry.answer)}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-[13px] font-bold text-terracotta-dark">
                    <span>
                      AI for {inSentence(industry.name)}
                    </span>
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
          </ul>

          <MidCta
            href={CONTACT}
            text="Don't see your industry, or run across several? Tell us the workflow and we'll scope it."
          />
          <p className="m-0 mt-8 text-[14px]">
            <Link
              href={HUB}
              className="inline-flex min-h-11 items-center font-bold text-light-body underline decoration-edge-stone decoration-1 underline-offset-[6px] transition-colors hover:text-terracotta-dark"
            >
              ← Back to AI consulting
            </Link>
          </p>
        </Reveal>
      </main>

      <Footer />
    </>
  );
}
