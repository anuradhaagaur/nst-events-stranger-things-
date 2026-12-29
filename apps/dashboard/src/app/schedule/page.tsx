import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { SCHEDULE_ENTRIES } from "@/lib/data";

export const metadata: Metadata = {
  title: "Schedule • NST Events Pune 2027",
  description: "Full 2027 year-round calendar of NST Events on Pune Campus.",
};

export default function SchedulePage() {
  return (
    <div className="min-h-screen">
      <section
        className="border-b border-white/10 pt-28 pb-14 sm:pt-36 sm:pb-16"
        style={{
          background:
            "radial-gradient(ellipse 68% 82% at 50% 80%, rgba(229, 9, 20, 0.22) 0%, rgba(23, 18, 30, 0.85) 56%, #101016 100%)",
        }}
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-[11px] font-semibold tracking-[0.24em] uppercase text-[#FF1E2D]">
            SECTOR: PUNE // 365 DAYS
          </p>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl font-extrabold tracking-[0.04em] text-white">
            2027 Campus Calendar
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/75">
            Track upcoming hackathons, live nights, tournaments, and seasonal
            showcases across Newton School of Technology, Pune Campus.
          </p>
        </div>
      </section>

      <section className="paper-surface py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-3xl border border-[#0B0B10]/15 bg-[#F7F4EC] divide-y divide-[#0B0B10]/12">
            {SCHEDULE_ENTRIES.map((entry) => (
              <div
                key={entry.id}
                className="hover-paper-row flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6"
              >
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 min-w-0">
                  <div className="sm:w-32 shrink-0">
                    <p className="font-mono text-sm font-bold tracking-[0.12em] text-[#C90812]">
                      {entry.date}
                    </p>
                    <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#46433E]">
                      {entry.day} • {entry.month}
                    </p>
                  </div>

                  <div className="min-w-0">
                    <p className="font-mono text-[10px] font-semibold tracking-[0.2em] uppercase text-[#46433E]">
                      {entry.category} • {entry.time}
                    </p>
                    <h2 className="mt-1 font-display text-xl font-bold text-[#0B0B10]">
                      {entry.title}
                    </h2>
                    <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-[#46433E]">
                      <MapPin className="h-3.5 w-3.5 text-[#C90812]" />
                      {entry.venue}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 shrink-0 sm:justify-end">
                  <span
                    className={`rounded-full border px-3 py-1 font-mono text-[10px] font-bold tracking-[0.18em] uppercase ${
                      entry.status === "OPEN"
                        ? "border-[#0B0B10] bg-[#0B0B10] text-[#22D3EE]"
                        : "border-[#0B0B10]/25 bg-[#EFECE4] text-[#0B0B10]"
                    }`}
                  >
                    {entry.status}
                  </span>

                  {entry.slug ? (
                    <Link
                      href={`/events/${entry.slug}`}
                      aria-label={`Open ${entry.title}`}
                      className="hover-square-btn inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0B0B10]/25 bg-white text-[#0B0B10]"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  ) : (
                    <span
                      aria-hidden="true"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0B0B10]/10 text-[#0B0B10]/25"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
