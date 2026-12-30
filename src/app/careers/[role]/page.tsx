import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { MagneticButton } from "@/components/MagneticButton";
import { Nav } from "@/components/Nav";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/service/Reveal";
import { applyHref, getRole, locationOf, ROLES } from "@/content/careers";
import { SITE } from "@/content/site";
import { breadcrumbSchema, buildMetadata, jobPostingSchema } from "@/lib/seo";

type Params = { params: Promise<{ role: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => ROLES.map((r) => ({ role: r.slug }));

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const role = getRole((await params).role);
  if (!role) return {};
  return buildMetadata({
    title: role.metaTitle,
    description: role.metaDescription,
    path: `/careers/${role.slug}`,
  });
}

const H2 = "m-0 text-[clamp(26px,3.6vw,38px)] leading-[1.1] tracking-[-0.03em]";

export default async function RolePage({ params }: Params) {
  const role = getRole((await params).role);
  if (!role) notFound();

  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Careers", path: "/careers" },
    { name: role.title, path: `/careers/${role.slug}` },
  ];
  const facts = [
    ["Type", role.kind],
    ["Location", locationOf(role)],
    ...(role.duration ? [["Duration", role.duration]] : []),
    [role.stipend ? "Stipend" : "Pay", role.pay],
  ];
  const others = ROLES.filter((r) => r.slug !== role.slug);

  return (
    <>
      <JsonLd schemas={[breadcrumbSchema(crumbs), jobPostingSchema(role)]} />
      <Nav solid />

      <main id="main">
        <PageHero
          crumbs={crumbs}
          eyebrow={role.kind}
          heading={role.h1}
          lede={role.lede}
          primary={{ label: "Apply by email", href: applyHref(role.subject) }}
          secondary={{ label: "All open roles", href: "/careers" }}
        />

        <div className="gutter border-t border-edge-rule bg-ground py-9 text-dark-body">
          <dl className="m-0 grid grid-cols-2 gap-x-6 gap-y-7 md:flex md:flex-wrap md:gap-x-20">
            {facts.map(([label, value]) => (
              <div key={label}>
                <dt className="text-[14px] text-dark-muted">{label}</dt>
                <dd className="m-0 mt-1 text-[clamp(17px,1.8vw,22px)] font-extrabold leading-[1.25] tracking-[-0.02em]">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <section className="gutter bg-cream py-16 text-light-body md:py-24">
          <div className="grid gap-14 md:grid-cols-2 md:gap-20">
            {[
              ["What you’ll do", role.work] as const,
              ["You’ll fit if", role.fit] as const,
            ].map(([heading, items]) => (
              <div key={heading}>
                <h2 className={H2}>{heading}</h2>
                <Reveal as="ul" className="m-0 mt-7 list-none p-0">
                  {items.map((item) => (
                    <li
                      key={item}
                      data-reveal
                      className="border-t border-edge-card py-4 text-[16.5px] leading-[1.6]"
                    >
                      {item}
                    </li>
                  ))}
                </Reveal>
              </div>
            ))}
          </div>
        </section>

        <section className="gutter bg-stone py-16 text-light-body md:py-24">
          <h2 className={H2}>What you get</h2>
          <Reveal as="ul" className="m-0 mt-10 grid list-none gap-10 p-0 md:grid-cols-3 md:gap-12">
            {role.gain.map((g) => (
              <li key={g.title} data-reveal className="border-t border-edge-stone pt-6">
                <h3 className="m-0 text-[21px] font-extrabold tracking-[-0.02em]">{g.title}</h3>
                <p className="m-0 mt-2.5 text-[16px] leading-[1.7] text-light-muted">{g.body}</p>
              </li>
            ))}
          </Reveal>
        </section>

        <section
          id="apply"
          className="gutter bg-terracotta py-16 text-white md:py-24"
        >
          <div className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-end md:gap-16">
            <div className="max-w-[640px]">
              <h2 className="m-0 text-[clamp(30px,5vw,52px)] leading-[1.02] tracking-[-0.035em]">
                Send us your CV
              </h2>
              <p className="m-0 mt-5 text-[17px] leading-[1.7]">
                Email{" "}
                <a
                  href={applyHref(role.subject)}
                  className="break-words font-bold underline underline-offset-4"
                >
                  {SITE.email}
                </a>{" "}
                with “{role.subject}” in the subject line. {role.send}
              </p>
            </div>
            <div className="shrink-0">
              <MagneticButton href={applyHref(role.subject)} variant="dark">
                Apply by email
              </MagneticButton>
            </div>
          </div>
        </section>

        <section className="gutter bg-ground py-16 text-dark-body md:py-20">
          <h2 className="m-0 text-[clamp(22px,2.6vw,30px)] tracking-[-0.025em]">
            Other open roles
          </h2>
          <ul className="m-0 mt-6 list-none p-0">
            {others.map((r) => (
              <li key={r.slug} className="border-t border-edge-rule last:border-b">
                <Link
                  href={`/careers/${r.slug}`}
                  className="flex min-h-16 flex-wrap items-center justify-between gap-x-6 gap-y-1 py-4 text-[17px] font-bold transition-colors hover:text-terracotta-light"
                >
                  {r.title}
                  <span className="text-[15px] font-medium text-dark-muted">{r.kind}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <Footer />
    </>
  );
}
