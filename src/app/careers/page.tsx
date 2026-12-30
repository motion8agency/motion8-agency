import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { Nav } from "@/components/Nav";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/service/Reveal";
import { applyHref, locationOf, ROLES } from "@/content/careers";
import { SITE } from "@/content/site";
import { absolute, breadcrumbSchema, buildMetadata } from "@/lib/seo";

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Careers", path: "/careers" },
];

export const metadata = buildMetadata({
  title: "Careers and Internships in Ahmedabad | Motion 8 Agency",
  description:
    "Open roles at Motion 8 Agency in Ahmedabad: marketing intern, sales intern, in-house content creator and SDR. Hybrid, with remote internships. How to apply.",
  path: "/careers",
});

const STEPS = [
  {
    title: "Send your CV",
    body: `Email ${SITE.email} with the role in the subject line. Each role page tells you what else to include.`,
  },
  {
    title: "We read it",
    body: "Someone on the team reads your CV and looks at the work you’ve sent with it.",
  },
  {
    title: "We talk",
    body: "If it looks like a fit, we’ll set up a call about the work, where you’ll work from and the pay.",
  },
];

export default function CareersPage() {
  return (
    <>
      <JsonLd
        schemas={[
          breadcrumbSchema(crumbs),
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Open roles at Motion 8 Agency",
            itemListElement: ROLES.map((r, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: r.title,
              url: absolute(`/careers/${r.slug}`),
            })),
          },
        ]}
      />
      <Nav solid />

      <main id="main">
        <PageHero
          crumbs={crumbs}
          eyebrow="Careers"
          heading="Join us. Do the real work."
          lede="Motion 8 builds software, AI and marketing for companies in seven countries. We’re hiring two interns and two full-time team members in Ahmedabad. Every role is hybrid, and interns can also work remotely."
          primary={{ label: "See open roles", href: "#roles" }}
          secondary={{ label: "See our work", href: "/our-work" }}
        />

        <section
          id="roles"
          aria-labelledby="roles-heading"
          className="gutter scroll-mt-20 bg-cream py-16 text-light-body md:py-24"
        >
          <h2
            id="roles-heading"
            className="m-0 text-[clamp(28px,4.4vw,46px)] leading-[1.05] tracking-[-0.03em]"
          >
            Open roles
          </h2>
          <Reveal as="ul" className="m-0 mt-10 grid list-none gap-5 p-0 md:grid-cols-2">
            {ROLES.map((role) => (
              <li key={role.slug} data-reveal className="flex">
                <Link
                  href={`/careers/${role.slug}`}
                  className="group flex w-full flex-col rounded-card border border-edge-card bg-white p-7 transition-shadow duration-300 hover:shadow-caseLight md:p-9"
                >
                  <span className="text-[14px] font-bold text-terracotta-dark">{role.kind}</span>
                  <h3 className="m-0 mt-3 text-[clamp(22px,2.4vw,30px)] font-extrabold leading-[1.15] tracking-[-0.025em] transition-colors group-hover:text-terracotta-dark">
                    {role.title}
                  </h3>
                  <p className="m-0 mt-3 max-w-[44ch] flex-1 text-[16px] leading-[1.65] text-light-muted">
                    {role.summary}
                  </p>
                  <dl className="m-0 mt-7 flex flex-wrap gap-x-10 gap-y-4 border-t border-edge-card pt-6 text-[15px]">
                    <Fact label="Location" value={locationOf(role)} />
                    {role.duration && <Fact label="Duration" value={role.duration} />}
                    <Fact label={role.stipend ? "Stipend" : "Pay"} value={role.pay} />
                  </dl>
                  <span className="mt-7 inline-flex items-center gap-2 text-[15px] font-bold text-terracotta-dark">
                    See the role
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
          </Reveal>
        </section>

        <section
          aria-labelledby="apply-heading"
          className="gutter bg-ground py-16 text-dark-body md:py-24"
        >
          <h2
            id="apply-heading"
            className="m-0 text-[clamp(28px,4.4vw,46px)] leading-[1.05] tracking-[-0.03em]"
          >
            How to apply
          </h2>
          <Reveal as="ol" className="m-0 mt-10 grid list-none gap-10 p-0 md:grid-cols-3 md:gap-12">
            {STEPS.map((step, i) => (
              <li key={step.title} data-reveal className="border-t border-edge-rule pt-6">
                <span
                  aria-hidden
                  className="text-[34px] font-extrabold leading-none tracking-[-0.04em] text-terracotta-light"
                >
                  {i + 1}
                </span>
                <h3 className="m-0 mt-5 text-[21px] font-extrabold tracking-[-0.02em]">
                  {step.title}
                </h3>
                <p className="m-0 mt-2.5 break-words text-[16px] leading-[1.7] text-dark-muted">
                  {step.body}
                </p>
              </li>
            ))}
          </Reveal>
        </section>

        <CtaBand
          heading="Don’t see your role?"
          body="Tell us what you’re good at and what you’d want to work on. If something opens up that fits, we’ll know who to write to."
          ctaLabel="Email us"
          ctaHref={applyHref("Open application")}
        />
      </main>

      <Footer />
    </>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-[13px] text-light-muted">{label}</dt>
      <dd className="m-0 mt-0.5 font-bold">{value}</dd>
    </div>
  );
}
