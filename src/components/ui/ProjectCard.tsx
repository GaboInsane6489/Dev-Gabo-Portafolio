"use client";

import Image from "next/image";
import { ArrowUpRight, Eye } from "lucide-react";
import { SpotlightCard } from "@/components/motion/MotionPrimitives";
import type { ProjectItem } from "@/types/portfolio";
import { TechBadge } from "./TechBadge";

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  return (
    <SpotlightCard className="h-full">
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-neutral-100 bg-neutral-50 dark:border-neutral-800/80 dark:bg-neutral-900">
        <Image
          src={project.imageSrc}
          alt={project.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-all duration-500 ease-out group-hover:scale-[1.03] dark:invert dark:hue-rotate-180 dark:brightness-95 dark:contrast-105"
        />
        <span className="absolute right-3 top-3 rounded-full border border-neutral-200/90 bg-white/90 px-2.5 py-1 text-[11px] font-medium text-neutral-700 backdrop-blur-sm dark:border-neutral-700 dark:bg-neutral-950/85 dark:text-neutral-200">
          {project.badge}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
          {project.subtitle}
        </p>
        <h3 className="mt-1.5 text-lg font-bold tracking-tight text-neutral-950 dark:text-neutral-50">
          {project.title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
          {project.summary}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <TechBadge key={tag} label={tag} variant="compact" />
          ))}
        </div>

        <div className="mt-5 flex items-center gap-2.5 border-t border-neutral-100 pt-4 dark:border-neutral-800/80">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl border border-neutral-200 bg-white px-4 py-2 text-xs font-semibold text-neutral-800 transition-colors hover:border-neutral-900 hover:bg-neutral-950 hover:text-white active:scale-[0.98] dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:border-white dark:hover:bg-white dark:hover:text-neutral-950"
          >
            <Eye size={14} />
            <span>{project.actionLabel}</span>
          </button>

          {project.repoUrl ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Abrir repositorio de ${project.title}`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-neutral-200 bg-white text-neutral-600 transition-colors hover:border-neutral-900 hover:text-neutral-950 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:border-white dark:hover:text-white"
            >
              <ArrowUpRight size={15} />
            </a>
          ) : null}
        </div>
      </div>
    </SpotlightCard>
  );
}
