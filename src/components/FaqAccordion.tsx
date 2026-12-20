"use client";

import { useState } from "react";

export function FaqAccordion({
  items,
}: {
  items: { question: string; answer: string }[];
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="grid gap-3">
      {items.map((item, index) => {
        const open = openIndex === index;
        return (
          <div key={item.question} className="rounded-2xl border border-navy/10 bg-white">
            <button
              type="button"
              className="tap-target flex w-full items-center justify-between gap-4 px-4 py-4 text-left font-heading text-base font-bold text-navy"
              aria-expanded={open}
              onClick={() => setOpenIndex(open ? null : index)}
            >
              {item.question}
              <span aria-hidden="true">{open ? "–" : "+"}</span>
            </button>
            {open ? <p className="px-4 pb-4 text-sm leading-6 text-muted">{item.answer}</p> : null}
          </div>
        );
      })}
    </div>
  );
}
