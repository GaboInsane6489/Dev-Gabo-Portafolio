import type { Metadata } from "next";
import { EngineeringPageClient } from "@/features/engineering/EngineeringPageClient";
import { PageTransition } from "@/shared/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Ingeniería | Gabriel González",
  description:
    "Blueprints de producción: BFF Zero-Trust, Hasura-First, pipelines IA con n8n/SSE y Quality Gates a 60fps.",
};

export default function IngenieriaPage() {
  return (
    <main className="min-h-[calc(100vh-4.5rem)]">
      <PageTransition>
        <EngineeringPageClient />
      </PageTransition>
    </main>
  );
}
