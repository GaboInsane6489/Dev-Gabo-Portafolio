import type { Metadata } from "next";
import { PageTransition } from "@/components/motion/MotionPrimitives";
import { ProjectsSection } from "@/components/sections/ProjectsSection";

export const metadata: Metadata = {
  title: "Experiencia | Gabriel González",
  description:
    "Sistemas en producción y contribuciones en equipos de ingeniería: Obeltech C.A. (PINAX) y HarryPotterHead.",
};

export default function ExperienciaPage() {
  return (
    <main className="min-h-[calc(100vh-5rem)]">
      <PageTransition>
        <ProjectsSection />
      </PageTransition>
    </main>
  );
}
