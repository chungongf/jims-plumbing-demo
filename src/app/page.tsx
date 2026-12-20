import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { HeroQuoteForm } from "@/components/HeroQuoteForm";
import {
  CheckIcon,
  DrainIcon,
  EmergencyIcon,
  IrrigationIcon,
  LeakIcon,
  SewerIcon,
  WaterHeaterIcon,
} from "@/components/ServiceIcons";
import { SiteImage } from "@/components/SiteImage";
import { pageMetadata } from "@/lib/metadata";
import { BUSINESS } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Jim's Plumbing & Irrigation | Plumber & Sprinkler Repair in Orlando, FL",
  description:
    "Need a local plumber or irrigation repair in Orlando, FL 32807? Contact Jim's Plumbing & Irrigation for drain cleaning, leak repair, and sprinkler service. Call (407) 679-4173.",
  path: "/",
  absoluteTitle: true,
});

const SERVICES = [
  {
    title: "Drain Cleaning",
    body: "Clear slow sinks, tubs, and main lines with a focused residential drain visit.",
    href: "/plumbing-services/",
    icon: DrainIcon,
  },
  {
    title: "Leak Repair",
    body: "Find dripping supply lines, fixture leaks, and hidden moisture before damage spreads.",
    href: "/plumbing-services/",
    icon: LeakIcon,
  },
  {
    title: "Irrigation Repair",
    body: "Diagnose dry zones, broken heads, and valve issues across Orlando lawns.",
    href: "/irrigation-services/",
    icon: IrrigationIcon,
  },
  {
    title: "Water Heaters",
    body: "Repair or replace tank water heaters and restore reliable hot water.",
    href: "/plumbing-services/",
    icon: WaterHeaterIcon,
  },
  {
    title: "Sewer Service",
    body: "Address backups, cleanouts, and sewer line concerns with a clear next step.",
    href: "/plumbing-services/",
    icon: SewerIcon,
  },
  {
    title: "Emergency Calls",
    body: "When water is actively leaking, call first so the issue can be triaged quickly.",
    href: "/contact/",
    icon: EmergencyIcon,
  },
];

const AREAS = ["32807", "Azalea Park", "Conway", "Winter Park", "Baldwin Park", "Union Park"];

export default function HomePage() {
  return (
    <>
      <section className="bg-ice">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start lg:py-12">
          <div className="lg:col-start-1">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal">
              East Orlando • 32807
            </p>
            <h1 className="mt-3 font-heading text-3xl font-extrabold leading-tight text-navy sm:text-5xl">
              Trusted Orlando Plumbing & Irrigation Repair — Done Right the First Time
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-muted sm:text-lg">
              Residential drain cleaning, leak repair, sewer service, and irrigation system repair
              serving Orlando, FL 32807 and surrounding neighborhoods.
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {["Orlando Local", "Plumbing & Irrigation Specialists", "82+ Public Reviews"].map(
                (item) => (
                  <li
                    key={item}
                    className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-2 text-sm font-semibold text-navy shadow-sm"
                  >
                    <CheckIcon className="h-4 w-4 text-teal" />
                    {item}
                  </li>
                ),
              )}
            </ul>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href={`tel:${BUSINESS.phoneTel}`}
                className="tap-target inline-flex items-center justify-center rounded-xl bg-cta px-5 py-3 font-bold text-white hover:bg-cta-hover"
              >
                Call {BUSINESS.phoneDisplay}
              </a>
              <Link
                href="/request-a-quote/"
                className="tap-target inline-flex items-center justify-center rounded-xl border border-navy/20 bg-white px-5 py-3 font-bold text-navy"
              >
                Request a Quote
              </Link>
            </div>
          </div>

          <div className="rounded-3xl border border-navy/10 bg-white p-5 shadow-lg sm:p-6 lg:col-start-2 lg:row-span-2">
            <HeroQuoteForm />
          </div>

          <div className="overflow-hidden rounded-3xl shadow-lg lg:col-start-1">
            <SiteImage
              src="/images/hero-plumber.webp"
              alt="Plumber repairing pipes under a kitchen sink in a Florida home"
              width={1280}
              height={720}
              className="h-52 w-full object-cover sm:h-64"
              priority
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal">Core services</p>
          <h2 className="mt-2 font-heading text-3xl font-extrabold text-navy">
            Plumbing and irrigation work for Orlando homes
          </h2>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <Link
                key={service.title}
                href={service.href}
                className="rounded-3xl border border-navy/10 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-ice text-teal">
                  <Icon className="h-7 w-7" />
                </span>
                <h3 className="mt-4 font-heading text-xl font-extrabold text-navy">{service.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{service.body}</p>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="bg-ice">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-14 lg:grid-cols-2">
          <article className="overflow-hidden rounded-3xl bg-white shadow-sm">
            <SiteImage
              src="/images/plumbing-fixtures.webp"
              alt="Chrome faucet and sink fixtures in a residential bathroom"
              width={1152}
              height={864}
              className="h-52 w-full object-cover"
            />
            <div className="p-6">
              <h2 className="font-heading text-2xl font-extrabold text-navy">Plumbing Services</h2>
              <p className="mt-3 text-sm leading-6 text-muted">
                Drain and sewer cleaning, clog removal, leak detection, water heaters, and fixture
                repair for everyday household plumbing.
              </p>
              <Link
                href="/plumbing-services/"
                className="tap-target mt-4 inline-flex items-center font-bold text-teal hover:text-teal-dark"
              >
                View plumbing services
              </Link>
            </div>
          </article>
          <article className="overflow-hidden rounded-3xl bg-white shadow-sm">
            <SiteImage
              src="/images/irrigation-lawn.webp"
              alt="Florida lawn watered by pop-up sprinklers"
              width={1280}
              height={720}
              className="h-52 w-full object-cover"
            />
            <div className="p-6">
              <h2 className="font-heading text-2xl font-extrabold text-navy">
                Irrigation & Sprinkler Services
              </h2>
              <p className="mt-3 text-sm leading-6 text-muted">
                Sprinkler diagnostics, zone valves, heads and rotors, controller programming, and
                underground irrigation leak repair.
              </p>
              <Link
                href="/irrigation-services/"
                className="tap-target mt-4 inline-flex items-center font-bold text-teal hover:text-teal-dark"
              >
                View irrigation services
              </Link>
            </div>
          </article>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-14 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal">Service area</p>
          <h2 className="mt-2 font-heading text-3xl font-extrabold text-navy">
            East Orlando and Greater Orlando neighborhoods
          </h2>
          <p className="mt-4 text-base leading-7 text-muted">
            The shop address is {BUSINESS.fullAddress}. This demonstration concept highlights 32807
            and nearby communities homeowners commonly search when they need a plumber or sprinkler
            repair.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {AREAS.map((area) => (
              <span key={area} className="rounded-full bg-ice px-3 py-2 text-sm font-semibold text-navy">
                {area}
              </span>
            ))}
          </div>
          <Link
            href="/service-areas/"
            className="tap-target mt-5 inline-flex items-center font-bold text-teal hover:text-teal-dark"
          >
            See the full service area list
          </Link>
        </div>
        <div className="overflow-hidden rounded-3xl shadow-lg">
          <SiteImage
            src="/images/orlando-home.webp"
            alt="Single-story Florida home with a green lawn in a suburban Orlando neighborhood"
            width={1280}
            height={720}
            className="h-64 w-full object-cover"
          />
        </div>
      </section>

      <section className="bg-navy text-white">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h2 className="font-heading text-3xl font-extrabold">How it works</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              {
                step: "1",
                title: "Call or request service",
                body: "Share whether the issue is plumbing, irrigation, or both, plus how urgent it is.",
              },
              {
                step: "2",
                title: "Describe the problem",
                body: "Note the fixture, zone, or leak location so the visit can be planned around the real issue.",
              },
              {
                step: "3",
                title: "Confirm next steps",
                body: "A real appointment, arrival window, and pricing would be confirmed directly with the business.",
              },
            ].map((item) => (
              <article key={item.step} className="rounded-3xl bg-white/8 p-5">
                <p className="font-heading text-3xl font-extrabold text-cta">{item.step}</p>
                <h3 className="mt-3 font-heading text-xl font-bold">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-white/80">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
