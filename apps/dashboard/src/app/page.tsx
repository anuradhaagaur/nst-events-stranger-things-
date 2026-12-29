import { CategoryRowsSection } from "@/components/CategoryRowsSection";
import { FaqSection } from "@/components/FaqSection";
import { FeaturedEventsSection } from "@/components/FeaturedEventsSection";
import { HeroSection } from "@/components/HeroSection";
import { ManifestoSection } from "@/components/ManifestoSection";
import { TrackFanSection } from "@/components/TrackFanSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ManifestoSection />
      <TrackFanSection />
      <CategoryRowsSection />
      <FeaturedEventsSection />
      <FaqSection />
    </>
  );
}
