import { CtaBand } from "@/components/CtaBand";
import { FaqAccordion } from "@/components/FaqAccordion";
import { PageHero } from "@/components/PageHero";
import { SiteImage } from "@/components/SiteImage";
import { pageMetadata } from "@/lib/metadata";
import { BUSINESS } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Plumbing Services",
  description:
    "Drain and sewer cleaning, leak detection, water heater repair, and fixture repair concepts for Jim's Plumbing & Irrigation in Orlando, FL 32807. Call (407) 679-4173.",
  path: "/plumbing-services/",
});

const DETAILS = [
  {
    title: "Drain & Sewer Cleaning",
    body: "Slow drains, gurgling fixtures, and recurring clogs often start in a branch line or the main. A cleaning visit focuses on restoring flow and checking whether the backup is isolated or whole-house.",
    image: "/images/drain-cleaning.webp",
    alt: "Plumber clearing a residential floor drain with a drain machine",
  },
  {
    title: "Clog Removal & Leak Detection",
    body: "A clog and a leak can look similar from the homeowner side: water where it should not be. Detection starts with the fixture, then the supply or drain path, so the repair matches the actual failure.",
    image: "/images/leak-repair.webp",
    alt: "Technician inspecting a leaking pipe under a bathroom vanity",
  },
  {
    title: "Water Heater Repair & Replacement",
    body: "No hot water, rusty water, or a leaking tank are common reasons to inspect a residential water heater. Repair versus replacement depends on the unit condition and should be confirmed on site.",
    image: "/images/water-heater.webp",
    alt: "Residential tank water heater with copper supply lines",
  },
  {
    title: "Pipe, Faucet, Toilet & Fixture Repair",
    body: "Running toilets, dripping faucets, loose supply lines, and worn shutoff valves waste water and damage cabinets. Fixture work is often the fastest way to stop a visible leak.",
    image: "/images/plumbing-fixtures.webp",
    alt: "Bathroom faucet and sink ready for fixture repair",
  },
  {
    title: "Emergency Leak Response",
    body: "If water is actively spreading, shut off the nearest valve if it is safe to do so and call. This demonstration site labels emergency timing as a sample placeholder, not a guaranteed arrival window.",
    image: "/images/emergency-call.webp",
    alt: "Service van parked in a suburban driveway at dusk",
  },
];

const FAQS = [
  {
    question: "Should I call for a slow drain or wait?",
    answer:
      "If more than one fixture is slow, or water is backing up, call sooner. A single slow sink can sometimes wait for a scheduled visit, but a main-line symptom should not be ignored.",
  },
  {
    question: "Do you handle both a leak and a clog on the same visit?",
    answer:
      "This concept presents plumbing as one service line. Whether both issues can be handled together depends on the actual diagnosis and should be confirmed with the business.",
  },
  {
    question: "Are prices listed on this site?",
    answer:
      "No. Any timeframes mentioned here are sample placeholders to be confirmed. Call (407) 679-4173 for real availability and pricing.",
  },
  {
    question: "What should I do during an active leak?",
    answer:
      "If it is safe, shut off the fixture valve or the home's main water supply, move valuables away from the water, and call (407) 679-4173.",
  },
];

export default function PlumbingServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Plumbing services"
        title="Residential plumbing repair for Orlando homes"
        description="Drain cleaning, leak repair, water heaters, fixtures, and emergency leak response — presented as a demonstration service menu for Jim's Plumbing & Irrigation."
        image="/images/sewer-service.webp"
        imageAlt="Residential sewer cleanout and inspection reel beside a Florida lawn"
      />

      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-14">
        {DETAILS.map((item, index) => (
          <article
            key={item.title}
            className={`grid gap-6 overflow-hidden rounded-3xl border border-navy/10 bg-white shadow-sm md:grid-cols-2 ${
              index % 2 === 1 ? "md:[&>div:first-child]:order-2" : ""
            }`}
          >
            <div className="p-6 md:p-8">
              <h2 className="font-heading text-2xl font-extrabold text-navy">{item.title}</h2>
              <p className="mt-3 text-base leading-7 text-muted">{item.body}</p>
            </div>
            <SiteImage
              src={item.image}
              alt={item.alt}
              width={1152}
              height={864}
              className="h-56 w-full object-cover md:h-full"
            />
          </article>
        ))}
      </section>

      <section className="bg-ice">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h2 className="font-heading text-3xl font-extrabold text-navy">Plumbing FAQ</h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
            Answers below are general homeowner guidance for this demonstration concept. They are not
            a substitute for an on-site diagnosis.
          </p>
          <div className="mt-6">
            <FaqAccordion items={FAQS} />
          </div>
          <p className="mt-6 text-sm text-muted">
            Need a real answer for your home? Call{" "}
            <a href={`tel:${BUSINESS.phoneTel}`} className="font-bold text-navy underline">
              {BUSINESS.phoneDisplay}
            </a>
            .
          </p>
        </div>
      </section>

      <CtaBand
        title="Request a plumbing estimate"
        body="Use the demonstration quote form, or call the verified business number for a real conversation."
      />
    </>
  );
}
