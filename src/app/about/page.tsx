import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { SiteImage } from "@/components/SiteImage";
import { pageMetadata } from "@/lib/metadata";
import { BUSINESS } from "@/lib/site";

export const metadata = pageMetadata({
  title: "About Us",
  description:
    "Learn about this demonstration concept for Jim's Plumbing & Irrigation, a local plumbing and irrigation specialist at 6915 Partridge Ln, Orlando, FL 32807.",
  path: "/about/",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About this concept"
        title="A local East Orlando plumbing and irrigation specialist"
        description={`${BUSINESS.name} is presented here from the verified shop address at ${BUSINESS.fullAddress}. This page explains why homeowners look for one team that can handle both household plumbing and lawn irrigation.`}
        image="/images/workshop-tools.webp"
        imageAlt="Organized plumbing tools and fittings on a trade workbench"
      />

      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-14 lg:grid-cols-2">
        <div>
          <h2 className="font-heading text-3xl font-extrabold text-navy">Local East Orlando focus</h2>
          <p className="mt-4 text-base leading-7 text-muted">
            The verified location is {BUSINESS.fullAddress}, in the 32807 area that includes Azalea
            Park and nearby east-side neighborhoods. Keeping plumbing and irrigation under one local
            name is useful when a homeowner has a leaking supply line one week and a dry sprinkler
            zone the next.
          </p>
          <p className="mt-4 text-base leading-7 text-muted">
            Public directory listings note 82+ public reviews. This demonstration site does not
            republish individual quotes or reviewer names.
          </p>
        </div>
        <div className="overflow-hidden rounded-3xl shadow-md">
          <SiteImage
            src="/images/orlando-home.webp"
            alt="East Orlando style home with lawn and palm trees"
            width={1280}
            height={720}
            className="h-full min-h-64 w-full object-cover"
          />
        </div>
      </section>

      <section className="bg-ice">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h2 className="font-heading text-3xl font-extrabold text-navy">
            Why choose a combined plumbing + irrigation specialist
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              {
                title: "One call for water problems",
                body: "Indoor leaks, drain backups, and outdoor irrigation faults all involve water movement, pressure, and shutoff decisions.",
              },
              {
                title: "Yard and house stay connected",
                body: "A soggy lawn can be a broken sprinkler line, while a high water bill can start with a running toilet or a stuck irrigation valve.",
              },
              {
                title: "Clearer service planning",
                body: "Homeowners can describe both sides of the property in one request instead of splitting the work across unrelated trades.",
              },
            ].map((item) => (
              <article key={item.title} className="rounded-3xl bg-white p-5 shadow-sm">
                <h3 className="font-heading text-xl font-extrabold text-navy">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="font-heading text-3xl font-extrabold text-navy">Service standards</h2>
        <ul className="mt-6 grid gap-3 md:grid-cols-2">
          {[
            "Listen to the symptom first: no water, too much water, low pressure, or a backup.",
            "Protect the home by locating shutoffs before opening walls, slabs, or valve boxes.",
            "Explain the likely cause in plain language before recommending a repair path.",
            "Leave the work area orderly and point out any follow-up the homeowner should watch.",
          ].map((item) => (
            <li key={item} className="rounded-2xl border border-navy/10 bg-white px-4 py-4 text-sm leading-6 text-muted">
              {item}
            </li>
          ))}
        </ul>
        <div className="mt-8 rounded-3xl border border-cta/30 bg-[#fff6f1] p-5">
          <p className="font-heading text-lg font-extrabold text-navy">Demonstration concept note</p>
          <p className="mt-2 text-sm leading-6 text-muted">
            This About page is part of an independent website demonstration concept. It is not an
            official company history, and it does not invent license numbers, years in business, or
            staff names. Confirm any operational details directly with the business at{" "}
            <a href={`tel:${BUSINESS.phoneTel}`} className="font-bold text-navy underline">
              {BUSINESS.phoneDisplay}
            </a>
            .
          </p>
        </div>
      </section>

      <CtaBand title="Talk through a plumbing or irrigation issue" />
    </>
  );
}
