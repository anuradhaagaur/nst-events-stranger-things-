import type { Metadata } from "next";
import { EventsCatalogClient } from "@/components/EventsCatalogClient";

export const metadata: Metadata = {
  title: "All Events • NST Events Pune 2027",
  description:
    "Browse year-round hackathons, cultural nights, esports cups, sports leagues, design sprints, and robotics trials at NST Pune Campus.",
};

export default function EventsIndexPage() {
  return (
    <div
      className="min-h-screen pt-28 pb-20 sm:pt-36 sm:pb-28"
      style={{
        background:
          "radial-gradient(ellipse 75% 50% at 22% 14%, rgba(229, 9, 20, 0.16) 0%, transparent 62%), radial-gradient(ellipse 70% 50% at 84% 72%, rgba(88, 70, 140, 0.16) 0%, transparent 64%), linear-gradient(180deg, #101016 0%, #17121E 54%, #120D14 100%)",
      }}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-12 max-w-3xl">
          <p className="font-mono text-[10px] tracking-[0.26em] uppercase text-white/45">
            SEASON 2027 // COMPLETE INDEX
          </p>
          <h1 className="mt-4 text-[clamp(2.4rem,5.5vw,4.5rem)] font-medium leading-[1.04] tracking-[-0.035em] text-[#F5F3EF]">
            All events
          </h1>
          <p className="mt-4 text-base leading-relaxed text-white/62">
            Explore every flagship sprint, stage night, tournament, and workshop
            running throughout 2027 at Newton School of Technology, Pune Campus.
          </p>
        </div>

        <EventsCatalogClient />
      </div>
    </div>
  );
}
