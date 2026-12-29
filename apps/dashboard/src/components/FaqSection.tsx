"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { FAQ_ITEMS } from "@/lib/data";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative overflow-x-clip py-20 sm:py-28"
      style={{
        background:
          "linear-gradient(180deg, #101016 0%, #17121E 54%, #120D14 100%)",
      }}
    >
      {/* Drifting ambient crimson & slate orbs behind FAQ glass panels */}
      <div
        aria-hidden="true"
        className="animate-orb-b pointer-events-none absolute right-[12%] top-[46%] h-[420px] w-[540px] -translate-y-1/2 rounded-full blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(229, 9, 20, 0.2) 0%, rgba(155, 22, 42, 0.18) 50%, transparent 76%)",
        }}
      />
      <div
        aria-hidden="true"
        className="animate-orb-a pointer-events-none absolute left-[8%] top-[24%] h-[340px] w-[420px] rounded-full blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(88, 70, 140, 0.16) 0%, transparent 74%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-4xl px-5 sm:px-8">
        <div className="mb-12 sm:mb-14">
          <p className="inline-flex items-center rounded-full border border-white/20 bg-white/[0.08] px-4 py-1.5 backdrop-blur-xl font-mono text-[10px] tracking-[0.24em] uppercase text-white/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]">
            FAQ // 2027
          </p>
          <h2
            id="faq-heading"
            className="mt-5 text-[clamp(2rem,4vw,3.2rem)] font-medium leading-[1.08] tracking-[-0.03em] text-white"
          >
            Common questions
          </h2>
        </div>

        <div className="space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${item.number}`;
            const triggerId = `faq-trigger-${item.number}`;

            return (
              <div
                key={item.number}
                className="glass-panel faq-card-item rounded-3xl"
              >
                <h3>
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full min-h-[68px] items-center justify-between gap-5 px-6 sm:px-7 py-5 text-left cursor-pointer"
                  >
                    <span className="flex items-baseline gap-4 sm:gap-5">
                      <span className="font-mono text-[11px] tracking-[0.18em] text-white/48 shrink-0">
                        {item.number}
                      </span>
                      <span className="text-base sm:text-lg font-medium leading-snug text-white">
                        {item.question}
                      </span>
                    </span>

                    <span
                      aria-hidden="true"
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors duration-250 ${
                        isOpen
                          ? "border-[#E50914]/55 bg-[#E50914]/20 text-[#F5F3EF]"
                          : "border-white/18 bg-white/[0.06] text-white/80"
                      }`}
                    >
                      <Plus
                        className={`faq-plus-icon h-4 w-4 ${
                          isOpen ? "rotate-45 text-[#FF5963]" : "rotate-0"
                        }`}
                      />
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  data-open={isOpen}
                  className="accordion-panel"
                >
                  <div className="accordion-inner">
                    <p className="px-6 sm:px-7 pb-6 pl-14 sm:pl-[4.25rem] text-[15px] leading-relaxed text-[#C4C1BC]">
                      {item.answer}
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
