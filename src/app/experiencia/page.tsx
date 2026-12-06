import type { Metadata } from "next";
import { ProjectsSection } from "@/features/experience/ProjectsSection";
import { PageTransition } from "@/shared/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Experiencia | Gabriel González",
  description:
    "Sistemas en producción, issues resueltas, certificaciones verificadas y Tech Stack de Gabriel González.",
};

export default function ExperienciaPage() {
  return (
    <main className="min-h-[calc(100vh-4.5rem)]">
      <PageTransition>
        <ProjectsSection />
      </PageTransition>
    </main>
  );
}
