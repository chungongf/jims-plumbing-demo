import Link from "next/link";
import { BUSINESS } from "@/lib/site";

export function CtaBand({
  title = "Need plumbing or irrigation help in Orlando?",
  body = "Call the local number or send a demonstration estimate request. Real visitors should call the business directly.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="bg-navy text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-12 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <h2 className="font-heading text-2xl font-extrabold sm:text-3xl">{title}</h2>
          <p className="mt-3 text-base leading-7 text-white/85">{body}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <a
            href={`tel:${BUSINESS.phoneTel}`}
            className="tap-target inline-flex items-center justify-center rounded-xl bg-cta px-5 py-3 font-bold text-white hover:bg-cta-hover"
          >
            Call {BUSINESS.phoneDisplay}
          </a>
          <Link
            href="/request-a-quote/"
            className="tap-target inline-flex items-center justify-center rounded-xl border border-white/30 px-5 py-3 font-bold text-white hover:bg-white/10"
          >
            Request a Quote
          </Link>
        </div>
      </div>
    </section>
  );
}
