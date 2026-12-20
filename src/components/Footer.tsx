import Link from "next/link";
import { BUSINESS, NAV_LINKS } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-auto bg-navy-deep text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-3">
        <div>
          <p className="font-heading text-xl font-extrabold">Jim&apos;s Plumbing & Irrigation</p>
          <p className="mt-3 text-sm leading-6 text-white/80">
            Demonstration concept for a local plumbing and irrigation specialist based at{" "}
            {BUSINESS.fullAddress}.
          </p>
          <a
            href={`tel:${BUSINESS.phoneTel}`}
            className="tap-target mt-4 inline-flex items-center font-heading text-lg font-bold text-white underline-offset-4 hover:underline"
          >
            {BUSINESS.phoneDisplay}
          </a>
        </div>

        <div>
          <p className="font-heading text-sm font-bold uppercase tracking-[0.16em] text-white/70">
            Explore
          </p>
          <ul className="mt-3 grid gap-2">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="tap-target inline-flex items-center text-sm text-white/85 hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-heading text-sm font-bold uppercase tracking-[0.16em] text-white/70">
            Visit & call
          </p>
          <p className="mt-3 text-sm leading-6 text-white/85">
            {BUSINESS.addressLine}
            <br />
            {BUSINESS.cityStateZip}
          </p>
          <p className="mt-4 rounded-xl border border-white/15 bg-white/5 p-3 text-sm leading-6 text-white/85">
            <span className="font-bold text-white">Sample Hours — To Be Confirmed.</span> Any hours
            shown on this demonstration site are placeholders only.
          </p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-4 py-6 text-sm leading-6 text-white/80">
          <p className="font-semibold text-white">Independent demonstration disclaimer</p>
          <p className="mt-2">
            This is an independent website demonstration concept prepared for demonstration purposes
            only. It is not affiliated with, operated by, or endorsed by Jim&apos;s Plumbing &
            Irrigation. Any sample hours, service ranges, or illustrative timeframes shown here are
            placeholders to be confirmed with the business. No public email address is listed; use
            the phone number or on-page forms for this concept. Forms on this site do not send
            requests.
          </p>
        </div>
      </div>
    </footer>
  );
}
