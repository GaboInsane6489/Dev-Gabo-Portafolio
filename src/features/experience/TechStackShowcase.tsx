"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, m } from "framer-motion";
import { ArrowUpRight, Layers, Sparkles } from "lucide-react";
import { useLocale } from "@/shared/contexts/LocaleContext";
import { EASE_OUT_EXPO } from "@/shared/motion/MotionPrimitives";
import { TechLogo } from "@/shared/ui/TechLogo";

type LayerId = "all" | "frontend" | "backend" | "infra" | "ai";

interface TechItem {
  name: string;
  layer: Exclude<LayerId, "all">;
  featured?: boolean;
  category: string;
  metricBadge: string;
  accent: string;
  cornerGlow: string;
  contextEs: string;
  contextEn: string;
  proofEs: string;
  proofEn: string;
  caseStudySlug: "pinax-platform" | "harrypotterhead-core";
  caseStudyLabelEs: string;
  caseStudyLabelEn: string;
}

const TECH_ITEMS: TechItem[] = [
  {
    name: "Next.js",
    layer: "frontend",
    featured: true,
    category: "App Router & BFF",
    metricBadge: "58/58 Routes",
    accent: "text-stone-900 dark:text-white",
    cornerGlow:
      "radial-gradient(180px circle at 100% 0%, rgba(120,113,108,0.18), transparent 70%)",
    contextEs: "Core BFF @ Obeltech",
    contextEn: "Core BFF @ Obeltech",
    proofEs:
      "Arquitectura Zero-Trust BFF con cookies HttpOnly, 58/58 rutas compiladas en producción y Server Components estáticos.",
    proofEn:
      "Zero-Trust BFF architecture with HttpOnly cookies, 58/58 production routes, and static Server Components.",
    caseStudySlug: "pinax-platform",
    caseStudyLabelEs: "Ver caso PINAX",
    caseStudyLabelEn: "View PINAX Case Study",
  },
  {
    name: "React 19",
    layer: "frontend",
    featured: true,
    category: "UI Architecture",
    metricBadge: "1,784 → 692L",
    accent: "text-sky-600 dark:text-sky-400",
    cornerGlow:
      "radial-gradient(180px circle at 100% 0%, rgba(14,165,233,0.22), transparent 70%)",
    contextEs: "Hooks & Contextos",
    contextEn: "Hooks & Contexts",
    proofEs:
      "Descomposición de God Files (1,784 → 692 líneas), useSyncExternalStore sin efectos en cascada y cero fuga de estado.",
    proofEn:
      "Refactored God Files (1,784 → 692 lines), effect-free useSyncExternalStore, and zero cross-tab state bleed.",
    caseStudySlug: "pinax-platform",
    caseStudyLabelEs: "Ver caso PINAX",
    caseStudyLabelEn: "View PINAX Case Study",
  },
  {
    name: "TypeScript",
    layer: "frontend",
    featured: true,
    category: "Strict Typing",
    metricBadge: "0 tsc / ESLint",
    accent: "text-blue-600 dark:text-blue-400",
    cornerGlow:
      "radial-gradient(180px circle at 100% 0%, rgba(37,99,235,0.22), transparent 70%)",
    contextEs: "0 errores tsc",
    contextEn: "0 tsc errors",
    proofEs:
      "Eliminación de ignoreBuildErrors y as any en código crítico financiero; contratos estrictos entre BFF y UI.",
    proofEn:
      "Removed ignoreBuildErrors and unsafe casts in critical financial modules; strict BFF-to-UI contracts.",
    caseStudySlug: "pinax-platform",
    caseStudyLabelEs: "Ver caso PINAX",
    caseStudyLabelEn: "View PINAX Case Study",
  },
  {
    name: "Hasura",
    layer: "backend",
    featured: true,
    category: "GraphQL & SPs",
    metricBadge: "15/15 SPs",
    accent: "text-violet-600 dark:text-violet-400",
    cornerGlow:
      "radial-gradient(180px circle at 100% 0%, rgba(139,92,246,0.24), transparent 70%)",
    contextEs: "15/15 SPs @ Obeltech",
    contextEn: "15/15 SPs @ Obeltech",
    proofEs:
      "Migración Hasura-First sustituyendo consultas SQL directas por 15 Stored Procedures certificados con JWT M2M RS256.",
    proofEn:
      "Hasura-First migration replacing direct SQL queries with 15 certified Stored Procedures and M2M RS256 JWT.",
    caseStudySlug: "pinax-platform",
    caseStudyLabelEs: "Ver caso PINAX",
    caseStudyLabelEn: "View PINAX Case Study",
  },
  {
    name: "Tailwind CSS",
    layer: "frontend",
    category: "Design Systems",
    metricBadge: "Multi-Brand",
    accent: "text-cyan-600 dark:text-cyan-400",
    cornerGlow:
      "radial-gradient(160px circle at 100% 0%, rgba(6,182,212,0.2), transparent 70%)",
    contextEs: "Tokens Multi-Marca",
    contextEn: "Multi-Brand Tokens",
    proofEs:
      "Sistemas de diseño temáticos (Day/Night Lo-Fi, tokens --theme-primary) y reglas @media print para exportación limpia.",
    proofEn:
      "Themed design systems (Day/Night Lo-Fi, --theme-primary tokens) and clean @media print stylesheets.",
    caseStudySlug: "pinax-platform",
    caseStudyLabelEs: "Ver caso PINAX",
    caseStudyLabelEn: "View PINAX Case Study",
  },
  {
    name: "PostgreSQL",
    layer: "backend",
    category: "PG 18 & SQL Atómico",
    metricBadge: "O(n) → O(1)",
    accent: "text-indigo-600 dark:text-indigo-400",
    cornerGlow:
      "radial-gradient(160px circle at 100% 0%, rgba(99,102,241,0.22), transparent 70%)",
    contextEs: "+20k DAU · PG 18",
    contextEn: "20k+ DAU · PG 18",
    proofEs:
      "Transacciones atómicas anti race-conditions en producción (+20k DAU) y catálogos de auditoría contable en PG 18.",
    proofEn:
      "Atomic SQL transactions preventing race conditions at 20k+ DAU and financial audit schemas on PG 18.",
    caseStudySlug: "harrypotterhead-core",
    caseStudyLabelEs: "Ver caso HarryPotterHead",
    caseStudyLabelEn: "View HarryPotterHead Case Study",
  },
  {
    name: "Node.js",
    layer: "backend",
    category: "BFF & Runtime",
    metricBadge: "0 F5 SSE",
    accent: "text-emerald-600 dark:text-emerald-400",
    cornerGlow:
      "radial-gradient(160px circle at 100% 0%, rgba(16,185,129,0.2), transparent 70%)",
    contextEs: "Streams & Crypto",
    contextEn: "Streams & Crypto",
    proofEs:
      "Fan-out multi-suscriptor de Server-Sent Events (SSE), verificación HMAC (crypto.timingSafeEqual) y colas serializadas.",
    proofEn:
      "Multi-subscriber Server-Sent Events (SSE) fan-out, crypto.timingSafeEqual HMAC verification, and serialized queues.",
    caseStudySlug: "pinax-platform",
    caseStudyLabelEs: "Ver caso PINAX",
    caseStudyLabelEn: "View PINAX Case Study",
  },
  {
    name: "FastAPI",
    layer: "backend",
    category: "Python Services",
    metricBadge: "M2M Auth",
    accent: "text-teal-600 dark:text-teal-400",
    cornerGlow:
      "radial-gradient(160px circle at 100% 0%, rgba(20,184,166,0.2), transparent 70%)",
    contextEs: "Auth & Endpoints",
    contextEn: "Auth & Endpoints",
    proofEs:
      "Integración de BFF Next.js con microservicios FastAPI para autenticación, hashing y procesamiento documental.",
    proofEn:
      "Next.js BFF integration with FastAPI microservices for authentication, hashing, and document pipelines.",
    caseStudySlug: "pinax-platform",
    caseStudyLabelEs: "Ver caso PINAX",
    caseStudyLabelEn: "View PINAX Case Study",
  },
  {
    name: "n8n",
    layer: "ai",
    category: "Workflow Orchestration",
    metricBadge: "HMAC + SSE",
    accent: "text-rose-600 dark:text-rose-400",
    cornerGlow:
      "radial-gradient(160px circle at 100% 0%, rgba(244,63,94,0.2), transparent 70%)",
    contextEs: "Pipelines en Vivo",
    contextEn: "Live Pipelines",
    proofEs:
      "Sincronización bidireccional mediante webhooks autenticados y eventos SSE entre flujos multi-paso de n8n y Frontend.",
    proofEn:
      "Bidirectional sync via authenticated webhooks and SSE events between multi-step n8n pipelines and Frontend.",
    caseStudySlug: "pinax-platform",
    caseStudyLabelEs: "Ver caso PINAX",
    caseStudyLabelEn: "View PINAX Case Study",
  },
  {
    name: "Python",
    layer: "ai",
    category: "AI & Automation",
    metricBadge: "Gemini OCR",
    accent: "text-amber-600 dark:text-amber-400",
    cornerGlow:
      "radial-gradient(160px circle at 100% 0%, rgba(217,119,6,0.2), transparent 70%)",
    contextEs: "Gemini API & Data",
    contextEn: "Gemini API & Data",
    proofEs:
      "Integración de agentes de IA (Gemini API), automatización de datos y soporte en servicios de extracción.",
    proofEn:
      "AI agent integration (Gemini API), data automation, and extraction service support.",
    caseStudySlug: "pinax-platform",
    caseStudyLabelEs: "Ver caso PINAX",
    caseStudyLabelEn: "View PINAX Case Study",
  },
  {
    name: "Docker",
    layer: "infra",
    category: "Containers & Gateway",
    metricBadge: "Nginx PROD",
    accent: "text-sky-600 dark:text-sky-400",
    cornerGlow:
      "radial-gradient(160px circle at 100% 0%, rgba(2,132,199,0.2), transparent 70%)",
    contextEs: "Nginx Gateway & PROD",
    contextEn: "Nginx Gateway & PROD",
    proofEs:
      "Empaquetado de imágenes Linux de producción, montaje de Nginx Gateway unificado y despliegue en entornos aislados.",
    proofEn:
      "Production Linux image builds, unified Nginx Gateway setup, and isolated environment deployments.",
    caseStudySlug: "pinax-platform",
    caseStudyLabelEs: "Ver caso PINAX",
    caseStudyLabelEn: "View PINAX Case Study",
  },
  {
    name: "Git",
    layer: "infra",
    category: "Workflow & Quality",
    metricBadge: "100% Review",
    accent: "text-orange-600 dark:text-orange-400",
    cornerGlow:
      "radial-gradient(160px circle at 100% 0%, rgba(234,88,12,0.2), transparent 70%)",
    contextEs: "PR Reviews & CI",
    contextEn: "PR Reviews & CI",
    proofEs:
      "Flujos estrictos con Code Reviews, squash merging, auditoría de regresiones y control de calidad pre-despliegue.",
    proofEn:
      "Strict PR Code Reviews, squash merging, regression auditing, and pre-deployment quality gates.",
    caseStudySlug: "harrypotterhead-core",
    caseStudyLabelEs: "Ver caso HarryPotterHead",
    caseStudyLabelEn: "View HarryPotterHead Case Study",
  },
];

const CORE_ITEMS = TECH_ITEMS.filter((item) => item.featured);
const ECOSYSTEM_ITEMS = TECH_ITEMS.filter((item) => !item.featured);

export function TechStackShowcase() {
  const { locale } = useLocale();
  const isEn = locale === "en";

  const [activeLayer, setActiveLayer] = useState<LayerId>("all");
  const [selectedTech, setSelectedTech] = useState<TechItem>(TECH_ITEMS[0]!);

  const layers: { id: LayerId; label: string }[] = [
    { id: "all", label: isEn ? "All (12)" : "Todas (12)" },
    { id: "frontend", label: "Frontend" },
    { id: "backend", label: isEn ? "Backend & Data" : "Backend & Datos" },
    { id: "ai", label: isEn ? "AI & n8n" : "IA & n8n" },
    { id: "infra", label: "Infra" },
  ];

  const filteredItems =
    activeLayer === "all"
      ? TECH_ITEMS
      : TECH_ITEMS.filter((item) => item.layer === activeLayer);

  const handleLayerSelect = (layerId: LayerId) => {
    setActiveLayer(layerId);
    if (layerId !== "all" && selectedTech.layer !== layerId) {
      const firstInLayer = TECH_ITEMS.find((item) => item.layer === layerId);
      if (firstInLayer) {
        setSelectedTech(firstInLayer);
      }
    }
  };

  const renderCard = (tech: TechItem, index: number, isFeaturedTier: boolean) => {
    const isSelected = selectedTech.name === tech.name;
    return (
      <m.button
        key={`${activeLayer}-${tech.name}`}
        type="button"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.22,
          delay: index * 0.03,
          ease: EASE_OUT_EXPO,
        }}
        onMouseEnter={() => setSelectedTech(tech)}
        onFocus={() => setSelectedTech(tech)}
        onClick={() => setSelectedTech(tech)}
        className={`group relative flex cursor-pointer flex-col items-start justify-between overflow-hidden rounded-2xl border text-left transition-[transform,border-color,background-color] duration-150 ease-out hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 dark:focus-visible:ring-violet-400 ${
          isFeaturedTier ? "min-h-[148px] p-4 sm:p-5" : "p-3.5"
        } ${
          isSelected
            ? "border-amber-600/80 bg-white ring-1 ring-amber-600/20 dark:border-violet-400 dark:bg-[#161A33] dark:ring-violet-400/30"
            : "border-[#E7E2D8] bg-white/85 hover:border-stone-300 dark:border-violet-400/15 dark:bg-[#121528]/80 dark:hover:border-violet-400/40"
        }`}
      >
        <span
          aria-hidden="true"
          style={{ background: tech.cornerGlow }}
          className={`pointer-events-none absolute inset-0 transition-opacity duration-150 ease-out ${
            isSelected ? "opacity-100" : "opacity-0 group-hover:opacity-100"
          }`}
        />

        <div className="relative z-10 flex w-full items-center justify-between gap-2">
          <div
            className={`flex items-center justify-center rounded-xl border border-[#E7E2D8] bg-[#FBF8F3] transition-transform duration-150 ease-out group-hover:scale-105 dark:border-violet-400/20 dark:bg-[#0B0D1A] ${
              isFeaturedTier ? "h-10 w-10" : "h-9 w-9"
            }`}
          >
            <TechLogo
              name={tech.name}
              className={`${isFeaturedTier ? "h-5 w-5" : "h-4 w-4"} ${tech.accent}`}
            />
          </div>

          <span className="rounded-full border border-[#E7E2D8] bg-[#FBF8F3] px-2 py-0.5 font-mono text-[10px] font-semibold text-amber-800 dark:border-violet-400/25 dark:bg-[#0B0D1A] dark:text-violet-300">
            {tech.metricBadge}
          </span>
        </div>

        <div className="relative z-10 mt-3 w-full">
          <div className="flex items-center justify-between gap-1.5">
            <p
              className={`font-bold tracking-tight text-stone-900 dark:text-violet-50 ${
                isFeaturedTier ? "text-sm sm:text-base" : "text-sm"
              }`}
            >
              {tech.name}
            </p>
            {isSelected ? (
              <Sparkles
                size={13}
                className="shrink-0 text-amber-600 dark:text-violet-300"
              />
            ) : null}
          </div>
          <p className="mt-0.5 font-mono text-[11px] text-stone-500 dark:text-slate-400">
            {tech.category}
          </p>

          {isFeaturedTier ? (
            <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-stone-600 dark:text-slate-300">
              {isEn ? tech.contextEn : tech.contextEs}
            </p>
          ) : null}
        </div>
      </m.button>
    );
  };

  return (
    <div className="mt-6 space-y-4">
      {/* Filtros por capa arquitectónica */}
      <div className="relative z-0 flex flex-wrap items-center justify-center gap-1.5">
        {layers.map((layer) => {
          const isActive = activeLayer === layer.id;
          return (
            <button
              key={layer.id}
              type="button"
              onClick={() => handleLayerSelect(layer.id)}
              className={`relative cursor-pointer rounded-full px-3.5 py-1.5 font-mono text-xs font-medium transition-colors duration-150 ${
                isActive
                  ? "text-white dark:text-[#0B0D1A]"
                  : "border border-[#E7E2D8] bg-white/70 text-stone-600 hover:border-amber-600/50 hover:text-stone-900 dark:border-violet-400/20 dark:bg-[#121528]/70 dark:text-slate-300 dark:hover:border-violet-400/50 dark:hover:text-white"
              }`}
            >
              {isActive ? (
                <m.span
                  layoutId="tech-layer-pill"
                  transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
                  className="absolute inset-0 -z-10 rounded-full bg-amber-700 dark:bg-violet-300"
                />
              ) : null}
              <span>{layer.label}</span>
            </button>
          );
        })}
      </div>

      {/* Live Production Evidence Panel */}
      <div className="rounded-2xl border border-[#E7E2D8] bg-white/90 px-4 py-3.5 shadow-2xs backdrop-blur-xs dark:border-violet-400/25 dark:bg-[#121528]/90 dark:shadow-[inset_0_1px_0_rgba(167,139,250,0.12)]">
        <AnimatePresence mode="wait" initial={false}>
          <m.div
            key={selectedTech.name}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15, ease: EASE_OUT_EXPO }}
            className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center"
          >
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E7E2D8] bg-[#FBF8F3] dark:border-violet-400/25 dark:bg-[#0B0D1A]">
                <TechLogo
                  name={selectedTech.name}
                  className={`h-5 w-5 ${selectedTech.accent}`}
                />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-bold text-stone-900 dark:text-violet-50">
                    {selectedTech.name}
                  </span>
                  <span className="rounded-full bg-[#FBF8F3] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-amber-700 dark:bg-[#0B0D1A] dark:text-violet-300">
                    {isEn ? selectedTech.contextEn : selectedTech.contextEs}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-stone-600 sm:text-sm dark:text-slate-300">
                  {isEn ? selectedTech.proofEn : selectedTech.proofEs}
                </p>
              </div>
            </div>

            <Link
              href={`/experiencia/${selectedTech.caseStudySlug}`}
              className="group/link inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl border border-[#D6CFC3] bg-[#FBF8F3] px-3 py-2 font-mono text-[11px] font-semibold text-stone-900 transition-colors duration-150 ease-out hover:border-stone-900 hover:bg-stone-900 hover:text-white dark:border-violet-400/25 dark:bg-[#0B0D1A] dark:text-violet-100 dark:hover:border-violet-300 dark:hover:bg-violet-300 dark:hover:text-[#0B0D1A]"
            >
              <span>
                {isEn
                  ? selectedTech.caseStudyLabelEn
                  : selectedTech.caseStudyLabelEs}
              </span>
              <ArrowUpRight
                size={13}
                className="transition-transform duration-150 ease-out group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
              />
            </Link>
          </m.div>
        </AnimatePresence>
      </div>

      {/* 2-Tier Bento Hierarchy when activeLayer === "all", or Filtered Grid */}
      {activeLayer === "all" ? (
        <div className="space-y-4">
          <div>
            <div className="mb-2 flex items-center justify-between">
              <p className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-amber-700 dark:text-violet-300">
                <Sparkles size={12} />
                <span>{isEn ? "Core Specialty" : "Especialidad Core"}</span>
              </p>
              <span className="font-mono text-[10px] text-stone-500 dark:text-slate-400">
                {isEn ? "Primary Stack (4)" : "Stack Principal (4)"}
              </span>
            </div>
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
              {CORE_ITEMS.map((tech, index) => renderCard(tech, index, true))}
            </div>
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between">
              <p className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-stone-500 dark:text-slate-400">
                <Layers size={12} />
                <span>
                  {isEn ? "Production Ecosystem" : "Ecosistema en Producción"}
                </span>
              </p>
              <span className="font-mono text-[10px] text-stone-500 dark:text-slate-400">
                {isEn ? "Supporting Tools (8)" : "Herramientas Soporte (8)"}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {ECOSYSTEM_ITEMS.map((tech, index) =>
                renderCard(tech, index + CORE_ITEMS.length, false)
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {filteredItems.map((tech, index) =>
            renderCard(tech, index, Boolean(tech.featured))
          )}
        </div>
      )}
    </div>
  );
}
