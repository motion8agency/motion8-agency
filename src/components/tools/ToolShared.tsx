import Link from "next/link";
import type { ReactNode } from "react";
import { SplitReveal } from "@/components/motion/Reveal";
import { SITE } from "@/content/site";
import { FREE_AI_TOOLS } from "./toolLinks";

/* Same scale and tokens as the service template. */
export const EYEBROW = "text-[11.5px] font-extrabold uppercase tracking-[.16em]";
export const EYEBROW_LIGHT = `${EYEBROW} text-terracotta-dark`;
export const EYEBROW_DARK = `${EYEBROW} text-terracotta-light`;
export const H2 = "mt-3 text-[clamp(26px,4vw,38px)] tracking-[-0.025em]";
export const SECTION = "gutter scroll-mt-36 py-16 md:py-24";

/** The 40–60 word direct answer, set as a citable lead paragraph. */
export function AnswerBlock({ answer, children }: { answer: string; children?: ReactNode }) {
  return (
    <section
      aria-label="Quick answer"
      className="gutter bg-cream pb-2 pt-14 text-light-body md:pt-20"
    >
      <div className="grid gap-6 md:grid-cols-[300px_1fr] md:gap-12 lg:grid-cols-[380px_1fr] lg:gap-14">
        <div className={EYEBROW_LIGHT}>The short answer</div>
        <div className="max-w-[70ch]">
          <p className="m-0 text-[19px] font-bold leading-[1.55] tracking-[-0.01em] md:text-[22px]">
            {answer}
          </p>
          {children}
        </div>
      </div>
    </section>
  );
}

/** Explanatory sections under the tool. Plain server HTML, h2 per section. */
export function ToolSections({
  sections,
  tone = "cream",
}: {
  sections: { heading: string; body: string[] }[];
  tone?: "cream" | "stone";
}) {
  if (!sections.length) return null;
  return (
    <div className={`${tone === "stone" ? "bg-stone" : "bg-cream"} text-light-body`}>
      {sections.map((section, i) => (
        <section
          key={section.heading}
          className={`gutter py-12 md:py-16 ${i > 0 ? "border-t border-edge-card" : "pt-16 md:pt-24"} ${
            i === sections.length - 1 ? "pb-16 md:pb-24" : ""
          }`}
        >
          <div className="grid gap-6 md:grid-cols-[300px_1fr] md:gap-12 lg:grid-cols-[380px_1fr] lg:gap-14">
            <h2 className="m-0 text-[clamp(22px,3vw,30px)] leading-[1.2] tracking-[-0.02em]">
              {section.heading}
            </h2>
            <div className="max-w-[70ch] space-y-5">
              {section.body.map((para) => (
                <p key={para} className="m-0 text-[16px] leading-[1.75] text-light-muted">
                  {para}
                </p>
              ))}
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}

/** Internal links from the content plus the other two free tools. */
export function RelatedLinks({
  related,
  currentHref,
}: {
  related: { name: string; href: string }[];
  currentHref: string;
}) {
  const tools = FREE_AI_TOOLS.filter((t) => t.href !== currentHref);
  const seen = new Set<string>(tools.map((t) => t.href));
  const links = related.filter((r) => !seen.has(r.href));

  return (
    <section id="related" className={`${SECTION} border-t border-edge-nav bg-ground`}>
      <div className={EYEBROW_DARK}>Keep going</div>
      <SplitReveal as="h2" className={`${H2} text-white`}>
        Related services and free tools
      </SplitReveal>

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {tools.map((tool) => (
          <Link
            key={tool.href}
            href={tool.href}
            className="group flex flex-col rounded-card border border-edge-rule p-7 transition-colors duration-300 hover:border-terracotta-light md:p-8"
          >
            <span className={EYEBROW_DARK}>Free {tool.kind.toLowerCase()}</span>
            <span className="mt-3 text-[20px] font-extrabold leading-[1.3] tracking-[-0.015em] text-white transition-colors group-hover:text-terracotta-light">
              {tool.name}
            </span>
            <span className="mt-2 text-[14.5px] leading-[1.7] text-dark-muted">{tool.blurb}</span>
          </Link>
        ))}
      </div>

      {links.length > 0 && (
        <ul className="m-0 mt-10 list-none gap-x-10 p-0 sm:columns-2 lg:columns-3">
          {links.map((link) => (
            <li key={link.href} className="break-inside-avoid">
              <Link
                href={link.href}
                className="group grid grid-cols-[1fr_auto] items-center gap-4 border-t border-edge-rule py-5 transition-colors hover:border-terracotta-light"
              >
                <span className="text-[15px] font-bold text-dark-body transition-colors group-hover:text-terracotta-light">
                  {link.name}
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
      )}
    </section>
  );
}

/** WebApplication node for the interactive tools. */
export const webApplicationSchema = ({
  name,
  description,
  url,
}: {
  name: string;
  description: string;
  url: string;
}) => ({
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "@id": `${url}#app`,
  name,
  description,
  url,
  applicationCategory: "BusinessApplication",
  operatingSystem: "Any (web browser)",
  browserRequirements: "Requires JavaScript",
  isAccessibleForFree: true,
  offers: { "@type": "Offer", price: 0, priceCurrency: "USD" },
  provider: { "@id": `${SITE.url}/#organization` },
});
