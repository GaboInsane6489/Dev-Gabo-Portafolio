"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { m } from "framer-motion";
import { ArrowUpRight, Award, Briefcase, CheckCircle2, Cpu } from "lucide-react";
import { useLocale } from "@/contexts/LocaleContext";
import { TRANSLATIONS } from "@/data/translations";
import {
  SpotlightCard,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TechBadge } from "@/components/ui/TechBadge";
import { TechStackShowcase } from "@/components/experience/TechStackShowcase";

type ShowcaseTab = "experience" | "certifications" | "stack";

export function ProjectsSection() {
  const [activeTab, setActiveTab] = useState<ShowcaseTab>("experience");
  const { locale } = useLocale();
  const copy = TRANSLATIONS[locale].projects;
  const education = TRANSLATIONS[locale].about.education;
  const isEn = locale === "en";

  const tabs: {
    id: ShowcaseTab;
    label: string;
    mobileLabel: string;
    icon: typeof Briefcase;
  }[] = [
    {
      id: "experience",
      label: isEn ? "Team Experience" : "Experiencia en Equipos",
      mobileLabel: isEn ? "Teams" : "Equipos",
      icon: Briefcase,
    },
    {
      id: "certifications",
      label: isEn ? "Education & Certs" : "Certificaciones",
      mobileLabel: isEn ? "Certs" : "Certs",
      icon: Award,
    },
    {
      id: "stack",
      label: "Tech Stack",
      mobileLabel: "Stack",
      icon: Cpu,
    },
  ];

  return (
    <section className="py-28 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader as="h1" title={copy.title} subtitle={copy.subtitle} />

        {/* Showcase Tabs — 1 sola fila tanto en móvil como en desktop */}
        <div className="mt-8 flex justify-center">
          <div className="relative z-0 inline-flex items-center gap-1 rounded-2xl border border-[#E7E2D8] bg-white/85 p-1.5 shadow-2xs dark:border-violet-400/20 dark:bg-[#121528]/85">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative flex cursor-pointer items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition-colors sm:gap-2 sm:px-4 sm:text-sm ${
                    isSelected
                      ? "text-white dark:text-[#0B0D1A]"
                      : "text-stone-600 hover:text-stone-900 dark:text-slate-300 dark:hover:text-white"
                  }`}
                >
                  {isSelected ? (
                    <m.span
                      layoutId="showcase-active-tab"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-xl bg-stone-900 dark:bg-violet-300"
                    />
                  ) : null}
                  <Icon size={14} />
                  <span className="sm:hidden">{tab.mobileLabel}</span>
                  <span className="hidden sm:inline">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab 1: Experiencia en Equipos */}
        {activeTab === "experience" ? (
          <StaggerGroup className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {copy.items.map((project) => (
              <StaggerItem key={project.id} className="h-full">
                <SpotlightCard className="h-full">
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#E7E2D8] bg-[#FBF8F3] dark:border-violet-400/15 dark:bg-[#121528]">
                    <Image
                      src={project.imageSrc}
                      alt={project.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover mix-blend-multiply transition-all duration-500 ease-out group-hover:scale-[1.03] dark:invert dark:hue-rotate-180 dark:mix-blend-screen dark:opacity-90"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-mono text-[10px] font-medium uppercase tracking-wider text-amber-700 dark:text-violet-300">
                        {project.subtitle}
                      </p>
                      <span className="rounded-full border border-[#E7E2D8] bg-[#FBF8F3] px-2.5 py-0.5 font-mono text-[10px] font-medium text-stone-600 dark:border-violet-400/25 dark:bg-[#0B0D1A] dark:text-violet-200">
                        {project.badge}
                      </span>
                    </div>

                    <h2 className="mt-2 text-lg font-bold tracking-tight text-stone-900 dark:text-violet-50">
                      {project.title}
                    </h2>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-stone-600 dark:text-slate-300">
                      {project.summary}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.tags.slice(0, 4).map((tag) => (
                        <TechBadge key={tag} label={tag} variant="compact" />
                      ))}
                    </div>

                    <div className="mt-5 border-t border-[#E7E2D8] pt-4 dark:border-violet-400/15">
                      <Link
                        href={`/experiencia/${project.id}`}
                        className="group/btn inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#D6CFC3] bg-[#FBF8F3] px-4 py-2.5 text-xs font-semibold text-stone-900 transition-all duration-200 hover:border-stone-900 hover:bg-stone-900 hover:text-white dark:border-violet-400/25 dark:bg-[#0B0D1A] dark:text-violet-100 dark:hover:border-violet-300 dark:hover:bg-violet-300 dark:hover:text-[#0B0D1A]"
                      >
                        <span>{project.actionLabel}</span>
                        <ArrowUpRight
                          size={14}
                          className="transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                        />
                      </Link>
                    </div>
                  </div>
                </SpotlightCard>
              </StaggerItem>
            ))}
          </StaggerGroup>
        ) : null}

        {/* Tab 2: Certificaciones y Formación */}
        {activeTab === "certifications" ? (
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {education.map((item) => (
              <SpotlightCard key={item.id} className="p-7">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#E7E2D8] bg-[#FBF8F3] text-amber-700 dark:border-violet-400/25 dark:bg-[#0B0D1A] dark:text-violet-300">
                    <Award size={20} />
                  </div>
                  <span className="rounded-full border border-[#E7E2D8] bg-[#FBF8F3] px-3 py-1 font-mono text-[11px] font-medium text-stone-600 dark:border-violet-400/20 dark:bg-[#0B0D1A] dark:text-violet-200">
                    {item.period}
                  </span>
                </div>

                <h2 className="mt-5 text-lg font-bold text-stone-900 dark:text-violet-50">
                  {item.title}
                </h2>
                <p className="mt-1 text-xs font-semibold text-amber-700 dark:text-violet-300">
                  {item.organization}
                  {item.location ? ` · ${item.location}` : ""}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-stone-600 dark:text-slate-300">
                  {item.description}
                </p>

                <div className="mt-5 flex items-center gap-2 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                  <CheckCircle2 size={15} />
                  <span>
                    {isEn
                      ? "Verified academic & technical credential"
                      : "Credencial académica y técnica verificada"}
                  </span>
                </div>
              </SpotlightCard>
            ))}
          </div>
        ) : null}

        {/* Tab 3: Tech Stack interactivo con filtros e inspector */}
        {activeTab === "stack" ? <TechStackShowcase /> : null}
      </div>
    </section>
  );
}
