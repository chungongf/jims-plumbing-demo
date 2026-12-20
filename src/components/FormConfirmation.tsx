import type { ReactNode } from "react";
import { BUSINESS } from "@/lib/site";

export function FormConfirmation({
  title,
  children,
}: {
  title: string;
  children?: ReactNode;
}) {
  return (
    <div
      className="rounded-2xl border border-teal/30 bg-ice p-5 text-ink"
      role="status"
      aria-live="polite"
    >
      <p className="font-heading text-lg font-extrabold text-navy">{title}</p>
      <p className="mt-2 text-sm leading-6 text-muted">
        This is a demonstration concept. No request was sent to Jim&apos;s Plumbing & Irrigation.
        Real visitors should call{" "}
        <a href={`tel:${BUSINESS.phoneTel}`} className="font-bold text-navy underline">
          {BUSINESS.phoneDisplay}
        </a>
        .
      </p>
      {children}
    </div>
  );
}
