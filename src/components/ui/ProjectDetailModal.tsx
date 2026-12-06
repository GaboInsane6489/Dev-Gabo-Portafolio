"use client";

import { useRef } from "react";
import { AnimatePresence, m } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  GitBranch,
  Layers,
  TrendingUp,
  X,
} from "lucide-react";
import { useLocale } from "@/contexts/LocaleContext";
import { TRANSLATIONS } from "@/data/translations";
import { useModalAccessibility } from "@/hooks/useModalAccessibility";
import type { ProjectItem } from "@/types/portfolio";
import { TechBadge } from "./TechBadge";

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDetailModal({
  project,
  onClose,
}: ProjectDetailModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const { locale } = useLocale();
  const labels = TRANSLATIONS[locale].projects.modalLabels;

  useModalAccessibility(Boolean(project), dialogRef, onClose);

  return (
    <AnimatePresence>
      {project ? (
        <m.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-neutral-950/50 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <m.div
            ref={dialogRef}
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[86vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-neutral-200 bg-white p-6 shadow-2xl sm:p-8 dark:border-neutral-800 dark:bg-neutral-900"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-block rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1 font-mono text-[11px] font-medium text-neutral-600 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-300">
                  {project.badge}
                </span>
                <h3
                  id="project-modal-title"
                  className="mt-3 text-2xl font-bold tracking-tight text-neutral-950 dark:text-neutral-50"
                >
                  {project.title}
                </h3>
                <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
                  {project.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={labels.close}
                className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-neutral-200 text-neutral-500 transition-colors hover:border-neutral-900 hover:text-neutral-950 dark:border-neutral-700 dark:text-neutral-400 dark:hover:border-white dark:hover:text-white"
              >
                <X size={16} />
              </button>
            </div>

            <div className="mt-6 space-y-6">
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
                  {labels.challenge}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
                  {project.caseStudy.challenge}
                </p>
              </div>

              {project.caseStudy.architectureFlow &&
              project.caseStudy.architectureFlow.length > 0 ? (
                <div>
                  <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
                    <GitBranch size={14} className="text-blue-600 dark:text-blue-400" />
                    <span>{labels.flow}</span>
                  </h4>
                  <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-4">
                    {project.caseStudy.architectureFlow.map((node, index) => (
                      <div
                        key={node.label}
                        className="relative rounded-2xl border border-neutral-200 bg-neutral-50/80 p-3 dark:border-neutral-800 dark:bg-neutral-950/70"
                      >
                        <p className="font-mono text-[11px] font-bold text-neutral-950 dark:text-neutral-100">
                          {node.label}
                        </p>
                        <p className="mt-0.5 text-[11px] text-neutral-500 dark:text-neutral-400">
                          {node.detail}
                        </p>
                        {index <
                        (project.caseStudy.architectureFlow?.length ?? 0) - 1 ? (
                          <ArrowRight
                            size={12}
                            className="absolute -right-2.5 top-1/2 hidden -translate-y-1/2 text-blue-600 sm:block dark:text-blue-400"
                          />
                        ) : null}
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}

              <div>
                <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
                  <Layers size={14} className="text-blue-600 dark:text-blue-400" />
                  <span>{labels.architecture}</span>
                </h4>
                <ul className="mt-2.5 space-y-2">
                  {project.caseStudy.architecture.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300"
                    >
                      <CheckCircle2
                        size={15}
                        className="mt-0.5 shrink-0 text-blue-600 dark:text-blue-400"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
                  <TrendingUp size={14} className="text-neutral-900 dark:text-neutral-100" />
                  <span>{labels.impact}</span>
                </h4>
                <ul className="mt-2.5 space-y-1.5">
                  {project.caseStudy.impact.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-neutral-900 dark:bg-neutral-200"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-1.5 border-t border-neutral-100 pt-4 dark:border-neutral-800">
                {project.tags.map((tag) => (
                  <TechBadge key={tag} label={tag} variant="compact" />
                ))}
              </div>
            </div>
          </m.div>
        </m.div>
      ) : null}
    </AnimatePresence>
  );
}
