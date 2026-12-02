"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { FAQS } from "@/data/resort";

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="relative bg-[#0A130F] py-24 sm:py-28 border-t border-[#F5F2EB]/5"
    >
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.28em] text-[#D99B26]">
            <HelpCircle className="h-3.5 w-3.5" />
            <span>Traveler Essentials</span>
          </div>
          <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-medium text-[#F5F2EB]">
            Frequently Asked{" "}
            <span className="italic text-[#D99B26]">Questions</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#B7C2BA]">
            Everything you need to know before planning your Dandeli jungle &amp;
            river expedition.
          </p>
        </div>

        <div className="space-y-3.5">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.question}
                className={`overflow-hidden rounded-2xl border transition-colors duration-300 ${
                  isOpen
                    ? "border-[#D99B26]/45 bg-[#10281E]/55"
                    : "border-[#F5F2EB]/10 bg-[#070D0A]/70 hover:border-[#F5F2EB]/20"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
                >
                  <h3 className="font-serif text-lg sm:text-xl font-medium text-[#F5F2EB]">
                    {faq.question}
                  </h3>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#D99B26] transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-5 text-sm leading-relaxed text-[#B7C2BA]">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
