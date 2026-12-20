"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, m } from "framer-motion";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowLeftRight,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Layers,
  ShieldCheck,
  Target,
  Wrench,
} from "lucide-react";
import { useLocale } from "@/shared/contexts/LocaleContext";
import { useTheme } from "@/shared/contexts/ThemeContext";
import { EASE_OUT_EXPO } from "@/shared/motion/MotionPrimitives";
import type { IssueCategory, Locale } from "@/shared/types/portfolio";
import { TechBadge } from "@/shared/ui/TechBadge";
import { EXPERIENCE_PROJECTS } from "./data";

type DetailTab = "impact" | "issues" | "architecture";
type CategoryFilter = "all" | IssueCategory;
type BenchmarkView = "before" | "after";

interface BenchmarkCardItem {
  id: string;
  title: string;
  deltaBadge: string;
  beforeHeadline: string;
  beforeDetail: string;
  afterHeadline: string;
  afterDetail: string;
}

const PINAX_BENCHMARKS: Record<Locale, BenchmarkCardItem[]> = {
  es: [
    {
      id: "monolith",
      title: "Monolith 1,784 → 692L",
      deltaBadge: "-61% LOC · SRP",
      beforeHeadline: "God File de 1,784 líneas acoplado",
      beforeDetail:
        "Hidratación, estado de pestañas, eventos imperativos y renderizado mezclados en un solo archivo imposible de iterar sin regresiones.",
      afterHeadline: "Arquitectura modular de 692 líneas",
      afterDetail:
        "Hooks de hidratación dedicados, Context API de dominio y adaptadores por sector con responsabilidad única y cero prop drilling.",
    },
    {
      id: "complexity",
      title: "O(N²) → Map + FNV-1a",
      deltaBadge: "O(N) · 0 colisiones",
      beforeHeadline: "Búsquedas cuadráticas y caché frágil",
      beforeDetail:
        "Iteraciones anidadas por fila en matrices financieras y claves de caché sin hash de valores que provocaban colisiones entre reportes.",
      afterHeadline: "Indexación Map O(N) + Hash FNV-1a",
      afterDetail:
        "Lookups instantáneos en tiempo lineal, caché determinista por contenido FNV-1a y preservación exacta de ceros numéricos.",
    },
    {
      id: "hasura",
      title: "Raw SQL → 15/15 Hasura SPs",
      deltaBadge: "15/15 Certificados",
      beforeHeadline: "55 consultas SQL directas dispersas",
      beforeDetail:
        "Acceso a PostgreSQL duplicado en múltiples Route Handlers con fallbacks legacy, riesgo de inconsistencias y alto costo de mantenimiento.",
      afterHeadline: "Capa Hasura-First con 15 Stored Procedures",
      afterDetail:
        "15/15 SPs certificados E2E con autenticación M2M RS256, vistas JSONB para +140 columnas y 0 llamadas residuales a fallback.",
    },
    {
      id: "sse",
      title: "SSE 524/QUIC → Dual Tunnel",
      deltaBadge: "0 F5 · HTTP/3",
      beforeHeadline: "Cortes 524/QUIC y race conditions",
      beforeDetail:
        "Streams caídos tras proxy HTTP/3 en procesos largos de IA (>5 min), pérdidas en HMR y eventos <1s pisando pestañas abiertas.",
      afterHeadline: "Túnel Dual + Keep-Alive 15s + Cola Serializada",
      afterDetail:
        "Registro multi-suscriptor en memoria (jobId + UUID), latidos cada 15s sin buffering y sincronización reactiva global sin F5.",
    },
  ],
  en: [
    {
      id: "monolith",
      title: "Monolith 1,784 → 692L",
      deltaBadge: "-61% LOC · SRP",
      beforeHeadline: "Coupled 1,784-line God File",
      beforeDetail:
        "Hydration, tab state, imperative global events, and rendering tangled in a single component prone to regressions.",
      afterHeadline: "Modular 692-line SRP Architecture",
      afterDetail:
        "Dedicated hydration hooks, domain Context API, and sector adapters with strict single responsibility and zero prop drilling.",
    },
    {
      id: "complexity",
      title: "O(N²) → Map + FNV-1a",
      deltaBadge: "O(N) · 0 Collisions",
      beforeHeadline: "Quadratic lookups & fragile cache keys",
      beforeDetail:
        "Nested per-row loops across financial matrices and value-blind cache keys causing stale collisions between reports.",
      afterHeadline: "O(N) Map Indexing + FNV-1a Hashing",
      afterDetail:
        "Instant linear-time lookups, deterministic FNV-1a content caching, and exact numeric zero preservation.",
    },
    {
      id: "hasura",
      title: "Raw SQL → 15/15 Hasura SPs",
      deltaBadge: "15/15 Certified",
      beforeHeadline: "55 scattered raw SQL queries",
      beforeDetail:
        "Direct PostgreSQL queries duplicated across Route Handlers with legacy fallbacks, schema drift, and heavy maintenance overhead.",
      afterHeadline: "Hasura-First Layer with 15 Stored Procedures",
      afterDetail:
        "15/15 E2E-certified SPs with M2M RS256 auth, JSONB views for 140+ column matrices, and zero residual fallback calls.",
    },
    {
      id: "sse",
      title: "SSE 524/QUIC → Dual Tunnel",
      deltaBadge: "0 F5 · HTTP/3",
      beforeHeadline: "524/QUIC drops & sub-second races",
      beforeDetail:
        "Idle SSE streams dropped behind HTTP/3 on 5+ min AI jobs, HMR listener loss, and <1s events overwriting active tabs.",
      afterHeadline: "Dual Tunnel + 15s Keep-Alive + Serialized Queue",
      afterDetail:
        "In-memory multi-subscriber registry (jobId + UUID), 15s unbuffered heartbeats, and global reactive sync with zero reloads.",
    },
  ],
};

interface ExperienceDetailClientProps {
  slug: string;
}

export function ExperienceDetailClient({ slug }: ExperienceDetailClientProps) {
  const { locale } = useLocale();
  const { theme } = useTheme();
  const isNight = theme === "dark";
  const items = EXPERIENCE_PROJECTS[locale];
  const currentIndex = Math.max(
    0,
    items.findIndex((item) => item.id === slug)
  );
  const project = items[currentIndex] ?? items[0]!;
  const prevProject = items[(currentIndex - 1 + items.length) % items.length]!;
  const nextProject = items[(currentIndex + 1) % items.length]!;
  const isEn = locale === "en";

  const [activeTab, setActiveTab] = useState<DetailTab>("impact");
  const [issueFilter, setIssueFilter] = useState<CategoryFilter>("all");
  const [selectedIssueId, setSelectedIssueId] = useState<string>(
    project.caseStudy.resolutions[0]?.id ?? ""
  );
  const [selectedNodeIdx, setSelectedNodeIdx] = useState<number>(0);
  const [benchmarkViews, setBenchmarkViews] = useState<
    Record<string, BenchmarkView>
  >({});

  const benchmarks = PINAX_BENCHMARKS[locale];
  const getBenchmarkView = (id: string): BenchmarkView =>
    benchmarkViews[id] ?? "after";
  const setBenchmarkView = (id: string, view: BenchmarkView) => {
    setBenchmarkViews((prev) => ({ ...prev, [id]: view }));
  };

  const resolutions = project.caseStudy.resolutions;
  const hasCategories = resolutions.some((r) => Boolean(r.category));
  const filteredResolutions =
    issueFilter === "all" || !hasCategories
      ? resolutions
      : resolutions.filter((r) => r.category === issueFilter);

  const activeIssue =
    filteredResolutions.find((r) => r.id === selectedIssueId) ??
    filteredResolutions[0] ??
    resolutions[0]!;

  const flowNodes = project.caseStudy.architectureFlow;
  const activeNode = flowNodes[selectedNodeIdx] ?? flowNodes[0]!;

  const categoryTabs: { id: CategoryFilter; label: string }[] = [
    { id: "all", label: `${isEn ? "All" : "Todas"} (${resolutions.length})` },
    { id: "sse", label: "SSE Real-Time" },
    { id: "security", label: isEn ? "Security" : "Seguridad" },
    { id: "hasura", label: "Hasura SPs" },
    { id: "algorithms", label: isEn ? "Algorithms" : "Algoritmos" },
    { id: "ui-infra", label: "UI & Infra" },
  ];

  const tabs: { id: DetailTab; label: string; icon: typeof Target }[] = [
    {
      id: "impact",
      label: isEn ? "Impact & Deliverables" : "Logros & Impacto",
      icon: Target,
    },
    {
      id: "issues",
      label: isEn
        ? `Issues Solved (${resolutions.length})`
        : `Issues Resueltas (${resolutions.length})`,
      icon: Wrench,
    },
    {
      id: "architecture",
      label: isEn ? "Architecture & Stack" : "Arquitectura & Stack",
      icon: Layers,
    },
  ];

  return (
    <section className="pb-12 pt-20 sm:pb-14 sm:pt-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Barra superior: Volver + Switcher rápido Prev/Next */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/experiencia"
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#E7E2D8] bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-stone-700 transition-colors hover:border-amber-600 hover:text-stone-950 dark:border-violet-400/20 dark:bg-[#121528]/90 dark:text-violet-100 dark:hover:border-violet-400"
          >
            <ArrowLeft size={13} />
            <span>{isEn ? "Back to Experience" : "Volver a Experiencia"}</span>
          </Link>

          <div className="flex items-center gap-2">
            <Link
              href={`/experiencia/${prevProject.id}`}
              className="inline-flex min-h-[36px] items-center gap-1 rounded-full border border-[#E7E2D8] bg-white/85 px-3 py-1.5 text-[11px] font-medium text-stone-600 transition-colors hover:border-amber-600 hover:text-stone-950 dark:border-violet-400/20 dark:bg-[#121528]/85 dark:text-slate-300 dark:hover:border-violet-400 dark:hover:text-white"
            >
              <ChevronLeft size={13} />
              <span className="hidden sm:inline">{prevProject.title.split(" ")[0]}</span>
              <span className="sm:hidden">{isEn ? "Prev" : "Ant."}</span>
            </Link>
            <Link
              href={`/experiencia/${nextProject.id}`}
              className="inline-flex min-h-[36px] items-center gap-1 rounded-full border border-[#E7E2D8] bg-white/85 px-3 py-1.5 text-[11px] font-medium text-stone-600 transition-colors hover:border-amber-600 hover:text-stone-950 dark:border-violet-400/20 dark:bg-[#121528]/85 dark:text-slate-300 dark:hover:border-violet-400 dark:hover:text-white"
            >
              <span className="hidden sm:inline">{nextProject.title.split(" ")[0]}</span>
              <span className="sm:hidden">{isEn ? "Next" : "Sig."}</span>
              <ChevronRight size={13} />
            </Link>
          </div>
        </div>

        {/* Hero Split Compacto: Izquierda Info + 4 KPIs / Derecha Ilustración Lo-Fi Día/Noche */}
        <div className="mt-4 grid gap-5 rounded-2xl border border-[#E7E2D8] bg-white/90 p-4 shadow-xs backdrop-blur-xs sm:p-5 lg:grid-cols-12 lg:items-center dark:border-violet-400/20 dark:bg-[#121528]/85">
          <div className="space-y-3 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-[#E7E2D8] bg-[#FBF8F3] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-amber-700 dark:border-violet-400/25 dark:bg-[#0B0D1A] dark:text-violet-300">
                {project.badge}
              </span>
              <span className="font-mono text-[11px] text-stone-500 dark:text-slate-400">
                {project.subtitle}
              </span>
            </div>

            <div>
              <h1 className="text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl dark:text-violet-50">
                {project.title}
              </h1>
              <p className="mt-1.5 text-xs leading-relaxed text-stone-600 sm:text-sm dark:text-slate-300">
                {project.summary}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {project.caseStudy.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-xl border border-[#E7E2D8] bg-[#FBF8F3] px-2.5 py-2 dark:border-violet-400/15 dark:bg-[#0B0D1A]"
                >
                  <p className="font-mono text-xs font-bold text-amber-700 sm:text-sm dark:text-violet-300">
                    {metric.value}
                  </p>
                  <p className="mt-0.5 truncate text-[10px] font-medium text-stone-500 dark:text-slate-400">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-[#E7E2D8] bg-[#FBF8F3] dark:border-violet-400/25 dark:bg-[#0B0D1A]">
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
                  className={`object-cover transition-opacity duration-700 ${
                    isNight ? "opacity-100" : "opacity-0"
                  }`}
                />
              ) : null}
            </div>
          </div>
        </div>

        {/* Navegación interna por pestañas */}
        <div className="mt-4 flex justify-start">
          <div className="relative z-0 inline-flex flex-wrap items-center gap-1 rounded-2xl border border-[#E7E2D8] bg-white/85 p-1 shadow-2xs dark:border-violet-400/20 dark:bg-[#121528]/85">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors sm:px-4 ${
                    isSelected
                      ? "text-white dark:text-[#0B0D1A]"
                      : "text-stone-600 hover:text-stone-900 dark:text-slate-300 dark:hover:text-white"
                  }`}
                >
                  {isSelected ? (
                    <m.span
                      layoutId="exp-detail-tab"
                      transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                      className="absolute inset-0 -z-10 rounded-xl bg-stone-900 dark:bg-violet-300"
                    />
                  ) : null}
                  <Icon size={13} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Contenido de la pestaña activa */}
        <AnimatePresence mode="wait">
          {activeTab === "impact" ? (
            <m.div
              key="impact"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
              className="mt-4 space-y-4"
            >
              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-2xl border border-[#E7E2D8] bg-white/90 p-5 dark:border-violet-400/20 dark:bg-[#121528]/85">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-amber-700 dark:text-violet-300">
                    {isEn ? "Objective & Context" : "Objetivo y Contexto"}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-stone-600 sm:text-sm dark:text-slate-300">
                    {project.caseStudy.challenge}
                  </p>

                  <div className="mt-4 border-t border-[#E7E2D8] pt-3.5 dark:border-violet-400/15">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-stone-500 dark:text-slate-400">
                      {isEn ? "Verified Outcomes" : "Resultados Verificables"}
                    </p>
                    <ul className="mt-2 space-y-2">
                      {project.caseStudy.impact.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs leading-relaxed text-stone-700 sm:text-sm dark:text-slate-200"
                        >
                          <CheckCircle2
                            size={14}
                            className="mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-400"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="rounded-2xl border border-[#E7E2D8] bg-white/90 p-5 dark:border-violet-400/20 dark:bg-[#121528]/85">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-amber-700 dark:text-violet-300">
                    {isEn ? "Key Team Deliverables" : "Entregables Clave en Equipo"}
                  </p>
                  <ul className="mt-2.5 space-y-2.5">
                    {project.caseStudy.architecture.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 rounded-xl border border-[#E7E2D8]/80 bg-[#FBF8F3]/80 p-3 text-xs leading-relaxed text-stone-700 sm:text-sm dark:border-violet-400/15 dark:bg-[#0B0D1A]/80 dark:text-slate-200"
                      >
                        <ShieldCheck
                          size={15}
                          className="mt-0.5 shrink-0 text-amber-700 dark:text-violet-300"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {project.id === "pinax-platform" ? (
                <div className="rounded-2xl border border-[#E7E2D8] bg-white/90 p-5 dark:border-violet-400/20 dark:bg-[#121528]/85">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-amber-700 dark:text-violet-300">
                      <ArrowLeftRight size={13} />
                      <span>
                        {isEn
                          ? "Engineering Benchmarks · Before → After"
                          : "Benchmarks de Ingeniería · Antes → Después"}
                      </span>
                    </p>
                    <span className="font-mono text-[11px] text-stone-500 dark:text-slate-400">
                      {isEn
                        ? "Toggle each card to inspect"
                        : "Alterna cada card para comparar"}
                    </span>
                  </div>

                  <div className="mt-3.5 grid gap-3.5 sm:grid-cols-2">
                    {benchmarks.map((item) => {
                      const view = getBenchmarkView(item.id);
                      const isAfter = view === "after";
                      return (
                        <div
                          key={item.id}
                          className="flex flex-col justify-between rounded-xl border border-[#E7E2D8] bg-[#FBF8F3]/75 p-4 transition-colors duration-150 ease-out dark:border-violet-400/15 dark:bg-[#0B0D1A]/80"
                        >
                          <div>
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <h3 className="font-mono text-xs font-bold text-stone-900 sm:text-sm dark:text-violet-50">
                                {item.title}
                              </h3>
                              <span className="rounded-full border border-[#E7E2D8] bg-white px-2 py-0.5 font-mono text-[10px] font-semibold text-amber-700 dark:border-violet-400/25 dark:bg-[#121528] dark:text-violet-300">
                                {item.deltaBadge}
                              </span>
                            </div>

                            <div className="mt-2.5 inline-flex items-center rounded-lg border border-[#E7E2D8] bg-white/90 p-0.5 dark:border-violet-400/20 dark:bg-[#121528]">
                              <button
                                type="button"
                                onClick={() => setBenchmarkView(item.id, "before")}
                                aria-pressed={!isAfter}
                                className={`cursor-pointer rounded-md px-2.5 py-1 font-mono text-[10px] font-semibold transition-colors duration-150 ease-out ${
                                  !isAfter
                                    ? "bg-rose-600 text-white dark:bg-rose-500/90 dark:text-white"
                                    : "text-stone-500 hover:text-stone-900 dark:text-slate-400 dark:hover:text-white"
                                }`}
                              >
                                {isEn ? "Before" : "Antes"}
                              </button>
                              <button
                                type="button"
                                onClick={() => setBenchmarkView(item.id, "after")}
                                aria-pressed={isAfter}
                                className={`cursor-pointer rounded-md px-2.5 py-1 font-mono text-[10px] font-semibold transition-colors duration-150 ease-out ${
                                  isAfter
                                    ? "bg-emerald-700 text-white dark:bg-emerald-400 dark:text-[#0B0D1A]"
                                    : "text-stone-500 hover:text-stone-900 dark:text-slate-400 dark:hover:text-white"
                                }`}
                              >
                                {isEn ? "After" : "Después"}
                              </button>
                            </div>

                            <AnimatePresence mode="wait" initial={false}>
                              <m.div
                                key={`${item.id}-${view}`}
                                initial={{ opacity: 0, y: 3 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -3 }}
                                transition={{ duration: 0.15, ease: EASE_OUT_EXPO }}
                                className={`mt-3 rounded-lg border p-3 ${
                                  isAfter
                                    ? "border-emerald-500/25 bg-emerald-500/[0.06]"
                                    : "border-rose-500/25 bg-rose-500/[0.06]"
                                }`}
                              >
                                <p
                                  className={`text-xs font-bold ${
                                    isAfter
                                      ? "text-emerald-800 dark:text-emerald-300"
                                      : "text-rose-700 dark:text-rose-300"
                                  }`}
                                >
                                  {isAfter ? item.afterHeadline : item.beforeHeadline}
                                </p>
                                <p className="mt-1 text-xs leading-relaxed text-stone-600 dark:text-slate-300">
                                  {isAfter ? item.afterDetail : item.beforeDetail}
                                </p>
                              </m.div>
                            </AnimatePresence>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : null}
            </m.div>
          ) : null}

          {activeTab === "issues" ? (
            <m.div
              key="issues"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
              className="mt-4 space-y-3"
            >
              {/* Filtros por área si existen categorías (ej. 42 issues de Obeltech) */}
              {hasCategories ? (
                <div className="flex flex-wrap gap-1.5">
                  {categoryTabs.map((cat) => {
                    const isActive = issueFilter === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setIssueFilter(cat.id)}
                        className={`cursor-pointer rounded-full px-3 py-1 font-mono text-[11px] font-semibold transition-colors ${
                          isActive
                            ? "bg-amber-700 text-white dark:bg-violet-300 dark:text-[#0B0D1A]"
                            : "border border-[#E7E2D8] bg-white/80 text-stone-600 hover:border-amber-600 dark:border-violet-400/20 dark:bg-[#121528]/80 dark:text-slate-300"
                        }`}
                      >
                        {cat.label}
                      </button>
                    );
                  })}
                </div>
              ) : null}

              <div className="grid gap-4 lg:grid-cols-12">
                {/* Lista scrolleable (horizontal en móvil, vertical con max-h en desktop) */}
                <div className="flex gap-2 overflow-x-auto pb-1 snap-x lg:col-span-5 lg:block lg:max-h-[340px] lg:space-y-2 lg:overflow-y-auto lg:pr-1">
                  {filteredResolutions.map((issue) => {
                    const isSelected = activeIssue.id === issue.id;
                    return (
                      <button
                        key={issue.id}
                        type="button"
                        onClick={() => setSelectedIssueId(issue.id)}
                        className={`min-w-[235px] shrink-0 snap-start cursor-pointer rounded-2xl border p-3 text-left transition-all duration-200 lg:w-full lg:min-w-0 ${
                          isSelected
                            ? "border-amber-600/80 bg-white shadow-xs ring-1 ring-amber-600/20 dark:border-violet-400 dark:bg-[#161A33] dark:ring-violet-400/30"
                            : "border-[#E7E2D8] bg-white/80 hover:border-stone-300 dark:border-violet-400/15 dark:bg-[#121528]/80 dark:hover:border-violet-400/40"
                        }`}
                      >
                        <span className="inline-block rounded-md bg-[#FBF8F3] px-2 py-0.5 font-mono text-[10px] font-semibold text-amber-700 dark:bg-[#0B0D1A] dark:text-violet-300">
                          {issue.tag}
                        </span>
                        <p className="mt-1 text-xs font-bold text-stone-900 dark:text-violet-50">
                          {issue.title}
                        </p>
                      </button>
                    );
                  })}
                </div>

                {/* Inspector de la Issue seleccionada */}
                <div className="rounded-2xl border border-[#E7E2D8] bg-white/95 p-5 lg:col-span-7 dark:border-violet-400/25 dark:bg-[#121528]/90">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E7E2D8] pb-3 dark:border-violet-400/15">
                    <h2 className="text-sm font-bold text-stone-900 sm:text-base dark:text-violet-50">
                      {activeIssue.title}
                    </h2>
                    <span className="rounded-full bg-[#FBF8F3] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-amber-700 dark:bg-[#0B0D1A] dark:text-violet-300">
                      {activeIssue.tag}
                    </span>
                  </div>

                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-xl border border-[#E7E2D8] bg-[#FBF8F3]/75 p-3 dark:border-violet-400/15 dark:bg-[#0B0D1A]/75">
                      <p className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                        <AlertTriangle size={12} />
                        <span>{isEn ? "Symptom / Risk" : "Síntoma / Riesgo"}</span>
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-stone-600 dark:text-slate-300">
                        {activeIssue.symptom}
                      </p>
                    </div>

                    <div className="rounded-xl border border-[#E7E2D8] bg-[#FBF8F3]/75 p-3 dark:border-violet-400/15 dark:bg-[#0B0D1A]/75">
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-300">
                        {isEn ? "Root Cause" : "Causa Raíz"}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-stone-600 dark:text-slate-300">
                        {activeIssue.rootCause}
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 rounded-xl border border-[#E7E2D8] bg-[#FBF8F3]/75 p-3 dark:border-violet-400/15 dark:bg-[#0B0D1A]/75">
                    <p className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-sky-700 dark:text-sky-300">
                      <Wrench size={12} />
                      <span>{isEn ? "Engineering Fix" : "Solución Implementada"}</span>
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-stone-700 sm:text-sm dark:text-slate-200">
                      {activeIssue.fix}
                    </p>
                  </div>

                  <div className="mt-3 rounded-xl border border-emerald-500/25 bg-emerald-500/[0.06] p-3">
                    <p className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                      <CheckCircle2 size={12} />
                      <span>{isEn ? "Verified Result" : "Resultado Verificado"}</span>
                    </p>
                    <p className="mt-1 text-xs font-medium leading-relaxed text-stone-800 sm:text-sm dark:text-emerald-100">
                      {activeIssue.outcome}
                    </p>
                  </div>
                </div>
              </div>
            </m.div>
          ) : null}

          {activeTab === "architecture" ? (
            <m.div
              key="architecture"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
              className="mt-4 space-y-4"
            >
              <div className="rounded-2xl border border-[#E7E2D8] bg-white/90 p-5 dark:border-violet-400/20 dark:bg-[#121528]/85">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-amber-700 dark:text-violet-300">
                    <Cpu size={13} />
                    <span>
                      {isEn
                        ? "Interactive System Pipeline (click a layer)"
                        : "Pipeline Interactivo (toca una capa)"}
                    </span>
                  </p>
                  <span className="font-mono text-[11px] text-stone-500 dark:text-slate-400">
                    {activeNode.layerTag}
                  </span>
                </div>

                <div className="mt-3.5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {flowNodes.map((node, index) => {
                    const isSelected = index === selectedNodeIdx;
                    return (
                      <button
                        key={node.label}
                        type="button"
                        onClick={() => setSelectedNodeIdx(index)}
                        className={`flex cursor-pointer items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left transition-all duration-200 ${
                          isSelected
                            ? "border-amber-600/80 bg-[#FBF8F3] ring-1 ring-amber-600/20 dark:border-violet-400 dark:bg-[#161A33] dark:ring-violet-400/30"
                            : "border-[#E7E2D8] bg-white hover:border-stone-300 dark:border-violet-400/15 dark:bg-[#0B0D1A] dark:hover:border-violet-400/40"
                        }`}
                      >
                        <p className="font-mono text-xs font-bold text-stone-900 dark:text-violet-50">
                          {node.label}
                        </p>
                        {index < flowNodes.length - 1 ? (
                          <ArrowRight
                            size={12}
                            className="shrink-0 text-stone-400 dark:text-slate-500"
                          />
                        ) : null}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-3.5 rounded-xl border border-[#E7E2D8] bg-[#FBF8F3]/80 p-3.5 dark:border-violet-400/15 dark:bg-[#0B0D1A]/80">
                  <p className="text-xs font-bold text-stone-900 sm:text-sm dark:text-violet-100">
                    {activeNode.label}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-stone-600 sm:text-sm dark:text-slate-300">
                    {activeNode.detail}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-1.5 border-t border-[#E7E2D8] pt-3.5 dark:border-violet-400/15">
                  <span className="mr-1 font-mono text-[11px] font-semibold text-stone-500 dark:text-slate-400">
                    Stack:
                  </span>
                  {project.tags.map((tag) => (
                    <TechBadge key={tag} label={tag} variant="compact" />
                  ))}
                </div>
              </div>
            </m.div>
          ) : null}
        </AnimatePresence>
      </div>
    </section>
  );
}
