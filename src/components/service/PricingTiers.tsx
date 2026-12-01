import { MagneticButton } from "@/components/MagneticButton";
import { SplitReveal } from "@/components/motion/Reveal";
import type { PricingTier, ServiceDetail } from "@/content/service-details/types";
import { Reveal } from "./Reveal";

const EYEBROW = "text-[11.5px] font-extrabold uppercase tracking-[.16em]";

const UNIT_LABEL: Record<NonNullable<PricingTier["unit"]>, string> = {
  "one-off": "One-off fee",
  month: "Monthly retainer",
  hour: "Hourly",
};

/** Column classes by tier count, so no row ever leaves a single card stranded. */
function gridCols(count: number) {
  if (count <= 1) return "max-w-[760px]";
  if (count === 2) return "md:grid-cols-2";
  if (count === 4) return "md:grid-cols-2 xl:grid-cols-4";
  return "md:grid-cols-2 lg:grid-cols-3";
}

/** Last card spans when it would otherwise sit alone in its row. */
function spanClass(count: number, i: number) {
  if (i !== count - 1 || count < 3) return "";
  if (count === 4) return "";
  const md = count % 2 === 1 ? "md:col-span-2" : "";
  /* At lg (3 cols): a lone last card spans the row, otherwise reset the md span. */
  const lg = count % 3 === 1 ? "lg:col-span-3" : md ? "lg:col-span-1" : "";
  return `${md} ${lg}`.trim();
}

/**
 * Published pricing for a service. Server-rendered so every price is in the
 * HTML; cards fade up through the shared Reveal batch. The featured tier takes
 * the dark ink card, the rest sit light on the cream ground.
 */
export function PricingTiers({
  id = "pricing",
  pricing,
  contactHref,
}: {
  id?: string;
  pricing: NonNullable<ServiceDetail["pricing"]>;
  contactHref: string;
}) {
  const { tiers } = pricing;
  return (
    <Reveal
      as="section"
      id={id}
      className="gutter scroll-mt-36 overflow-x-clip bg-stone py-16 text-light-body md:py-24"
    >
      <div className={`${EYEBROW} text-terracotta-dark`}>Pricing</div>
      <SplitReveal as="h2" className="mt-3 text-[clamp(26px,4vw,38px)] tracking-[-0.025em]">
        {pricing.heading}
      </SplitReveal>
      {pricing.intro && (
        <p className="m-0 mt-5 max-w-[64ch] text-[16px] leading-[1.75] text-light-muted md:text-[17px]">
          {pricing.intro}
        </p>
      )}

      <ul className={`m-0 mt-10 grid list-none gap-5 p-0 md:gap-6 ${gridCols(tiers.length)}`}>
        {tiers.map((tier, i) => {
          const dark = Boolean(tier.featured);
          const meta = [UNIT_LABEL[tier.unit ?? "one-off"], tier.duration].filter(Boolean);
          return (
            <li
              key={tier.name}
              data-reveal
              className={`relative flex min-w-0 flex-col rounded-card p-7 md:p-9 ${spanClass(tiers.length, i)} ${
                dark
                  ? "bg-ink text-dark-body shadow-case"
                  : "border border-edge-stone bg-cream/60 text-light-body"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                <h3
                  className={`m-0 text-[20px] font-extrabold leading-[1.25] tracking-[-0.015em] md:text-[22px] ${
                    dark ? "text-white" : ""
                  }`}
                >
                  {tier.name}
                </h3>
                {dark && tiers.length > 1 && (
                  <span className="rounded-pill border border-terracotta-light/50 px-3 py-1 text-[11px] font-extrabold uppercase tracking-[.14em] text-terracotta-light">
                    Start here
                  </span>
                )}
              </div>

              <p
                className={`m-0 mt-6 break-words text-[clamp(30px,3.4vw,40px)] font-extrabold leading-[1.1] tracking-[-0.03em] tabular-nums ${
                  dark ? "text-white" : ""
                }`}
              >
                {tier.price}
              </p>
              {meta.length > 0 && (
                <p
                  className={`m-0 mt-3 ${EYEBROW} ${dark ? "text-terracotta-light" : "text-terracotta-dark"}`}
                >
                  {meta.join(" · ")}
                </p>
              )}
              {tier.bestFor && (
                <p
                  className={`m-0 mt-5 text-[15px] leading-[1.65] ${
                    dark ? "text-dark-muted" : "text-light-muted"
                  }`}
                >
                  <span className={`font-bold ${dark ? "text-white" : "text-light-body"}`}>
                    Best for:{" "}
                  </span>
                  {tier.bestFor}
                </p>
              )}

              <ul className="m-0 mt-6 flex-1 list-none p-0">
                {tier.includes.map((item) => (
                  <li
                    key={item}
                    className={`grid grid-cols-[22px_1fr] items-start gap-2.5 border-t py-3.5 text-[15px] leading-[1.6] ${
                      dark ? "border-edge-rule" : "border-edge-stone"
                    }`}
                  >
                    <span
                      aria-hidden
                      className={`text-[16px] font-extrabold leading-[1.5] ${
                        dark ? "text-terracotta-light" : "text-terracotta-dark"
                      }`}
                    >
                      +
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7">
                <MagneticButton
                  href={contactHref}
                  variant={dark ? "primary" : "dark"}
                  className="w-full !px-6 !py-4 !text-[14.5px]"
                >
                  Start with this<span className="sr-only">: {tier.name}</span>
                </MagneticButton>
              </div>
            </li>
          );
        })}
      </ul>

      {pricing.note && (
        <p className="m-0 mt-8 max-w-[70ch] text-[13.5px] leading-[1.7] text-light-muted">
          {pricing.note}
        </p>
      )}
    </Reveal>
  );
}
