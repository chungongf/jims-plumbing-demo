import { DEMO_BANNER } from "@/lib/site";

export function DemoBanner() {
  return (
    <div className="bg-[#8a3b12] text-white">
      <p className="mx-auto max-w-6xl px-4 py-2.5 text-center text-[0.78rem] font-semibold leading-snug tracking-wide sm:text-sm">
        {DEMO_BANNER}
      </p>
    </div>
  );
}
