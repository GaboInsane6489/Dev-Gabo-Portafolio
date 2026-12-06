import type { Metadata } from "next";
import { ExperienceDetailClient } from "@/components/experience/ExperienceDetailClient";
import { PageTransition } from "@/components/motion/MotionPrimitives";
import { PROJECTS_DATA } from "@/data/projects";

export function generateStaticParams() {
  return PROJECTS_DATA.map((item) => ({ slug: item.id }));
}

export const metadata: Metadata = {
  title: "Detalle de Experiencia | Gabriel González",
  description:
    "Detalle técnico de contribuciones en equipos de ingeniería de producción.",
};

export default async function ExperienciaDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return (
    <main className="min-h-[calc(100vh-5rem)]">
      <PageTransition>
        <ExperienceDetailClient slug={slug} />
      </PageTransition>
    </main>
  );
}
