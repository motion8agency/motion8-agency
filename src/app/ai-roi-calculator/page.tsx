import { FaqSection } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { Nav } from "@/components/Nav";
import { PageHero } from "@/components/PageHero";
import { SplitReveal } from "@/components/motion/Reveal";
import { MidCta } from "@/components/service/MidCta";
import { RoiCalculator } from "@/components/tools/RoiCalculator";
import {
  AnswerBlock,
  EYEBROW_LIGHT,
  H2,
  RelatedLinks,
  SECTION,
  ToolSections,
  webApplicationSchema,
} from "@/components/tools/ToolShared";
import { roiCalculator as content } from "@/content/tools/roi-calculator";
import { absolute, breadcrumbSchema, buildMetadata, faqSchema } from "@/lib/seo";

const PATH = "/ai-roi-calculator";
const CONTACT = "/contact?service=ai-roi-audit";

export const metadata = buildMetadata({
  title: content.metaTitle,
  description: content.metaDescription,
  path: PATH,
});

export default function AiRoiCalculatorPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "AI & Automation", path: "/ai-automation" },
    { name: "AI ROI Calculator", path: PATH },
  ];

  return (
    <>
      <JsonLd
        schemas={[
          breadcrumbSchema(crumbs),
          faqSchema(content.faqs),
          webApplicationSchema({
            name: "AI ROI Calculator",
            description: content.metaDescription,
            url: absolute(PATH),
          }),
        ]}
      />

      <Nav solid />

      <main id="main">
        <PageHero
          crumbs={crumbs}
          eyebrow="Free AI tool — ROI calculator"
          heading={content.h1}
          lede={content.lede}
          primary={{ label: "Run the numbers", href: "#calculator" }}
          secondary={{ label: "Get an ROI audit", href: CONTACT }}
        />

        <AnswerBlock answer={content.answer} />

        <section
          id="calculator"
          aria-label="AI ROI calculator"
          className="gutter scroll-mt-28 bg-cream pb-16 pt-12 text-light-body md:pb-24 md:pt-16"
        >
          <RoiCalculator defaults={content.defaults} />
        </section>

        <section id="formula" className={`${SECTION} bg-stone text-light-body`}>
          <div className="grid gap-10 md:grid-cols-[300px_1fr] md:gap-12 lg:grid-cols-[380px_1fr] lg:gap-14">
            <div>
              <div className={EYEBROW_LIGHT}>The maths</div>
              <SplitReveal as="h2" className={H2}>
                How the calculation works
              </SplitReveal>
            </div>
            <ol className="m-0 max-w-[70ch] list-none p-0">
              {content.formula.map((line, i) => (
                <li
                  key={line}
                  className={`grid grid-cols-[48px_1fr] items-start gap-4 border-t border-edge-stone py-5 ${
                    i === content.formula.length - 1 ? "border-b" : ""
                  }`}
                >
                  <span className="pt-0.5 text-[12px] font-extrabold tracking-[.14em] text-terracotta-dark">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[16px] leading-[1.7]">{line}</span>
                </li>
              ))}
            </ol>
          </div>
          <MidCta
            href={CONTACT}
            text="Want real numbers instead of estimates? We'll audit the workflow and price the automation."
          />
        </section>

        <ToolSections sections={content.sections} />

        <FaqSection id="faq" heading="AI ROI — questions" faqs={content.faqs} tone="dark" />

        <RelatedLinks related={content.related} currentHref={PATH} />
      </main>

      <Footer />
    </>
  );
}
