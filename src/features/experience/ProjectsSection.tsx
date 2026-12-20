"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, m } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  Briefcase,
  CheckCircle2,
  Cpu,
  Eye,
  X,
} from "lucide-react";
import { useLocale } from "@/shared/contexts/LocaleContext";
import { useTheme } from "@/shared/contexts/ThemeContext";
import {
  EASE_OUT_EXPO,
  SpotlightCard,
  StaggerGroup,
  StaggerItem,
} from "@/shared/motion/MotionPrimitives";
import { SectionHeader } from "@/shared/ui/SectionHeader";
import { TechBadge } from "@/shared/ui/TechBadge";
import { EDUCATION_DATA, EXPERIENCE_PROJECTS } from "./data";
import {
  ExperiencePlaybookSection,
  ExperienceShowcaseBanner,
} from "./ExperienceVisualBlocks";
import { TechStackShowcase } from "./TechStackShowcase";

type ShowcaseTab = "experience" | "certifications" | "stack";

interface CredentialModalData {
  title: string;
  organization: string;
  period: string;
  imageSrc: string;
}

export function ProjectsSection() {
  const [activeTab, setActiveTab] = useState<ShowcaseTab>("experience");
  const [activeCredential, setActiveCredential] =
    useState<CredentialModalData | null>(null);
  const { locale } = useLocale();
  const { theme } = useTheme();
  const isNight = theme === "dark";
  const items = EXPERIENCE_PROJECTS[locale];
  const education = EDUCATION_DATA[locale];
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
    <section className="pb-12 pt-20 sm:pb-14 sm:pt-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          as="h1"
          title={isEn ? "Systems Experience" : "Experiencia en Sistemas"}
          subtitle={
            isEn
              ? "Production systems, resolved engineering issues, and verified credentials"
              : "Sistemas en producción, issues resueltas y credenciales verificadas"
          }
        />

        {/* Showcase Tabs */}
        <div className="mt-5 flex justify-center">
          <div className="relative z-0 inline-flex items-center gap-1 rounded-2xl border border-[#E7E2D8] bg-white/85 p-1 shadow-2xs dark:border-violet-400/20 dark:bg-[#121528]/85">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative flex cursor-pointer items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors sm:px-3.5 sm:text-sm ${
                    isSelected
                      ? "text-white dark:text-[#0B0D1A]"
                      : "text-stone-600 hover:text-stone-900 dark:text-slate-300 dark:hover:text-white"
                  }`}
                >
                  {isSelected ? (
                    <m.span
                      layoutId="showcase-active-tab"
                      transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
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
          <>
            <ExperienceShowcaseBanner />

            <StaggerGroup className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {items.map((project) => (
                <StaggerItem key={project.id} className="h-full">
                  <Link
                    href={`/experiencia/${project.id}`}
                    className="group block h-full rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 dark:focus-visible:ring-violet-400"
                  >
                    <SpotlightCard className="h-full">
                      <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[#E7E2D8] bg-[#FBF8F3] dark:border-violet-400/20 dark:bg-[#0B0D1A]">
                        <Image
                          src={project.imageSrc}
                          alt={project.imageAlt}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                        />
                        {project.imageNightSrc ? (
                          <Image
                            src={project.imageNightSrc}
                            alt=""
                            aria-hidden="true"
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            className={`object-cover transition-[opacity,transform] duration-500 ease-out group-hover:scale-[1.03] ${
                              isNight ? "opacity-100" : "opacity-0"
                            }`}
                          />
                        ) : null}
                      </div>

                      <div className="flex flex-1 flex-col p-4 sm:p-5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p className="font-mono text-[10px] font-medium uppercase tracking-wider text-amber-700 dark:text-violet-300">
                            {project.subtitle}
                          </p>
                          <span className="rounded-full border border-[#E7E2D8] bg-[#FBF8F3] px-2.5 py-0.5 font-mono text-[10px] font-medium text-stone-600 dark:border-violet-400/25 dark:bg-[#0B0D1A] dark:text-violet-200">
                            {project.badge}
                          </span>
                        </div>

                        <h2 className="mt-1.5 text-base font-bold tracking-tight text-stone-900 sm:text-lg dark:text-violet-50">
                          {project.title}
                        </h2>
                        <p className="mt-1.5 flex-1 text-xs leading-relaxed text-stone-600 sm:text-sm dark:text-slate-300">
                          {project.summary}
                        </p>

                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {project.tags.slice(0, 4).map((tag) => (
                            <TechBadge key={tag} label={tag} variant="compact" />
                          ))}
                        </div>

                        <div className="mt-4 border-t border-[#E7E2D8] pt-3 dark:border-violet-400/15">
                          <span className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#D6CFC3] bg-[#FBF8F3] px-3.5 py-2 text-xs font-semibold text-stone-900 transition-colors duration-150 ease-out group-hover:border-stone-900 group-hover:bg-stone-900 group-hover:text-white dark:border-violet-400/25 dark:bg-[#0B0D1A] dark:text-violet-100 dark:group-hover:border-violet-300 dark:group-hover:bg-violet-300 dark:group-hover:text-[#0B0D1A]">
                            <span>{project.actionLabel}</span>
                            <ArrowUpRight
                              size={14}
                              className="transition-transform duration-150 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            />
                          </span>
                        </div>
                      </div>
                    </SpotlightCard>
                  </Link>
                </StaggerItem>
              ))}
            </StaggerGroup>

            <ExperiencePlaybookSection />
          </>
        ) : null}

        {/* Tab 2: Certificaciones y Formación con documentos reales */}
        {activeTab === "certifications" ? (
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {education.map((item) => (
              <SpotlightCard key={item.id} className="flex h-full flex-col p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E7E2D8] bg-[#FBF8F3] text-amber-700 dark:border-violet-400/25 dark:bg-[#0B0D1A] dark:text-violet-300">
                    <Award size={18} />
                  </div>
                  <span className="rounded-full border border-[#E7E2D8] bg-[#FBF8F3] px-2.5 py-0.5 font-mono text-[10px] font-medium text-stone-600 dark:border-violet-400/20 dark:bg-[#0B0D1A] dark:text-violet-200">
                    {item.period}
                  </span>
                </div>

                {item.credentialImageSrc ? (
                  <button
                    type="button"
                    onClick={() =>
                      setActiveCredential({
                        title: item.title,
                        organization: item.organization,
                        period: item.period,
                        imageSrc: item.credentialImageSrc!,
                      })
                    }
                    className="group/img relative mt-3.5 aspect-[16/10] w-full cursor-pointer overflow-hidden rounded-xl border border-[#E7E2D8] bg-[#FBF8F3] dark:border-violet-400/20 dark:bg-[#0B0D1A]"
                  >
                    <Image
                      src={item.credentialImageSrc}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover object-top transition-transform duration-300 group-hover/img:scale-[1.03]"
                    />
                    <span className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-1.5 bg-stone-900/75 py-1.5 font-mono text-[11px] font-semibold text-white backdrop-blur-xs transition-opacity">
                      <Eye size={12} />
                      <span>{item.credentialLabel}</span>
                    </span>
                  </button>
                ) : null}

                <h2 className="mt-3.5 text-base font-bold text-stone-900 dark:text-violet-50">
                  {item.title}
                </h2>
                <p className="mt-0.5 text-xs font-semibold text-amber-700 dark:text-violet-300">
                  {item.organization}
                </p>
                <p className="mt-2 flex-1 text-xs leading-relaxed text-stone-600 dark:text-slate-300">
                  {item.description}
                </p>

                <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-[#E7E2D8] pt-3 dark:border-violet-400/15">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                    <CheckCircle2 size={13} />
                    <span>{isEn ? "Verified" : "Verificada"}</span>
                  </span>

                  {item.credentialImageSrc ? (
                    <button
                      type="button"
                      onClick={() =>
                        setActiveCredential({
                          title: item.title,
                          organization: item.organization,
                          period: item.period,
                          imageSrc: item.credentialImageSrc!,
                        })
                      }
                      className="cursor-pointer font-mono text-[11px] font-semibold text-amber-700 hover:underline dark:text-violet-300"
                    >
                      {item.credentialLabel} →
                    </button>
                  ) : null}
                </div>
              </SpotlightCard>
            ))}
          </div>
        ) : null}

        {/* Tab 3: Tech Stack interactivo */}
        {activeTab === "stack" ? <TechStackShowcase /> : null}
      </div>

      {/* Lightbox Modal para Constancia & Diploma */}
      <AnimatePresence>
        {activeCredential ? (
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setActiveCredential(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/75 p-4 backdrop-blur-sm"
          >
            <m.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-[#E7E2D8] bg-[#FBF8F3] p-4 shadow-2xl dark:border-violet-400/30 dark:bg-[#121528]"
            >
              <div className="flex items-start justify-between gap-3 pb-3">
                <div>
                  <h3 className="text-sm font-bold text-stone-900 sm:text-base dark:text-violet-50">
                    {activeCredential.title}
                  </h3>
                  <p className="font-mono text-[11px] text-amber-700 dark:text-violet-300">
                    {activeCredential.organization} · {activeCredential.period}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveCredential(null)}
                  aria-label="Cerrar documento"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#E7E2D8] bg-white text-stone-700 transition-colors hover:bg-stone-100 dark:border-violet-400/20 dark:bg-[#0B0D1A] dark:text-violet-100"
                >
                  <X size={15} />
                </button>
              </div>

              <div className="relative aspect-[3/4] max-h-[72vh] w-full overflow-hidden rounded-xl border border-[#E7E2D8] bg-white dark:border-violet-400/20">
                <Image
                  src={activeCredential.imageSrc}
                  alt={activeCredential.title}
                  fill
                  sizes="(max-width: 768px) 95vw, 640px"
                  className="object-contain"
                />
              </div>
            </m.div>
          </m.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
