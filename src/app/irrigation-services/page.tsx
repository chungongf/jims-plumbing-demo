import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { SiteImage } from "@/components/SiteImage";
import { pageMetadata } from "@/lib/metadata";
import { BUSINESS } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Irrigation Services",
  description:
    "Sprinkler diagnostics, zone valve repair, head replacement, and irrigation leak repair concepts for Orlando lawns. Call Jim's Plumbing & Irrigation at (407) 679-4173.",
  path: "/irrigation-services/",
});

const DETAILS = [
  {
    title: "Sprinkler & Irrigation Diagnostics",
    body: "Dry patches, soggy corners, and zones that never start usually point to coverage, pressure, wiring, or a valve problem. Diagnostics walk the system zone by zone.",
    image: "/images/irrigation-lawn.webp",
    alt: "Pop-up sprinklers watering a Florida lawn",
  },
  {
    title: "Zone Valve & Solenoid Repair",
    body: "A zone that will not turn on, or will not shut off, often traces to the valve box. Solenoids, diaphragms, and wiring connections are common repair points.",
    image: "/images/sprinkler-zone.webp",
    alt: "Irrigation valve box with zone valves and PVC piping",
  },
  {
    title: "Sprinkler Head & Rotor Replacement",
    body: "Broken heads, clogged nozzles, and tilted rotors waste water and leave brown spots. Matching the replacement head to the zone keeps coverage even.",
    image: "/images/sprinkler-head.webp",
    alt: "Sprinkler rotor spraying water across a lawn",
  },
  {
    title: "Controller / Timer Programming & Water Conservation",
    body: "A controller that still runs after rain, or that waters at midday, can undo an otherwise healthy system. Programming should match Orlando seasons and local watering habits.",
    image: "/images/orlando-home.webp",
    alt: "Orlando home lawn that benefits from efficient irrigation scheduling",
  },
  {
    title: "Underground Irrigation Leak Repair",
    body: "A sudden wet area, dropping pressure, or a spinning meter with the house idle can indicate a buried irrigation leak. Repair starts by isolating the zone and locating the damaged pipe or fitting.",
    image: "/images/sprinkler-zone.webp",
    alt: "Irrigation piping and valves that may hide an underground leak",
  },
];

const TIPS = [
  "Walk each zone after a cycle and look for misting, geysers, or heads blocked by grass.",
  "Keep spray off driveways, sidewalks, and the house wall.",
  "If a zone stays wet long after watering, shut it off and check for a stuck valve or broken lateral.",
  "Seasonal schedule changes help Orlando lawns without overwatering during cooler months.",
];

export default function IrrigationServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Irrigation services"
        title="Sprinkler and irrigation repair for Orlando lawns"
        description="Diagnostics, valves, heads, controllers, and underground leak repair — a dedicated irrigation menu for this demonstration concept."
        image="/images/irrigation-lawn.webp"
        imageAlt="Florida lawn with active sprinklers"
      />

      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-14">
        {DETAILS.map((item) => (
          <article
            key={item.title}
            className="grid overflow-hidden rounded-3xl border border-navy/10 bg-white shadow-sm md:grid-cols-2"
          >
            <SiteImage
              src={item.image}
              alt={item.alt}
              width={1280}
              height={720}
              className="h-56 w-full object-cover md:h-full"
            />
            <div className="p-6 md:p-8">
              <h2 className="font-heading text-2xl font-extrabold text-navy">{item.title}</h2>
              <p className="mt-3 text-base leading-7 text-muted">{item.body}</p>
            </div>
          </article>
        ))}
      </section>

      <section className="bg-ice">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 lg:grid-cols-2">
          <div>
            <h2 className="font-heading text-3xl font-extrabold text-navy">
              Orlando lawn and water-efficiency tips
            </h2>
            <ul className="mt-6 grid gap-3">
              {TIPS.map((tip) => (
                <li key={tip} className="rounded-2xl bg-white px-4 py-4 text-sm leading-6 text-muted shadow-sm">
                  {tip}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <h2 className="font-heading text-2xl font-extrabold text-navy">
              Schedule Irrigation Checkup
            </h2>
            <p className="mt-3 text-sm leading-6 text-muted">
              Use the demonstration form to outline dry zones, broken heads, or a controller issue.
              Sample visit timing is a placeholder only. For a real checkup, call{" "}
              <a href={`tel:${BUSINESS.phoneTel}`} className="font-bold text-navy underline">
                {BUSINESS.phoneDisplay}
              </a>
              .
            </p>
            <Link
              href="/request-a-quote/"
              className="tap-target mt-5 inline-flex items-center justify-center rounded-xl bg-cta px-5 py-3 font-bold text-white hover:bg-cta-hover"
            >
              Schedule Irrigation Checkup
            </Link>
          </div>
        </div>
      </section>

      <CtaBand title="Need sprinkler repair in Orlando?" />
    </>
  );
}
