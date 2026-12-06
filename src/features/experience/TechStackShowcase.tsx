"use client";

import { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Sparkles, Terminal } from "lucide-react";
import { useLocale } from "@/shared/contexts/LocaleContext";
import { TechLogo } from "@/shared/ui/TechLogo";

type LayerId = "all" | "frontend" | "backend" | "infra" | "ai";

interface TechItem {
  name: string;
  layer: Exclude<LayerId, "all">;
  category: string;
  accent: string;
  glow: string;
  contextEs: string;
  contextEn: string;
  proofEs: string;
  proofEn: string;
}

const TECH_ITEMS: TechItem[] = [
  {
    name: "Next.js",
    layer: "frontend",
    category: "App Router & BFF",
    accent: "text-stone-900 dark:text-white",
    glow: "group-hover:shadow-[0_12px_32px_-10px_rgba(28,25,23,0.22)] dark:group-hover:shadow-[0_12px_32px_-10px_rgba(255,255,255,0.16)]",
    contextEs: "Core BFF @ Obeltech",
    contextEn: "Core BFF @ Obeltech",
    proofEs:
      "Arquitectura Zero-Trust BFF con cookies HttpOnly, 58/58 rutas compiladas en producción y Server Components estáticos.",
    proofEn:
      "Zero-Trust BFF architecture with HttpOnly cookies, 58/58 production routes, and static Server Components.",
  },
  {
    name: "React 19",
    layer: "frontend",
    category: "UI Architecture",
    accent: "text-sky-600 dark:text-sky-400",
    glow: "group-hover:shadow-[0_12px_32px_-10px_rgba(14,165,233,0.28)]",
    contextEs: "Hooks & Contextos",
    contextEn: "Hooks & Contexts",
    proofEs:
      "Descomposición de God Files (1,784 → 692 líneas), useSyncExternalStore sin efectos en cascada y cero fuga de estado.",
    proofEn:
      "Refactored God Files (1,784 → 692 lines), effect-free useSyncExternalStore, and zero cross-tab state bleed.",
  },
  {
    name: "TypeScript",
    layer: "frontend",
    category: "Strict Typing",
    accent: "text-blue-600 dark:text-blue-400",
    glow: "group-hover:shadow-[0_12px_32px_-10px_rgba(37,99,235,0.28)]",
    contextEs: "0 errores tsc",
    contextEn: "0 tsc errors",
    proofEs:
      "Eliminación de ignoreBuildErrors y as any en código crítico financiero; contratos estrictos entre BFF y UI.",
    proofEn:
      "Removed ignoreBuildErrors and unsafe casts in critical financial modules; strict BFF-to-UI contracts.",
  },
  {
    name: "Tailwind CSS",
    layer: "frontend",
    category: "Design Systems",
    accent: "text-cyan-600 dark:text-cyan-400",
    glow: "group-hover:shadow-[0_12px_32px_-10px_rgba(6,182,212,0.28)]",
    contextEs: "Tokens Multi-Marca",
    contextEn: "Multi-Brand Tokens",
    proofEs:
      "Sistemas de diseño temáticos (Day/Night Lo-Fi, tokens --theme-primary) y reglas @media print para exportación limpia.",
    proofEn:
      "Themed design systems (Day/Night Lo-Fi, --theme-primary tokens) and clean @media print stylesheets.",
  },
  {
    name: "Hasura",
    layer: "backend",
    category: "GraphQL & SPs",
    accent: "text-violet-600 dark:text-violet-400",
    glow: "group-hover:shadow-[0_12px_32px_-10px_rgba(139,92,246,0.3)]",
    contextEs: "15/15 SPs @ Obeltech",
    contextEn: "15/15 SPs @ Obeltech",
    proofEs:
      "Migración Hasura-First sustituyendo consultas SQL directas por 15 Stored Procedures certificados con JWT M2M RS256.",
    proofEn:
      "Hasura-First migration replacing direct SQL queries with 15 certified Stored Procedures and M2M RS256 JWT.",
  },
  {
    name: "PostgreSQL",
    layer: "backend",
    category: "PG 18 & SQL Atómico",
    accent: "text-indigo-600 dark:text-indigo-400",
    glow: "group-hover:shadow-[0_12px_32px_-10px_rgba(99,102,241,0.3)]",
    contextEs: "O(n) → O(1) Bulk SQL",
    contextEn: "O(n) → O(1) Bulk SQL",
    proofEs:
      "Transacciones atómicas anti race-conditions en producción (+20k DAU) y catálogos de auditoría contable en PG 18.",
    proofEn:
      "Atomic SQL transactions preventing race conditions at 20k+ DAU and financial audit schemas on PG 18.",
  },
  {
    name: "Node.js",
    layer: "backend",
    category: "BFF & Runtime",
    accent: "text-emerald-600 dark:text-emerald-400",
    glow: "group-hover:shadow-[0_12px_32px_-10px_rgba(16,185,129,0.28)]",
    contextEs: "Streams & Crypto",
    contextEn: "Streams & Crypto",
    proofEs:
      "Fan-out multi-suscriptor de Server-Sent Events (SSE), verificación HMAC (crypto.timingSafeEqual) y colas serializadas.",
    proofEn:
      "Multi-subscriber Server-Sent Events (SSE) fan-out, crypto.timingSafeEqual HMAC verification, and serialized queues.",
  },
  {
    name: "FastAPI",
    layer: "backend",
    category: "Python Services",
    accent: "text-teal-600 dark:text-teal-400",
    glow: "group-hover:shadow-[0_12px_32px_-10px_rgba(20,184,166,0.28)]",
    contextEs: "Auth & Endpoints",
    contextEn: "Auth & Endpoints",
    proofEs:
      "Integración de BFF Next.js con microservicios FastAPI para autenticación, hashing y procesamiento documental.",
    proofEn:
      "Next.js BFF integration with FastAPI microservices for authentication, hashing, and document pipelines.",
  },
  {
    name: "n8n",
    layer: "ai",
    category: "Workflow Orchestration",
    accent: "text-rose-600 dark:text-rose-400",
    glow: "group-hover:shadow-[0_12px_32px_-10px_rgba(244,63,94,0.28)]",
    contextEs: "Pipelines en Vivo",
    contextEn: "Live Pipelines",
    proofEs:
      "Sincronización bidireccional mediante webhooks autenticados y eventos SSE entre flujos multi-paso de n8n y Frontend.",
    proofEn:
      "Bidirectional sync via authenticated webhooks and SSE events between multi-step n8n pipelines and Frontend.",
  },
  {
    name: "Python",
    layer: "ai",
    category: "AI & Automation",
    accent: "text-amber-600 dark:text-amber-400",
    glow: "group-hover:shadow-[0_12px_32px_-10px_rgba(217,119,6,0.28)]",
    contextEs: "Gemini API & Data",
    contextEn: "Gemini API & Data",
    proofEs:
      "Integración de agentes de IA (Gemini API), automatización de datos y soporte en servicios de extracción.",
    proofEn:
      "AI agent integration (Gemini API), data automation, and extraction service support.",
  },
  {
    name: "Docker",
    layer: "infra",
    category: "Containers & Gateway",
    accent: "text-sky-600 dark:text-sky-400",
    glow: "group-hover:shadow-[0_12px_32px_-10px_rgba(2,132,199,0.28)]",
    contextEs: "Nginx Gateway & PROD",
    contextEn: "Nginx Gateway & PROD",
    proofEs:
      "Empaquetado de imágenes Linux de producción, montaje de Nginx Gateway unificado y despliegue en entornos aislados.",
    proofEn:
      "Production Linux image builds, unified Nginx Gateway setup, and isolated environment deployments.",
  },
  {
    name: "Git",
    layer: "infra",
    category: "Workflow & Quality",
    accent: "text-orange-600 dark:text-orange-400",
    glow: "group-hover:shadow-[0_12px_32px_-10px_rgba(234,88,12,0.28)]",
    contextEs: "PR Reviews & CI",
    contextEn: "PR Reviews & CI",
    proofEs:
      "Flujos estrictos con Code Reviews, squash merging, auditoría de regresiones y control de calidad pre-despliegue.",
    proofEn:
      "Strict PR Code Reviews, squash merging, regression auditing, and pre-deployment quality gates.",
  },
];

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
              onClick={() => setActiveLayer(layer.id)}
              className={`relative cursor-pointer rounded-full px-3.5 py-1.5 font-mono text-xs font-medium transition-colors ${
                isActive
                  ? "text-white dark:text-[#0B0D1A]"
                  : "border border-[#E7E2D8] bg-white/70 text-stone-600 hover:border-amber-600/50 hover:text-stone-900 dark:border-violet-400/20 dark:bg-[#121528]/70 dark:text-slate-300 dark:hover:border-violet-400/50 dark:hover:text-white"
              }`}
            >
              {isActive ? (
                <m.span
                  layoutId="tech-layer-pill"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  className="absolute inset-0 -z-10 rounded-full bg-amber-700 dark:bg-violet-300"
                />
              ) : null}
              <span>{layer.label}</span>
            </button>
          );
        })}
      </div>

      {/* Inspector interactivo en vivo de la tecnología seleccionada */}
      <AnimatePresence mode="wait">
        <m.div
          key={selectedTech.name}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="rounded-2xl border border-[#E7E2D8] bg-white/90 px-4 py-3.5 shadow-2xs backdrop-blur-xs dark:border-violet-400/25 dark:bg-[#121528]/90 dark:shadow-[inset_0_1px_0_rgba(167,139,250,0.12)]"
        >
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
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

            <div className="hidden shrink-0 items-center gap-1.5 font-mono text-[11px] text-stone-400 sm:flex dark:text-slate-400">
              <Terminal size={13} className="text-amber-600 dark:text-violet-400" />
              <span>{isEn ? "Click any card" : "Toca cualquier card"}</span>
            </div>
          </div>
        </m.div>
      </AnimatePresence>

      {/* Grid interactivo de tecnologías con micro-animaciones */}
      <m.div
        layout
        className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4"
      >
        <AnimatePresence>
          {filteredItems.map((tech, index) => {
            const isSelected = selectedTech.name === tech.name;
            return (
              <m.button
                key={tech.name}
                layout
                type="button"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{
                  duration: 0.25,
                  delay: index * 0.025,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setSelectedTech(tech)}
                className={`group relative flex cursor-pointer flex-col items-start overflow-hidden rounded-2xl border p-3.5 sm:p-4 text-left transition-all duration-300 ${tech.glow} ${
                  isSelected
                    ? "border-amber-600/80 bg-white ring-1 ring-amber-600/20 dark:border-violet-400 dark:bg-[#161A33] dark:ring-violet-400/30"
                    : "border-[#E7E2D8] bg-white/85 hover:border-stone-300 dark:border-violet-400/15 dark:bg-[#121528]/80 dark:hover:border-violet-400/40"
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E7E2D8] bg-[#FBF8F3] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3 dark:border-violet-400/20 dark:bg-[#0B0D1A]">
                    <TechLogo name={tech.name} className={`h-5 w-5 ${tech.accent}`} />
                  </div>
                  {isSelected ? (
                    <Sparkles
                      size={14}
                      className="text-amber-600 dark:text-violet-300"
                    />
                  ) : null}
                </div>

                <p className="mt-2.5 text-sm font-bold tracking-tight text-stone-900 dark:text-violet-50">
                  {tech.name}
                </p>
                <p className="mt-0.5 font-mono text-[11px] text-stone-500 dark:text-slate-400">
                  {tech.category}
                </p>

                <span className="mt-2 inline-flex items-center rounded-md bg-[#FBF8F3] px-2 py-0.5 font-mono text-[10px] font-medium text-amber-800 dark:bg-[#0B0D1A] dark:text-violet-300">
                  {isEn ? tech.contextEn : tech.contextEs}
                </span>
              </m.button>
            );
          })}
        </AnimatePresence>
      </m.div>
    </div>
  );
}
