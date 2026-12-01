import { FaqSection } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { Nav } from "@/components/Nav";
import { PageHero } from "@/components/PageHero";
import { MidCta } from "@/components/service/MidCta";
import { PolicyActions } from "@/components/tools/PolicyActions";
import { policyToText } from "@/components/tools/policyText";
import {
  AnswerBlock,
  EYEBROW_LIGHT,
  RelatedLinks,
  ToolSections,
} from "@/components/tools/ToolShared";
import { aiPolicyTemplate as content } from "@/content/tools/ai-policy-template";
import { SITE } from "@/content/site";
import { SITE_CONTENT_UPDATED } from "@/lib/content-dates";
import { absolute, breadcrumbSchema, buildMetadata, faqSchema } from "@/lib/seo";

const PATH = "/ai-policy-template";
const CONTACT = "/contact?service=ai-governance-policy";

export const metadata = buildMetadata({
  title: content.metaTitle,
  description: content.metaDescription,
  path: PATH,
});

export default function AiPolicyTemplatePage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "AI & Automation", path: "/ai-automation" },
    { name: "AI Policy Template", path: PATH },
  ];
  const text = policyToText({
    title: content.title,
    disclaimer: content.disclaimer,
    clauses: content.clauses,
    source: absolute(PATH),
  });

  return (
    <>
      <JsonLd
        schemas={[
          breadcrumbSchema(crumbs),
          faqSchema(content.faqs),
          {
            "@context": "https://schema.org",
            "@type": "DigitalDocument",
            "@id": `${absolute(PATH)}#template`,
            name: "AI Acceptable Use Policy Template",
            headline: content.h1,
            description: content.metaDescription,
            url: absolute(PATH),
            inLanguage: "en",
            isAccessibleForFree: true,
            dateModified: SITE_CONTENT_UPDATED,
            encodingFormat: "text/html",
            license: "https://creativecommons.org/licenses/by/4.0/",
            author: { "@id": `${SITE.url}/#organization` },
            publisher: { "@id": `${SITE.url}/#organization` },
            hasPart: content.clauses.map((c) => ({ "@type": "CreativeWork", name: c.heading })),
          },
        ]}
      />

      <div className="print-hide">
        <Nav solid />
      </div>

      <main id="main">
        <div className="print-hide">
          <PageHero
            crumbs={crumbs}
            eyebrow="Free AI tool — Policy template"
            heading={content.h1}
            lede={content.lede}
            primary={{ label: "Read the template", href: "#template" }}
            secondary={{ label: "Get it tailored", href: CONTACT }}
          />
          <AnswerBlock answer={content.answer} />
        </div>

        <section
          id="template"
          aria-label="AI acceptable use policy template"
          className="print-plain gutter scroll-mt-28 bg-cream pb-16 pt-12 text-light-body md:pb-24 md:pt-16"
        >
          <div
            role="note"
            className="print-plain rounded-card border-[1.5px] border-terracotta bg-[rgba(195,72,17,.06)] p-5 md:p-7"
          >
            <p className="m-0 text-[12px] font-extrabold uppercase tracking-[.16em] text-terracotta-dark">
              Important — not legal advice
            </p>
            <p className="m-0 mt-2 max-w-[80ch] text-[15.5px] font-bold leading-[1.65]">
              {content.disclaimer}
            </p>
          </div>

          <div className="mt-8">
            <PolicyActions text={text} />
          </div>

          <article className="print-plain mt-6 rounded-card border border-edge-card bg-white px-6 py-9 shadow-caseLight sm:px-10 md:px-16 md:py-14">
            <div className="mx-auto max-w-[72ch]">
              <p className={`${EYEBROW_LIGHT} m-0 print-hide`}>Template</p>
              <p className="m-0 mt-3 text-[clamp(24px,3.4vw,34px)] font-extrabold leading-[1.15] tracking-[-0.025em]">
                {content.title}
              </p>
              <p className="m-0 mt-3 text-[13px] leading-[1.6] text-light-muted">
                Replace the [bracketed] placeholders with your own details.
              </p>
              {content.clauses.map((clause) => (
                <div key={clause.heading} className="policy-clause mt-9 border-t border-edge-card pt-7">
                  <h2 className="m-0 text-[20px] leading-[1.3] tracking-[-0.015em] md:text-[22px]">
                    {clause.heading}
                  </h2>
                  <div className="mt-4 space-y-4">
                    {clause.body.map((para) => (
                      <p key={para} className="m-0 text-[15.5px] leading-[1.75] text-light-body">
                        {para}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
              <p className="m-0 mt-10 border-t border-edge-card pt-6 text-[12.5px] leading-[1.6] text-light-muted">
                Template by {SITE.name} — {absolute(PATH)}
              </p>
            </div>
          </article>
        </section>

        <div className="print-hide">
          <ToolSections sections={content.sections} tone="stone" />
          <section className="gutter bg-stone pb-16 text-light-body md:pb-24">
            <MidCta
              className=""
              href={CONTACT}
              text="Need a policy that fits your tools, data and regulators? We'll write and roll it out with your team."
            />
          </section>
          <FaqSection id="faq" heading="AI policy template — questions" faqs={content.faqs} tone="dark" />
          <RelatedLinks related={content.related} currentHref={PATH} />
        </div>
      </main>

      <div className="print-hide">
        <Footer />
      </div>
    </>
  );
}
