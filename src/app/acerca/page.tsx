import type { Metadata } from "next";
import { PageTransition } from "@/components/motion/MotionPrimitives";
import { AboutSection } from "@/components/sections/AboutSection";

export const metadata: Metadata = {
  title: "Acerca de Mí | Gabriel González",
  description:
    "Formación en Ingeniería en Informática (IUJO), Certificación Full Stack (EDTecnica), trayectoria y stack técnico.",
};

export default function AcercaPage() {
  return (
    <main className="min-h-[calc(100vh-5rem)]">
      <PageTransition>
        <AboutSection />
      </PageTransition>
    </main>
  );
}
