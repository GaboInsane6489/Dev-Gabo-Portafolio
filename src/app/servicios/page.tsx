import type { Metadata } from "next";
import { ServicesSection } from "@/features/services/ServicesSection";
import { PageTransition } from "@/shared/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Servicios y Contacto | Gabriel González",
  description:
    "Arquitectura Web & BFF, Integración de Agentes IA & n8n, y Desarrollo Full Stack.",
};

export default function ServiciosPage() {
  return (
    <main className="min-h-[calc(100vh-4.5rem)]">
      <PageTransition>
        <ServicesSection />
      </PageTransition>
    </main>
  );
}
