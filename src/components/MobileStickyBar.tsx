import Link from "next/link";
import { PhoneIcon } from "@/components/ServiceIcons";
import { BUSINESS } from "@/lib/site";

export function MobileStickyBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-navy/10 bg-white/95 p-3 shadow-[0_-8px_24px_rgba(20,52,82,0.12)] backdrop-blur md:hidden">
      <div className="grid grid-cols-2 gap-2">
        <a
          href={`tel:${BUSINESS.phoneTel}`}
          className="tap-target inline-flex items-center justify-center gap-2 rounded-xl bg-navy px-3 py-3 text-sm font-bold text-white"
        >
          <PhoneIcon className="h-4 w-4" />
          Call {BUSINESS.phoneDisplay}
        </a>
        <Link
          href="/request-a-quote/"
          className="tap-target inline-flex items-center justify-center rounded-xl bg-cta px-3 py-3 text-sm font-bold text-white hover:bg-cta-hover"
        >
          Request Estimate
        </Link>
      </div>
    </div>
  );
}
