import { HeroSection } from "@/features/home/HeroSection";
import { HomeProofSection } from "@/features/home/HomeProofSection";
import { HomeValueCarousel } from "@/features/home/HomeValueCarousel";

export default function HomePage() {
  return (
    <main className="flex flex-col">
      <HeroSection />
      <HomeValueCarousel />
      <HomeProofSection />
    </main>
  );
}
