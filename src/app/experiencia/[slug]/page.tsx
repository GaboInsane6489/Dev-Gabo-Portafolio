import type { Metadata } from "next";
import { EXPERIENCE_SLUGS } from "@/features/experience/data";
import { ExperienceDetailClient } from "@/features/experience/ExperienceDetailClient";
import { PageTransition } from "@/shared/motion/MotionPrimitives";

export function generateStaticParams() {
  return EXPERIENCE_SLUGS.map((slug) => ({ slug }));
}

export const metadata: Metadata = {
  title: "Detalle de Experiencia | Gabriel González",
  description:
    "Logros verificables, issues resueltas y arquitectura en equipos de ingeniería de producción.",
};

export default async function ExperienciaDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return (
    <main className="min-h-[calc(100vh-4.5rem)]">
      <PageTransition>
        <ExperienceDetailClient slug={slug} />
      </PageTransition>
    </main>
  );
}
