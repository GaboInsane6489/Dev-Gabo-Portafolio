import type { Metadata } from "next";
import { AboutSection } from "@/features/about/AboutSection";
import { PageTransition } from "@/shared/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Acerca | Gabriel González",
  description:
    "Perfil profesional, trayectoria en Obeltech y HarryPotterHead, formación en el IUJO y EDTecnica.",
};

export default function AcercaPage() {
  return (
    <main className="min-h-[calc(100vh-4.5rem)]">
      <PageTransition>
        <AboutSection />
      </PageTransition>
    </main>
  );
}
