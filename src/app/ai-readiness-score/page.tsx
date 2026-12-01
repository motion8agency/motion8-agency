import { FaqSection } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { Nav } from "@/components/Nav";
import { PageHero } from "@/components/PageHero";
import { SplitReveal } from "@/components/motion/Reveal";
import { ReadinessQuiz } from "@/components/tools/ReadinessQuiz";
import {
  AnswerBlock,
  EYEBROW_LIGHT,
  H2,
  RelatedLinks,
  ToolSections,
  webApplicationSchema,
} from "@/components/tools/ToolShared";
import { PILLARS } from "@/content/pillars";
import { readinessQuiz as content } from "@/content/tools/readiness-quiz";
import { absolute, breadcrumbSchema, buildMetadata, faqSchema } from "@/lib/seo";

const PATH = "/ai-readiness-score";

export const metadata = buildMetadata({
  title: content.metaTitle,
  description: content.metaDescription,
  path: PATH,
});

export default function AiReadinessScorePage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "AI & Automation", path: "/ai-automation" },
    { name: "AI Readiness Score", path: PATH },
  ];

  const aiServices = PILLARS.find((p) => p.slug === "ai-automation")?.services ?? [];
  const serviceNames = Object.fromEntries(aiServices.map((s) => [s.slug, s.name]));

  return (
    <>
      <JsonLd
        schemas={[
          breadcrumbSchema(crumbs),
          faqSchema(content.faqs),
          webApplicationSchema({
            name: "AI Readiness Score",
            description: content.metaDescription,
            url: absolute(PATH),
          }),
        ]}
      />

      <Nav solid />

      <main id="main">
        <PageHero
          crumbs={crumbs}
          eyebrow="Free AI tool — Readiness quiz"
          heading={content.h1}
          lede={content.lede}
          primary={{ label: "Start the quiz", href: "#quiz" }}
          secondary={{ label: "Book the audit", href: "/contact?service=ai-readiness-audit" }}
        />

        <AnswerBlock answer={content.answer} />

        <section id="quiz" className="gutter scroll-mt-28 bg-cream pb-16 pt-12 text-light-body md:pb-24 md:pt-16">
          <div className={EYEBROW_LIGHT}>
            {content.questions.length} questions · about 3 minutes · no email needed
          </div>
          <SplitReveal as="h2" className={`${H2} mb-8 md:mb-10`}>
            Score your AI readiness
          </SplitReveal>
          <ReadinessQuiz questions={content.questions} bands={content.bands} serviceNames={serviceNames} />
        </section>

        <ToolSections sections={content.sections} tone="stone" />

        <FaqSection id="faq" heading="AI readiness assessment — questions" faqs={content.faqs} tone="dark" />

        <RelatedLinks related={content.related} currentHref={PATH} />
      </main>

      <Footer />
    </>
  );
}
