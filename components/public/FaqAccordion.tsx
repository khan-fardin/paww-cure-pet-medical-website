"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

type FaqItem = {
  answer: string;
  question: string;
};

export function FaqAccordion({ items }: { items: readonly FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#dfe6e2] border-y border-[#dfe6e2]">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const panelId = `faq-panel-${index}`;
        const triggerId = `faq-trigger-${index}`;

        return (
          <div className="py-1" key={item.question}>
            <h3>
              <button
                aria-controls={panelId}
                aria-expanded={isOpen}
                className="group flex w-full items-center justify-between gap-6 py-5 text-left text-base font-bold text-[#10231a] transition-colors hover:text-[#0f8a5f] sm:text-lg"
                id={triggerId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                type="button"
              >
                {item.question}
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#ccd8d2] text-[#0f8a5f] transition duration-300 group-hover:border-[#0f8a5f]">
                  <Plus
                    aria-hidden="true"
                    className={`h-4 w-4 transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}
                  />
                </span>
              </button>
            </h3>
            <div
              aria-labelledby={triggerId}
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
              id={panelId}
              role="region"
            >
              <div className="overflow-hidden">
                <p className="max-w-2xl pb-6 pr-12 text-sm leading-6 text-[#65736b]">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
