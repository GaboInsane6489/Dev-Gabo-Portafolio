"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, m } from "framer-motion";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowLeftRight,
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Gauge,
  Layers,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
  Wrench,
} from "lucide-react";
import { useLocale } from "@/shared/contexts/LocaleContext";
import { useTheme } from "@/shared/contexts/ThemeContext";
import {
  EASE_OUT_EXPO,
  Reveal,
  SpotlightCard,
} from "@/shared/motion/MotionPrimitives";
import type { IssueCategory } from "@/shared/types/portfolio";
import { TechBadge } from "@/shared/ui/TechBadge";
import { EXPERIENCE_PROJECTS } from "./data";

type CategoryFilter = "all" | IssueCategory;

interface ExperienceDetailClientProps {
  slug: string;
}

export function ExperienceDetailClient({ slug }: ExperienceDetailClientProps) {
  const { locale } = useLocale();
  const { theme } = useTheme();
  const isNight = theme === "dark";
  const isEn = locale === "en";

  const items = EXPERIENCE_PROJECTS[locale];
  const currentIndex = Math.max(
    0,
    items.findIndex((item) => item.id === slug)
  );
  const project = items[currentIndex] ?? items[0]!;
  const prevProject = items[(currentIndex - 1 + items.length) % items.length]!;
  const nextProject = items[(currentIndex + 1) % items.length]!;

  const { caseStudy } = project;
  const flowNodes = caseStudy.architectureFlow;
  const resolutions = caseStudy.resolutions;
  const hasCatalog = resolutions.length > 4;

  // Pick 4 diverse flagship highlights (or all resolutions when <= 4)
  const flagshipResolutions = useMemo(() => {
    if (!hasCatalog) return resolutions;
    const picked: typeof resolutions = [];
    const seenCategories = new Set<string>();
    for (const r of resolutions) {
      const cat = r.category ?? "other";
      if (!seenCategories.has(cat)) {
        seenCategories.add(cat);
        picked.push(r);
      }
      if (picked.length === 4) break;
    }
    return picked;
  }, [hasCatalog, resolutions]);

  const [selectedNodeIdx, setSelectedNodeIdx] = useState<number>(0);
  const [isCatalogOpen, setIsCatalogOpen] = useState<boolean>(false);
  const [issueFilter, setIssueFilter] = useState<CategoryFilter>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [expandedIssueId, setExpandedIssueId] = useState<string | null>(null);

  const activeNode = flowNodes[selectedNodeIdx] ?? flowNodes[0]!;
  const hasCategories = resolutions.some((r) => Boolean(r.category));

  const filteredCatalog = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return resolutions.filter((item) => {
      const matchesCategory =
        issueFilter === "all" || !hasCategories || item.category === issueFilter;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.tag.toLowerCase().includes(q) ||
        item.fix.toLowerCase().includes(q) ||
        item.outcome.toLowerCase().includes(q)
      );
    });
  }, [resolutions, issueFilter, hasCategories, searchQuery]);

  const categoryTabs: { id: CategoryFilter; label: string }[] = [
    { id: "all", label: `${isEn ? "All" : "Todas"} (${resolutions.length})` },
    { id: "sse", label: "SSE Real-Time" },
    { id: "security", label: isEn ? "Security" : "Seguridad" },
    { id: "hasura", label: "Hasura SPs" },
    { id: "algorithms", label: isEn ? "Algorithms" : "Algoritmos" },
    { id: "ui-infra", label: "UI & Infra" },
  ];

  const anchorLinks = [
    { href: "#historia", label: isEn ? "Story" : "Historia" },
    { href: "#arquitectura", label: isEn ? "Architecture" : "Arquitectura" },
    { href: "#comparativa", label: isEn ? "Before → After" : "Antes → Después" },
    { href: "#resoluciones", label: isEn ? "Highlights" : "Logros" },
  ];

  return (
    <article className="pb-16 pt-20 sm:pb-20 sm:pt-24">
      <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6">
        {/* Top Navigation Bar: Back + Quick Anchors + Prev/Next */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/experiencia"
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#E7E2D8] bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-stone-700 transition-colors duration-150 hover:border-amber-600 hover:text-stone-950 dark:border-violet-400/20 dark:bg-[#121528]/90 dark:text-violet-100 dark:hover:border-violet-400"
          >
            <ArrowLeft size={13} />
            <span>{isEn ? "Back to Experience" : "Volver a Experiencia"}</span>
          </Link>

          <nav
            aria-label={isEn ? "Case study sections" : "Secciones del caso"}
            className="hidden items-center gap-1 rounded-full border border-[#E7E2D8] bg-white/80 p-1 md:inline-flex dark:border-violet-400/20 dark:bg-[#121528]/80"
          >
            {anchorLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full px-3 py-1 font-mono text-[11px] font-medium text-stone-600 transition-colors duration-150 hover:bg-[#FBF8F3] hover:text-stone-950 dark:text-slate-300 dark:hover:bg-[#0B0D1A] dark:hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href={`/experiencia/${prevProject.id}`}
              className="inline-flex min-h-[36px] items-center gap-1 rounded-full border border-[#E7E2D8] bg-white/85 px-3 py-1.5 text-[11px] font-medium text-stone-600 transition-colors duration-150 hover:border-amber-600 hover:text-stone-950 dark:border-violet-400/20 dark:bg-[#121528]/85 dark:text-slate-300 dark:hover:border-violet-400 dark:hover:text-white"
            >
              <ChevronLeft size={13} />
              <span className="hidden sm:inline">
                {prevProject.title.split(" ")[0]}
              </span>
              <span className="sm:hidden">{isEn ? "Prev" : "Ant."}</span>
            </Link>
            <Link
              href={`/experiencia/${nextProject.id}`}
              className="inline-flex min-h-[36px] items-center gap-1 rounded-full border border-[#E7E2D8] bg-white/85 px-3 py-1.5 text-[11px] font-medium text-stone-600 transition-colors duration-150 hover:border-amber-600 hover:text-stone-950 dark:border-violet-400/20 dark:bg-[#121528]/85 dark:text-slate-300 dark:hover:border-violet-400 dark:hover:text-white"
            >
              <span className="hidden sm:inline">
                {nextProject.title.split(" ")[0]}
              </span>
              <span className="sm:hidden">{isEn ? "Next" : "Sig."}</span>
              <ChevronRight size={13} />
            </Link>
          </div>
        </div>

        {/* BLOCK 1: Editorial Hero + Project Dossier + Impact Metrics */}
        <Reveal>
          <div className="overflow-hidden rounded-3xl border border-[#E7E2D8] bg-white/95 shadow-[0_20px_50px_-30px_rgba(28,25,23,0.16)] backdrop-blur-xs dark:border-violet-400/20 dark:bg-[#121528]/90 dark:shadow-[0_20px_55px_-28px_rgba(139,92,246,0.22)]">
            <div className="grid gap-6 p-5 sm:p-7 lg:grid-cols-12 lg:items-center">
              <div className="space-y-4 lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-[#E7E2D8] bg-[#FBF8F3] px-3 py-1 font-mono text-[11px] font-semibold text-amber-800 dark:border-violet-400/25 dark:bg-[#0B0D1A] dark:text-violet-300">
                    {project.badge}
                  </span>
                  <span className="font-mono text-xs text-stone-500 dark:text-slate-400">
                    {project.subtitle}
                  </span>
                </div>

                <div>
                  <h1 className="text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl dark:text-violet-50">
                    {project.title}
                  </h1>
                  <p className="mt-2.5 text-sm leading-relaxed text-stone-600 sm:text-base dark:text-slate-300">
                    {caseStudy.productOverview}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.tags.map((tag) => (
                    <TechBadge key={tag} label={tag} variant="compact" />
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#E7E2D8] bg-[#FBF8F3] dark:border-violet-400/25 dark:bg-[#0B0D1A]">
                  <Image
                    src={project.imageSrc}
                    alt={project.imageAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 440px"
                    className="object-cover"
                  />
                  {project.imageNightSrc ? (
                    <Image
                      src={project.imageNightSrc}
                      alt=""
                      aria-hidden="true"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 440px"
                      className={`object-cover transition-opacity duration-500 ${
                        isNight ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  ) : null}
                </div>
              </div>
            </div>

            {/* 3-Column Project Dossier Bar */}
            <div className="grid gap-3 border-t border-[#E7E2D8] bg-[#FBF8F3]/75 px-5 py-4 sm:grid-cols-3 sm:px-7 dark:border-violet-400/15 dark:bg-[#0B0D1A]/75">
              <div className="flex items-start gap-2.5">
                <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#E7E2D8] bg-white text-amber-700 dark:border-violet-400/20 dark:bg-[#121528] dark:text-violet-300">
                  <Briefcase size={13} />
                </span>
                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-stone-400 dark:text-slate-500">
                    {isEn ? "My Role" : "Mi Rol"}
                  </p>
                  <p className="text-xs font-bold text-stone-900 sm:text-sm dark:text-violet-50">
                    {caseStudy.role}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#E7E2D8] bg-white text-amber-700 dark:border-violet-400/20 dark:bg-[#121528] dark:text-violet-300">
                  <Users size={13} />
                </span>
                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-stone-400 dark:text-slate-500">
                    {isEn ? "Team Setup" : "Estructura"}
                  </p>
                  <p className="text-xs font-bold text-stone-900 sm:text-sm dark:text-violet-50">
                    {caseStudy.team}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#E7E2D8] bg-white text-amber-700 dark:border-violet-400/20 dark:bg-[#121528] dark:text-violet-300">
                  <Gauge size={13} />
                </span>
                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-stone-400 dark:text-slate-500">
                    {isEn ? "Scale & Scope" : "Escala"}
                  </p>
                  <p className="text-xs font-bold text-stone-900 sm:text-sm dark:text-violet-50">
                    {caseStudy.scale}
                  </p>
                </div>
              </div>
            </div>

            {/* 4 Headline Impact Metrics */}
            <div className="grid grid-cols-2 border-t border-[#E7E2D8] sm:grid-cols-4 dark:border-violet-400/15">
              {caseStudy.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="border-r border-b border-[#E7E2D8]/80 px-5 py-4 last:border-r-0 sm:border-b-0 dark:border-violet-400/15"
                >
                  <p className="font-mono text-xl font-bold tracking-tight text-amber-700 sm:text-2xl dark:text-violet-300">
                    {metric.value}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-stone-500 dark:text-slate-400">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* BLOCK 2: The Story — Problem vs Solution & Verified Impact */}
        <section id="historia" className="scroll-mt-24 space-y-4">
          <Reveal>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-amber-700 dark:text-violet-300">
              {isEn ? "01 · Context & Execution" : "01 · Contexto y Ejecución"}
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl dark:text-violet-50">
              {isEn
                ? "What was broken & what I built"
                : "Qué estaba fallando y qué construí"}
            </h2>
          </Reveal>

          <div className="grid gap-5 lg:grid-cols-12">
            {/* Left: The Problem */}
            <SpotlightCard className="flex flex-col justify-between p-6 lg:col-span-5">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-rose-500/25 bg-rose-500/[0.06] px-3 py-1 font-mono text-[11px] font-semibold text-rose-700 dark:text-rose-300">
                  <AlertTriangle size={13} />
                  <span>{isEn ? "The Challenge" : "El Reto Real"}</span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-stone-700 sm:text-[15px] dark:text-slate-200">
                  {caseStudy.challenge}
                </p>
              </div>

              <div className="mt-6 border-t border-[#E7E2D8] pt-4 dark:border-violet-400/15">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                  {isEn ? "Verified Outcomes" : "Resultados Verificables"}
                </p>
                <ul className="mt-3 space-y-2.5">
                  {caseStudy.impact.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-stone-700 sm:text-sm dark:text-slate-200"
                    >
                      <CheckCircle2
                        size={15}
                        className="mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-400"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </SpotlightCard>

            {/* Right: Key Deliverables Owned */}
            <SpotlightCard className="p-6 lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-600/25 bg-amber-600/[0.06] px-3 py-1 font-mono text-[11px] font-semibold text-amber-800 dark:border-violet-400/30 dark:bg-violet-400/10 dark:text-violet-200">
                <ShieldCheck size={13} />
                <span>
                  {isEn
                    ? "What I Owned & Shipped"
                    : "Lo que Lideré y Entregué"}
                </span>
              </div>

              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {caseStudy.architecture.map((item, idx) => (
                  <li
                    key={item}
                    className="flex flex-col justify-between rounded-2xl border border-[#E7E2D8] bg-[#FBF8F3]/80 p-4 dark:border-violet-400/15 dark:bg-[#0B0D1A]/80"
                  >
                    <span className="font-mono text-[10px] font-bold text-amber-700 dark:text-violet-300">
                      0{idx + 1}
                    </span>
                    <p className="mt-2 text-xs leading-relaxed text-stone-700 sm:text-sm dark:text-slate-200">
                      {item}
                    </p>
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </div>
        </section>

        {/* BLOCK 3: Connected Visual Architecture Flow with Ownership Highlight */}
        <section id="arquitectura" className="scroll-mt-24 space-y-4">
          <Reveal className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-amber-700 dark:text-violet-300">
                {isEn ? "02 · System Architecture" : "02 · Arquitectura del Sistema"}
              </p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl dark:text-violet-50">
                {isEn
                  ? "How the layers connect (and where my code lives)"
                  : "Cómo se conectan las capas (y dónde vive mi código)"}
              </h2>
            </div>

            <div className="inline-flex items-center gap-2 font-mono text-[11px] text-stone-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-700/10 px-2.5 py-0.5 font-semibold text-amber-800 dark:bg-violet-400/15 dark:text-violet-200">
                <Sparkles size={11} />
                <span>{isEn ? "My Ownership" : "Mi Capa"}</span>
              </span>
              <span>
                {isEn ? "Click any node to inspect" : "Toca una capa para ver detalle"}
              </span>
            </div>
          </Reveal>

          <div className="rounded-3xl border border-[#E7E2D8] bg-white/90 p-5 sm:p-6 dark:border-violet-400/20 dark:bg-[#121528]/85">
            <div className="grid gap-3 md:grid-cols-12">
              {flowNodes.map((node, index) => {
                const isSelected = index === selectedNodeIdx;
                const colSpan =
                  flowNodes.length === 3 ? "md:col-span-4" : "md:col-span-3";
                return (
                  <div
                    key={node.label}
                    className={`relative flex items-stretch ${colSpan}`}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedNodeIdx(index)}
                      onMouseEnter={() => setSelectedNodeIdx(index)}
                      className={`group flex w-full cursor-pointer flex-col justify-between rounded-2xl border p-4 text-left transition-all duration-150 ease-out ${
                        isSelected
                          ? "border-amber-600 bg-amber-50/75 shadow-xs dark:border-violet-300 dark:bg-violet-500/15"
                          : "border-[#E7E2D8] bg-[#FBF8F3]/70 hover:border-amber-600/50 dark:border-violet-400/15 dark:bg-[#0B0D1A]/75 dark:hover:border-violet-400/45"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] font-bold text-stone-400 dark:text-slate-500">
                          0{index + 1} · {node.layerTag}
                        </span>
                        {node.ownership ? (
                          <span className="rounded-full bg-amber-700/10 px-2 py-0.5 font-mono text-[9px] font-bold uppercase text-amber-800 dark:bg-violet-400/20 dark:text-violet-200">
                            {isEn ? "Owned" : "Mi Capa"}
                          </span>
                        ) : null}
                      </div>

                      <p className="mt-3 text-sm font-bold text-stone-900 dark:text-violet-50">
                        {node.label}
                      </p>
                    </button>

                    {/* Connector Arrow between nodes on desktop */}
                    {index < flowNodes.length - 1 ? (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-2.5 top-1/2 z-10 hidden h-5 w-5 -translate-y-1/2 items-center justify-center rounded-full border border-[#E7E2D8] bg-white text-amber-700 shadow-2xs md:inline-flex dark:border-violet-400/30 dark:bg-[#121528] dark:text-violet-300"
                      >
                        <ArrowRight size={11} />
                      </span>
                    ) : null}
                  </div>
                );
              })}
            </div>

            {/* Active Layer Inspector */}
            <AnimatePresence mode="wait">
              <m.div
                key={activeNode.label}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.15, ease: EASE_OUT_EXPO }}
                className="mt-4 flex flex-col justify-between gap-3 rounded-2xl border border-[#E7E2D8] bg-[#FBF8F3] p-4 sm:flex-row sm:items-center dark:border-violet-400/20 dark:bg-[#0B0D1A]"
              >
                <div className="flex items-start gap-3">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#E7E2D8] bg-white text-amber-700 dark:border-violet-400/25 dark:bg-[#121528] dark:text-violet-300">
                    <Cpu size={16} />
                  </span>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-sm font-bold text-stone-900 dark:text-violet-50">
                        {activeNode.label}
                      </p>
                      {activeNode.ownership ? (
                        <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-700 dark:text-emerald-300">
                          {isEn ? "Direct Ownership" : "Responsabilidad Directa"}
                        </span>
                      ) : (
                        <span className="rounded-full bg-stone-500/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-stone-600 dark:text-slate-400">
                          {isEn ? "Team Integration" : "Integración en Equipo"}
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-stone-600 sm:text-sm dark:text-slate-300">
                      {activeNode.detail}
                    </p>
                  </div>
                </div>
              </m.div>
            </AnimatePresence>
          </div>
        </section>

        {/* BLOCK 4: Side-by-Side Before → After Engineering Benchmarks */}
        <section id="comparativa" className="scroll-mt-24 space-y-4">
          <Reveal>
            <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-widest text-amber-700 dark:text-violet-300">
              <ArrowLeftRight size={13} />
              <span>
                {isEn
                  ? "03 · Measurable Transformation"
                  : "03 · Transformación Medible"}
              </span>
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl dark:text-violet-50">
              {isEn ? "Before → After in Production" : "Antes → Después en Producción"}
            </h2>
          </Reveal>

          <div className="grid gap-4 lg:grid-cols-2">
            {caseStudy.benchmarks.map((item) => (
              <SpotlightCard key={item.id} className="p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E7E2D8] pb-3 dark:border-violet-400/15">
                  <h3 className="text-sm font-bold text-stone-900 sm:text-base dark:text-violet-50">
                    {item.title}
                  </h3>
                  <span className="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                    {item.deltaBadge}
                  </span>
                </div>

                <div className="mt-3.5 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-rose-500/20 bg-rose-500/[0.04] p-3.5">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-rose-700 dark:text-rose-300">
                      {isEn ? "Before" : "Antes"}
                    </p>
                    <p className="mt-1 text-xs font-bold text-stone-900 dark:text-rose-100">
                      {item.beforeHeadline}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-stone-600 dark:text-slate-300">
                      {item.beforeDetail}
                    </p>
                  </div>

                  <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/[0.05] p-3.5">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                      {isEn ? "After" : "Después"}
                    </p>
                    <p className="mt-1 text-xs font-bold text-stone-900 dark:text-emerald-100">
                      {item.afterHeadline}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-stone-600 dark:text-slate-300">
                      {item.afterDetail}
                    </p>
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </section>

        {/* BLOCK 5: Flagship Highlights + Collapsible Searchable Technical Catalog */}
        <section id="resoluciones" className="scroll-mt-24 space-y-5">
          <Reveal className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-widest text-amber-700 dark:text-violet-300">
                <Wrench size={13} />
                <span>
                  {isEn ? "04 · Engineering Deep Dives" : "04 · Retos Estrella"}
                </span>
              </p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl dark:text-violet-50">
                {isEn
                  ? "Key problems solved in production"
                  : "Problemas clave resueltos en producción"}
              </h2>
            </div>

            {hasCatalog ? (
              <span className="font-mono text-xs text-stone-500 dark:text-slate-400">
                {isEn
                  ? `Showing 4 highlights of ${resolutions.length} documented resolutions`
                  : `Mostrando 4 destacados de ${resolutions.length} resoluciones`}
              </span>
            ) : null}
          </Reveal>

          {/* Flagship Cards (3 or 4 clean, scannable cards) */}
          <div className="grid gap-4 md:grid-cols-2">
            {flagshipResolutions.map((issue) => (
              <SpotlightCard key={issue.id} className="flex flex-col justify-between p-5">
                <div>
                  <span className="inline-block rounded-full border border-[#E7E2D8] bg-[#FBF8F3] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-amber-800 dark:border-violet-400/25 dark:bg-[#0B0D1A] dark:text-violet-300">
                    {issue.tag}
                  </span>
                  <h3 className="mt-2.5 text-base font-bold text-stone-900 dark:text-violet-50">
                    {issue.title}
                  </h3>

                  <div className="mt-3 space-y-2.5 text-xs leading-relaxed sm:text-sm">
                    <p className="text-stone-600 dark:text-slate-300">
                      <span className="font-semibold text-rose-700 dark:text-rose-300">
                        {isEn ? "Problem: " : "Reto: "}
                      </span>
                      {issue.symptom}
                    </p>
                    <p className="text-stone-700 dark:text-slate-200">
                      <span className="font-semibold text-sky-700 dark:text-sky-300">
                        {isEn ? "Fix: " : "Solución: "}
                      </span>
                      {issue.fix}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-start gap-2 rounded-xl border border-emerald-500/25 bg-emerald-500/[0.06] px-3.5 py-2.5">
                  <CheckCircle2
                    size={14}
                    className="mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-400"
                  />
                  <p className="text-xs font-semibold text-stone-800 dark:text-emerald-100">
                    {issue.outcome}
                  </p>
                </div>
              </SpotlightCard>
            ))}
          </div>

          {/* Collapsible Full Catalog Explorer (only when > 4 resolutions, e.g. PINAX 42 issues) */}
          {hasCatalog ? (
            <div className="overflow-hidden rounded-3xl border border-[#E7E2D8] bg-white/90 dark:border-violet-400/20 dark:bg-[#121528]/85">
              <button
                type="button"
                onClick={() => setIsCatalogOpen((prev) => !prev)}
                aria-expanded={isCatalogOpen}
                className="flex w-full cursor-pointer items-center justify-between gap-3 px-5 py-4 text-left transition-colors duration-150 hover:bg-[#FBF8F3]/80 sm:px-6 dark:hover:bg-[#161A33]"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#E7E2D8] bg-[#FBF8F3] text-amber-700 dark:border-violet-400/25 dark:bg-[#0B0D1A] dark:text-violet-300">
                    <Layers size={16} />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-stone-900 sm:text-base dark:text-violet-50">
                      {isEn
                        ? `Explore full technical log (${resolutions.length} production resolutions)`
                        : `Explorar catálogo técnico completo (${resolutions.length} resoluciones en producción)`}
                    </p>
                    <p className="text-xs text-stone-500 dark:text-slate-400">
                      {isEn
                        ? "Filter by engineering area or search by keyword (sanitized for confidentiality)"
                        : "Filtra por área de ingeniería o busca por palabra clave (sanitizado sin secretos)"}
                    </p>
                  </div>
                </div>

                <ChevronDown
                  size={18}
                  className={`shrink-0 text-stone-500 transition-transform duration-200 dark:text-violet-300 ${
                    isCatalogOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence initial={false}>
                {isCatalogOpen ? (
                  <m.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                    className="overflow-hidden border-t border-[#E7E2D8] dark:border-violet-400/15"
                  >
                    <div className="space-y-4 p-5 sm:p-6">
                      {/* Search + Category Pills */}
                      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                        {hasCategories ? (
                          <div className="flex flex-wrap gap-1.5">
                            {categoryTabs.map((cat) => {
                              const isActive = issueFilter === cat.id;
                              return (
                                <button
                                  key={cat.id}
                                  type="button"
                                  onClick={() => setIssueFilter(cat.id)}
                                  className={`cursor-pointer rounded-full px-3 py-1 font-mono text-[11px] font-semibold transition-colors duration-150 ${
                                    isActive
                                      ? "bg-stone-900 text-white dark:bg-violet-300 dark:text-[#0B0D1A]"
                                      : "border border-[#E7E2D8] bg-[#FBF8F3] text-stone-600 hover:border-amber-600 dark:border-violet-400/20 dark:bg-[#0B0D1A] dark:text-slate-300"
                                  }`}
                                >
                                  {cat.label}
                                </button>
                              );
                            })}
                          </div>
                        ) : null}

                        <div className="relative w-full md:w-64">
                          <Search
                            size={14}
                            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 dark:text-slate-500"
                          />
                          <input
                            type="search"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder={
                              isEn ? "Search SSE, HMAC, Hasura..." : "Buscar SSE, HMAC, Hasura..."
                            }
                            className="w-full rounded-xl border border-[#E7E2D8] bg-[#FBF8F3] py-1.5 pl-9 pr-3 text-xs text-stone-800 placeholder:text-stone-400 focus:border-amber-600 focus:outline-none dark:border-violet-400/20 dark:bg-[#0B0D1A] dark:text-violet-100 dark:placeholder:text-slate-500 dark:focus:border-violet-400"
                          />
                        </div>
                      </div>

                      {/* Clean Accordion List */}
                      <div className="divide-y divide-[#E7E2D8] overflow-hidden rounded-2xl border border-[#E7E2D8] dark:divide-violet-400/15 dark:border-violet-400/15">
                        {filteredCatalog.length === 0 ? (
                          <p className="p-5 text-center text-xs text-stone-500 dark:text-slate-400">
                            {isEn
                              ? "No matching resolutions found."
                              : "No se encontraron resoluciones con ese filtro."}
                          </p>
                        ) : (
                          filteredCatalog.map((issue) => {
                            const isOpen = expandedIssueId === issue.id;
                            return (
                              <div
                                key={issue.id}
                                className="bg-white/70 dark:bg-[#0B0D1A]/60"
                              >
                                <button
                                  type="button"
                                  onClick={() =>
                                    setExpandedIssueId(isOpen ? null : issue.id)
                                  }
                                  aria-expanded={isOpen}
                                  className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left transition-colors duration-150 hover:bg-[#FBF8F3] dark:hover:bg-[#121528]"
                                >
                                  <div className="flex flex-wrap items-center gap-2">
                                    <span className="rounded-md bg-[#FBF8F3] px-2 py-0.5 font-mono text-[10px] font-semibold text-amber-800 dark:bg-[#121528] dark:text-violet-300">
                                      {issue.tag}
                                    </span>
                                    <span className="text-xs font-bold text-stone-900 sm:text-sm dark:text-violet-50">
                                      {issue.title}
                                    </span>
                                  </div>
                                  <ChevronDown
                                    size={15}
                                    className={`shrink-0 text-stone-400 transition-transform duration-150 ${
                                      isOpen ? "rotate-180 text-amber-700 dark:text-violet-300" : ""
                                    }`}
                                  />
                                </button>

                                {isOpen ? (
                                  <div className="grid gap-3 border-t border-[#E7E2D8]/70 bg-[#FBF8F3]/60 px-4 py-3.5 text-xs sm:grid-cols-2 dark:border-violet-400/10 dark:bg-[#121528]/60">
                                    <div>
                                      <p className="font-mono text-[10px] font-bold uppercase text-rose-700 dark:text-rose-300">
                                        {isEn ? "Symptom" : "Síntoma"}
                                      </p>
                                      <p className="mt-1 leading-relaxed text-stone-600 dark:text-slate-300">
                                        {issue.symptom}
                                      </p>
                                    </div>
                                    <div>
                                      <p className="font-mono text-[10px] font-bold uppercase text-amber-700 dark:text-amber-300">
                                        {isEn ? "Root Cause" : "Causa Raíz"}
                                      </p>
                                      <p className="mt-1 leading-relaxed text-stone-600 dark:text-slate-300">
                                        {issue.rootCause}
                                      </p>
                                    </div>
                                    <div>
                                      <p className="font-mono text-[10px] font-bold uppercase text-sky-700 dark:text-sky-300">
                                        {isEn ? "Engineering Fix" : "Solución"}
                                      </p>
                                      <p className="mt-1 leading-relaxed text-stone-700 dark:text-slate-200">
                                        {issue.fix}
                                      </p>
                                    </div>
                                    <div>
                                      <p className="font-mono text-[10px] font-bold uppercase text-emerald-700 dark:text-emerald-400">
                                        {isEn ? "Outcome" : "Resultado"}
                                      </p>
                                      <p className="mt-1 font-medium leading-relaxed text-stone-800 dark:text-emerald-100">
                                        {issue.outcome}
                                      </p>
                                    </div>
                                  </div>
                                ) : null}
                              </div>
                            );
                          })
                        )}
                      </div>
                    </div>
                  </m.div>
                ) : null}
              </AnimatePresence>
            </div>
          ) : null}
        </section>

        {/* BLOCK 6: Editorial Footer — Contextual CTA + Next Case Study Preview */}
        <Reveal>
          <div className="grid gap-5 lg:grid-cols-12">
            {/* Contextual CTA */}
            <div className="flex flex-col justify-between rounded-3xl border border-[#E7E2D8] bg-white/90 p-6 lg:col-span-5 dark:border-violet-400/20 dark:bg-[#121528]/90">
              <div className="space-y-2">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                  {isEn ? "Ready to ship" : "Disponible para sumar"}
                </p>
                <h2 className="text-xl font-bold tracking-tight text-stone-900 dark:text-violet-50">
                  {isEn
                    ? "Facing a similar engineering challenge?"
                    : "¿Tienes un reto técnico similar en tu equipo?"}
                </h2>
                <p className="text-xs leading-relaxed text-stone-600 sm:text-sm dark:text-slate-300">
                  {isEn
                    ? "Tell me about your stack and goals via Smart Brief—I respond directly."
                    : "Cuéntame tu contexto y stack en el Smart Brief y lo revisamos juntos."}
                </p>
              </div>

              <div className="mt-5">
                <Link
                  href="/servicios"
                  className="group inline-flex items-center gap-2 rounded-xl bg-stone-900 px-4 py-2.5 text-xs font-semibold text-white transition-all duration-150 ease-out hover:-translate-y-0.5 hover:bg-stone-800 sm:text-sm dark:bg-violet-400 dark:text-[#0B0D1A] dark:hover:bg-violet-300"
                >
                  <span>{isEn ? "Start a Smart Brief" : "Armar Smart Brief"}</span>
                  <ArrowRight
                    size={14}
                    className="transition-transform duration-150 group-hover:translate-x-0.5"
                  />
                </Link>
              </div>
            </div>

            {/* Visual Next Case Study Card */}
            <Link
              href={`/experiencia/${nextProject.id}`}
              className="group block rounded-3xl focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 lg:col-span-7 dark:focus-visible:ring-violet-400"
            >
              <SpotlightCard className="grid h-full items-center gap-4 p-5 transition-all duration-150 ease-out group-hover:-translate-y-0.5 sm:grid-cols-12">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#E7E2D8] bg-[#FBF8F3] sm:col-span-5 dark:border-violet-400/20 dark:bg-[#0B0D1A]">
                  <Image
                    src={nextProject.imageSrc}
                    alt={nextProject.imageAlt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 640px) 100vw, 240px"
                    className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
                  />
                  {nextProject.imageNightSrc ? (
                    <Image
                      src={nextProject.imageNightSrc}
                      alt=""
                      aria-hidden="true"
                      fill
                      loading="lazy"
                      sizes="(max-width: 640px) 100vw, 240px"
                      className={`object-cover transition-[opacity,transform] duration-500 ease-out group-hover:scale-[1.04] ${
                        isNight ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  ) : null}
                </div>

                <div className="flex flex-col justify-between sm:col-span-7">
                  <div>
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-amber-700 dark:text-violet-300">
                      {isEn ? "Next Case Study" : "Siguiente Caso de Estudio"}
                    </p>
                    <h3 className="mt-1 text-lg font-bold tracking-tight text-stone-900 dark:text-violet-50">
                      {nextProject.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-stone-600 dark:text-slate-300">
                      {nextProject.caseStudy.productOverview}
                    </p>
                  </div>

                  <div className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-amber-800 dark:text-violet-300">
                    <span>{isEn ? "Read case study" : "Leer caso de estudio"}</span>
                    <ArrowUpRight
                      size={14}
                      className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </div>
                </div>
              </SpotlightCard>
            </Link>
          </div>
        </Reveal>
      </div>
    </article>
  );
}
