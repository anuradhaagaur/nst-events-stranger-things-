import type { Metadata } from "next";
import { EventRegisterButton } from "@/components/EventRegisterButton";
import { MERCH_ITEMS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Merch • NST Events Pune 2027",
  description: "Official NST Events 2027 Pune Campus apparel and archive drops.",
};

export default function MerchPage() {
  return (
    <div className="min-h-screen">
      <section
        className="border-b border-white/10 pt-28 pb-14 sm:pt-36 sm:pb-16"
        style={{
          background:
            "radial-gradient(ellipse 68% 82% at 50% 80%, rgba(229, 9, 20, 0.22) 0%, rgba(23, 18, 30, 0.85) 56%, #101016 100%)",
        }}
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-[11px] font-semibold tracking-[0.24em] uppercase text-[#FF1E2D]">
            ARCHIVE DROPS // 2027
          </p>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl font-extrabold tracking-[0.04em] text-white">
            Campus Merch
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/75">
            Small-batch heavyweight essentials designed for NST Events Pune
            Campus. All-Access Pass holders receive priority reservation alerts
            on every restock.
          </p>
        </div>
      </section>

      <section className="paper-surface py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {MERCH_ITEMS.map((item) => (
              <article
                key={item.id}
                className="flex flex-col rounded-3xl border border-[#0B0B10]/15 bg-[#F7F4EC] overflow-hidden"
              >
                <div className="flex items-center justify-between border-b border-[#0B0B10]/15 bg-[#0B0712] px-5 py-6 text-white">
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#FF1E2D]">
                      {item.code}
                    </p>
                    <p className="mt-1 font-display text-2xl font-bold tracking-[0.04em]">
                      {item.name}
                    </p>
                  </div>
                  <span className="rounded-full border border-[#E50914]/45 bg-[#E50914]/20 px-3 py-1 font-mono text-[10px] font-bold tracking-[0.18em] uppercase text-[#FF6B74] shrink-0">
                    {item.tag}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-mono text-xs tracking-[0.16em] uppercase text-[#46433E]">
                      {item.edition}
                    </span>
                    <span className="font-mono text-xl font-bold text-[#0B0B10]">
                      {item.price}
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#2D2B27]">
                    {item.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.sizes.map((size) => (
                      <span
                        key={size}
                        className="rounded-full border border-[#0B0B10]/20 bg-[#EFECE4] px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#0B0B10]"
                      >
                        {size}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto pt-6">
                    <EventRegisterButton
                      eventTitle={`${item.name} (${item.price})`}
                      label="RESERVE DROP"
                    />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
