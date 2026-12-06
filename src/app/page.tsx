import { HeroSection } from "@/components/sections/HeroSection";
import { PageTransition } from "@/components/motion/MotionPrimitives";

export default function HomePage() {
  return (
    <main className="flex min-h-[calc(100vh-5rem)] items-center">
      <PageTransition className="w-full">
        <HeroSection />
      </PageTransition>
    </main>
  );
}
