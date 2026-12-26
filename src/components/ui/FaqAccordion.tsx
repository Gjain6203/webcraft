"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FAQ } from "@/types";

interface FaqAccordionProps {
  items: FAQ[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="space-y-3">
      {items.map((faq) => {
        const isOpen = openId === faq.id;
        return (
          <div
            key={faq.id}
            className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-950/80 transition-colors hover:border-slate-700"
          >
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : faq.id)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 p-5 text-left sm:p-6"
            >
              <span className="text-base font-semibold text-white">
                {faq.question}
              </span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-amber-400 transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {isOpen && (
              <div className="border-t border-slate-800/80 px-5 pb-5 pt-4 text-sm leading-relaxed text-slate-300 sm:px-6 sm:pb-6">
                {faq.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

