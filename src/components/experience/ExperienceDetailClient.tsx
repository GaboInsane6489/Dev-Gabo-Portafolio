"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  GitBranch,
  Layers,
  TrendingUp,
} from "lucide-react";
import { useLocale } from "@/contexts/LocaleContext";
import { TRANSLATIONS } from "@/data/translations";
import { SpotlightCard } from "@/components/motion/MotionPrimitives";
import { TechBadge } from "@/components/ui/TechBadge";

interface ExperienceDetailClientProps {
  slug: string;
}

export function ExperienceDetailClient({ slug }: ExperienceDetailClientProps) {
  const { locale } = useLocale();
  const copy = TRANSLATIONS[locale].projects;
  const project = copy.items.find((item) => item.id === slug) ?? copy.items[0];
  const isEn = locale === "en";

  if (!project) return null;

  return (
    <section className="pb-12 pt-20 sm:pb-14 sm:pt-24">
      <div className="mx-auto max-w-5xl px-6">
        <Link
          href="/experiencia"
          className="inline-flex items-center gap-2 rounded-full border border-[#E7E2D8] bg-white px-3.5 py-1.5 text-xs font-semibold text-stone-700 transition-colors hover:border-amber-600 hover:text-stone-950 dark:border-violet-400/20 dark:bg-[#121528] dark:text-violet-100 dark:hover:border-violet-400"
        >
          <ArrowLeft size={14} />
          <span>{isEn ? "Back to Experience" : "Volver a Experiencia"}</span>
        </Link>

        <div className="mt-5 grid items-center gap-6 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-7">
            <span className="inline-block rounded-full border border-[#E7E2D8] bg-white px-3 py-0.5 font-mono text-[11px] font-medium text-amber-700 dark:border-violet-400/25 dark:bg-[#121528] dark:text-violet-300">
              {project.badge}
            </span>
            <h1 className="text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl dark:text-violet-50">
              {project.title}
            </h1>
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-stone-500 dark:text-slate-400">
              {project.subtitle}
            </p>
            <p className="text-sm leading-relaxed text-stone-600 sm:text-base dark:text-slate-300">
              {project.summary}
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {project.tags.map((tag) => (
                <TechBadge key={tag} label={tag} variant="compact" />
              ))}
            </div>
          </div>

          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-[#E7E2D8] bg-[#FBF8F3] shadow-sm lg:col-span-5 dark:border-violet-400/20 dark:bg-[#121528]">
            <Image
              src={project.imageSrc}
              alt={project.imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 420px"
              className="object-cover mix-blend-multiply dark:invert dark:hue-rotate-180 dark:mix-blend-screen dark:opacity-90"
            />
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <SpotlightCard className="p-7">
            <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-stone-400 dark:text-slate-400">
              {copy.modalLabels.challenge}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-stone-700 dark:text-slate-300">
              {project.caseStudy.challenge}
            </p>
          </SpotlightCard>

          <SpotlightCard className="p-7">
            <h2 className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-stone-400 dark:text-slate-400">
              <TrendingUp size={14} className="text-amber-600 dark:text-violet-400" />
              <span>{copy.modalLabels.impact}</span>
            </h2>
            <ul className="mt-3 space-y-2">
              {project.caseStudy.impact.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-stone-700 dark:text-slate-300"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-600 dark:bg-violet-400"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </SpotlightCard>
        </div>

        {project.caseStudy.architectureFlow &&
        project.caseStudy.architectureFlow.length > 0 ? (
          <SpotlightCard className="mt-6 p-7">
            <h2 className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-stone-400 dark:text-slate-400">
              <GitBranch size={14} className="text-amber-600 dark:text-violet-400" />
              <span>{copy.modalLabels.flow}</span>
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-4">
              {project.caseStudy.architectureFlow.map((node, index) => (
                <div
                  key={node.label}
                  className="relative rounded-2xl border border-[#E7E2D8] bg-[#FBF8F3] p-4 dark:border-violet-400/20 dark:bg-[#0B0D1A]"
                >
                  <p className="font-mono text-xs font-bold text-stone-900 dark:text-violet-100">
                    {node.label}
                  </p>
                  <p className="mt-1 text-xs text-stone-500 dark:text-slate-400">
                    {node.detail}
                  </p>
                  {index <
                  (project.caseStudy.architectureFlow?.length ?? 0) - 1 ? (
                    <>
                      <ArrowRight
                        size={14}
                        className="absolute -right-2.5 top-1/2 hidden -translate-y-1/2 text-amber-600 sm:block dark:text-violet-400"
                      />
                      <ArrowDown
                        size={14}
                        className="mx-auto mt-2.5 block text-amber-600 sm:hidden dark:text-violet-400"
                      />
                    </>
                  ) : null}
                </div>
              ))}
            </div>
          </SpotlightCard>
        ) : null}

        <SpotlightCard className="mt-6 p-7">
          <h2 className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-stone-400 dark:text-slate-400">
            <Layers size={14} className="text-amber-600 dark:text-violet-400" />
            <span>{copy.modalLabels.architecture}</span>
          </h2>
          <ul className="mt-4 space-y-3">
            {project.caseStudy.architecture.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-sm leading-relaxed text-stone-700 dark:text-slate-300"
              >
                <CheckCircle2
                  size={16}
                  className="mt-0.5 shrink-0 text-amber-600 dark:text-violet-400"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </SpotlightCard>
      </div>
    </section>
  );
}
