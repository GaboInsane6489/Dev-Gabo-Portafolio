import type { Metadata } from "next";
import { PageTransition } from "@/components/motion/MotionPrimitives";
import { ServicesSection } from "@/components/sections/ServicesSection";

export const metadata: Metadata = {
  title: "Servicios | Gabriel González",
  description:
    "Arquitectura Web & BFF con Next.js, integración de IA y workflows n8n, y desarrollo Full Stack.",
};

export default function ServiciosPage() {
  return (
    <main className="min-h-[calc(100vh-5rem)]">
      <PageTransition>
        <ServicesSection />
      </PageTransition>
    </main>
  );
}
