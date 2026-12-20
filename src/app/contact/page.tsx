import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/PageHero";
import { PinIcon } from "@/components/ServiceIcons";
import { pageMetadata } from "@/lib/metadata";
import { BUSINESS, osmDirectionsUrl, osmEmbedUrl } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Call Jim's Plumbing & Irrigation at (407) 679-4173 or visit 6915 Partridge Ln, Orlando, FL 32807. Sample hours on this demonstration site are placeholders.",
  path: "/contact/",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Call or visit the East Orlando shop address"
        description="No public email address is listed for this business. Use the verified phone number or the demonstration inquiry form on this page."
        image="/images/emergency-call.webp"
        imageAlt="Service van in a residential driveway"
      />

      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-14 lg:grid-cols-2">
        <div className="grid gap-4">
          <article className="rounded-3xl border border-navy/10 bg-white p-6 shadow-sm">
            <h2 className="font-heading text-2xl font-extrabold text-navy">Phone</h2>
            <a
              href={`tel:${BUSINESS.phoneTel}`}
              className="tap-target mt-3 inline-flex items-center font-heading text-3xl font-extrabold text-cta"
            >
              {BUSINESS.phoneDisplay}
            </a>
            <p className="mt-2 text-sm text-muted">Tap to call from a mobile phone.</p>
          </article>

          <article className="rounded-3xl border border-navy/10 bg-white p-6 shadow-sm">
            <h2 className="font-heading text-2xl font-extrabold text-navy">Address</h2>
            <p className="mt-3 flex items-start gap-2 text-base leading-7 text-ink">
              <PinIcon className="mt-1 h-5 w-5 text-teal" />
              <span>
                {BUSINESS.addressLine}
                <br />
                {BUSINESS.cityStateZip}
              </span>
            </p>
            <a
              href={osmDirectionsUrl()}
              className="tap-target mt-3 inline-flex items-center font-bold text-teal"
              target="_blank"
              rel="noreferrer"
            >
              Open map
            </a>
          </article>

          <article className="rounded-3xl border border-navy/10 bg-white p-6 shadow-sm">
            <h2 className="font-heading text-2xl font-extrabold text-navy">Hours</h2>
            <p className="mt-2 text-sm font-bold uppercase tracking-[0.14em] text-cta">
              Sample Hours — To Be Confirmed
            </p>
            <ul className="mt-4 grid gap-2 text-sm text-muted">
              <li className="flex justify-between gap-4 border-b border-navy/10 py-2">
                <span>Monday – Friday</span>
                <span>8:00 AM – 5:00 PM</span>
              </li>
              <li className="flex justify-between gap-4 border-b border-navy/10 py-2">
                <span>Saturday</span>
                <span>By appointment</span>
              </li>
              <li className="flex justify-between gap-4 py-2">
                <span>Sunday</span>
                <span>Closed</span>
              </li>
            </ul>
            <p className="mt-3 text-sm leading-6 text-muted">
              These hours are illustrative placeholders for the demonstration concept and must be
              confirmed with the business.
            </p>
          </article>
        </div>

        <div className="grid gap-6">
          <div className="overflow-hidden rounded-3xl border border-navy/10 shadow-sm">
            <iframe
              title="Map of 6915 Partridge Ln, Orlando, FL 32807"
              src={osmEmbedUrl()}
              className="h-80 w-full"
              loading="lazy"
            />
          </div>
          <div className="rounded-3xl border border-navy/10 bg-white p-6 shadow-sm">
            <h2 className="font-heading text-2xl font-extrabold text-navy">Send an inquiry</h2>
            <p className="mt-2 text-sm leading-6 text-muted">
              Four-field demonstration form. Nothing is posted to a server.
            </p>
            <div className="mt-4">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
