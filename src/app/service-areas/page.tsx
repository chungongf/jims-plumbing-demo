import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { pageMetadata } from "@/lib/metadata";
import { BUSINESS } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Service Areas",
  description:
    "East Orlando 32807 and Greater Orlando neighborhoods featured in this Jim's Plumbing & Irrigation demonstration concept, including Azalea Park, Winter Park, and Lake Nona.",
  path: "/service-areas/",
});

const EAST_ORLANDO = [
  { name: "Azalea Park", zip: "32807" },
  { name: "Ventura", zip: "32807" },
  { name: "Conway", zip: "32812" },
  { name: "Engelwood Park", zip: "32807" },
];

const GREATER_ORLANDO = [
  { name: "Winter Park", zip: "32789" },
  { name: "Baldwin Park", zip: "32814" },
  { name: "Union Park", zip: "32817" },
  { name: "Lake Nona", zip: "32827" },
  { name: "Belle Isle", zip: "32812" },
  { name: "Downtown Orlando", zip: "32801" },
  { name: "Maitland", zip: "32751" },
  { name: "Oviedo", zip: "32765" },
];

function AreaCard({ name, zip }: { name: string; zip: string }) {
  return (
    <article className="rounded-3xl border border-navy/10 bg-white p-5 shadow-sm">
      <h3 className="font-heading text-xl font-extrabold text-navy">{name}</h3>
      <p className="mt-3 inline-flex rounded-full bg-ice px-3 py-1.5 text-sm font-bold text-teal">
        ZIP {zip}
      </p>
    </article>
  );
}

export default function ServiceAreasPage() {
  return (
    <>
      <PageHero
        eyebrow="Service areas"
        title="Centered on East Orlando 32807"
        description={`This demonstration concept starts at ${BUSINESS.fullAddress} and highlights nearby neighborhoods homeowners search when they need plumbing or irrigation repair.`}
        image="/images/orlando-home.webp"
        imageAlt="Suburban Orlando home representing the local service area"
      />

      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="font-heading text-3xl font-extrabold text-navy">East Orlando</h2>
        <p className="mt-3 max-w-2xl text-base leading-7 text-muted">
          32807 is the home ZIP for the verified shop address. Nearby east-side communities are
          listed here as a local service preview.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {EAST_ORLANDO.map((area) => (
            <AreaCard key={area.name} {...area} />
          ))}
        </div>
      </section>

      <section className="bg-ice">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h2 className="font-heading text-3xl font-extrabold text-navy">Greater Orlando</h2>
          <p className="mt-3 max-w-2xl text-base leading-7 text-muted">
            Surrounding neighborhoods are shown as a coverage preview. Actual travel range should be
            confirmed with the business.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {GREATER_ORLANDO.map((area) => (
              <AreaCard key={area.name} {...area} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="rounded-3xl border border-navy/10 bg-white p-6 shadow-sm">
          <h2 className="font-heading text-2xl font-extrabold text-navy">Local service response note</h2>
          <p className="mt-3 text-base leading-7 text-muted">
            Response times on this site are not guaranteed. Any same-day or this-week language is a
            sample placeholder for demonstration only. Call{" "}
            <a href={`tel:${BUSINESS.phoneTel}`} className="font-bold text-navy underline">
              {BUSINESS.phoneDisplay}
            </a>{" "}
            to confirm whether a neighborhood is currently served and when a visit can be scheduled.
          </p>
        </div>
      </section>

      <CtaBand title="Check availability for your Orlando neighborhood" />
    </>
  );
}
