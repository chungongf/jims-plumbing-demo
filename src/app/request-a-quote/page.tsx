import { FullQuoteForm } from "@/components/FullQuoteForm";
import { PageHero } from "@/components/PageHero";
import { pageMetadata } from "@/lib/metadata";
import { BUSINESS } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Request a Quote",
  description:
    "Request a demonstration plumbing or irrigation estimate for Jim's Plumbing & Irrigation in Orlando, FL. Forms stay in the browser. Call (407) 679-4173 for real service.",
  path: "/request-a-quote/",
});

export default function RequestQuotePage() {
  return (
    <>
      <PageHero
        eyebrow="Request a quote"
        title="Tell us about the plumbing or irrigation issue"
        description="This estimate form is fully client-side. It validates your entries and shows a summary on screen. It does not send a network request."
        image="/images/workshop-tools.webp"
        imageAlt="Plumbing tools prepared for a service estimate"
      />

      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-14 lg:grid-cols-[0.85fr_1.15fr]">
        <aside className="rounded-3xl bg-ice p-6">
          <h2 className="font-heading text-2xl font-extrabold text-navy">Before you submit</h2>
          <ul className="mt-4 grid gap-3 text-sm leading-6 text-muted">
            <li>Choose Plumbing, Irrigation, or Both.</li>
            <li>Use Emergency / Today only as a demonstration urgency label.</li>
            <li>Have a phone number and ZIP code ready.</li>
            <li>
              For real service, call{" "}
              <a href={`tel:${BUSINESS.phoneTel}`} className="font-bold text-navy underline">
                {BUSINESS.phoneDisplay}
              </a>
              .
            </li>
          </ul>
        </aside>
        <div className="rounded-3xl border border-navy/10 bg-white p-5 shadow-sm sm:p-6">
          <FullQuoteForm />
        </div>
      </section>
    </>
  );
}
