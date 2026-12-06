"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, m } from "framer-motion";
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Database,
  Lock,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { useLocale } from "@/shared/contexts/LocaleContext";
import { EASE_OUT_EXPO } from "@/shared/motion/MotionPrimitives";
import { SectionHeader } from "@/shared/ui/SectionHeader";

type BlueprintId = "bff" | "sse" | "quality";

interface BlueprintSpec {
  id: BlueprintId;
  tabLabelEs: string;
  tabLabelEn: string;
  titleEs: string;
  titleEn: string;
  summaryEs: string;
  summaryEn: string;
  pillars: {
    code: string;
    titleEs: string;
    titleEn: string;
    detailEs: string;
    detailEn: string;
  }[];
  checklistEs: string[];
  checklistEn: string[];
}

const BLUEPRINTS: BlueprintSpec[] = [
  {
    id: "bff",
    tabLabelEs: "BFF & Zero-Trust",
    tabLabelEn: "BFF & Zero-Trust",
    titleEs: "Capa BFF Segura + Hasura-First",
    titleEn: "Zero-Trust BFF + Hasura-First",
    summaryEs:
      "Aislamiento total del navegador frente a secretos y SQL directo mediante Next.js App Router, sesiones HttpOnly y Stored Procedures tipados.",
    summaryEn:
      "Full browser isolation from secrets and raw SQL using Next.js App Router, HttpOnly sessions, and typed Stored Procedures.",
    pillars: [
      {
        code: "01",
        titleEs: "Cookies HttpOnly & RBAC",
        titleEn: "HttpOnly Cookies & RBAC",
        detailEs:
          "Ningún token sensible vive en localStorage. Las rutas API validan rol y firma HMAC con crypto.timingSafeEqual.",
        detailEn:
          "Zero sensitive tokens in localStorage. API routes enforce roles and HMAC verification via crypto.timingSafeEqual.",
      },
      {
        code: "02",
        titleEs: "15/15 Stored Procedures",
        titleEn: "15/15 Stored Procedures",
        detailEs:
          "Contratos SQL deterministas detrás de Hasura GraphQL con permisos M2M RS256 sin exponer tablas crudas.",
        detailEn:
          "Deterministic SQL contracts behind Hasura GraphQL with M2M RS256 permissions without exposing raw tables.",
      },
      {
        code: "03",
        titleEs: "Transacciones Atómicas",
        titleEn: "Atomic Transactions",
        detailEs:
          "Operaciones críticas de saldo o canje ejecutadas en una única transacción para impedir race conditions.",
        detailEn:
          "Critical balance and redemption flows executed inside single atomic transactions to prevent race conditions.",
      },
    ],
    checklistEs: [
      "Cero credenciales o queries SQL en el bundle cliente",
      "Validación estricta de entrada en cada Route Handler",
      "Contratos compartidos TypeScript de extremo a extremo",
    ],
    checklistEn: [
      "Zero credentials or SQL queries in client bundles",
      "Strict input validation on every Route Handler",
      "End-to-end shared TypeScript contracts",
    ],
  },
  {
    id: "sse",
    tabLabelEs: "IA & Streaming SSE",
    tabLabelEn: "AI & SSE Streaming",
    titleEs: "Pipelines n8n + Hidratación 0 F5",
    titleEn: "n8n Pipelines + 0-Reload Hydration",
    summaryEs:
      "Sincronización bidireccional en vivo entre flujos de agentes IA en n8n y la interfaz React 19 sin recargas ni fugas entre pestañas.",
    summaryEn:
      "Real-time bidirectional sync between n8n AI agent workflows and React 19 UI with zero manual reloads and zero state bleed.",
    pillars: [
      {
        code: "01",
        titleEs: "Túnel Dual SSE & Keep-Alive 15s",
        titleEn: "Dual SSE Tunnel & 15s Keep-Alive",
        detailEs:
          "Escucha paralela por jobId y UUID con latidos cada 15s, cabeceras anti-buffering (HTTP/3 QUIC) y cola serializada sin recargas (0 F5).",
        detailEn:
          "Parallel jobId + UUID stream listening with 15s Keep-Alive heartbeats, anti-buffering headers (HTTP/3 QUIC), and serialized queue (0 F5).",
      },
      {
        code: "02",
        titleEs: "Webhooks Autenticados",
        titleEn: "Authenticated Webhooks",
        detailEs:
          "Callbacks de n8n validados criptográficamente antes de emitir actualizaciones hacia el cliente.",
        detailEn:
          "n8n callbacks cryptographically verified before dispatching live updates to connected clients.",
      },
      {
        code: "03",
        titleEs: "useSyncExternalStore",
        titleEn: "useSyncExternalStore",
        detailEs:
          "Suscripciones limpias sin efectos en cascada ni renders innecesarios al cambiar de vista.",
        detailEn:
          "Clean external store subscriptions without cascading useEffect chains or stale renders.",
      },
    ],
    checklistEs: [
      "Desconexión automática y cleanup en desmontaje",
      "Reconexión resiliente ante cortes de red",
      "Estado aislado por entidad y subdocumento",
    ],
    checklistEn: [
      "Automatic stream cleanup on component unmount",
      "Resilient reconnection on transient network drops",
      "Deterministic state isolation per entity/subdocument",
    ],
  },
  {
    id: "quality",
    tabLabelEs: "Quality Gates & 60fps",
    tabLabelEn: "Quality Gates & 60fps",
    titleEs: "Arquitectura Modular & Performance",
    titleEn: "Modular Architecture & Performance",
    summaryEs:
      "Código mantenible pensado a largo plazo: archivos pequeños, build estricto con 0 errores y animaciones GPU a 60fps.",
    summaryEn:
      "Long-term maintainable codebase: focused modules, zero-error strict builds, and 60fps GPU-only animations.",
    pillars: [
      {
        code: "01",
        titleEs: "De God Files a Features",
        titleEn: "From God Files to Features",
        detailEs:
          "Refactorización de componentes monolíticos (1,784 → 692 líneas) hacia dominios desacoplados.",
        detailEn:
          "Refactoring monolithic components (1,784 → 692 lines) into decoupled domain features.",
      },
      {
        code: "02",
        titleEs: "Caché FNV-1a & O(N²) → Map",
        titleEn: "FNV-1a Cache & O(N²) → Map",
        detailEs:
          "Particionamiento por unidad lógica de subdocumento, hash determinista de contenido e indexación Map de complejidad lineal.",
        detailEn:
          "Logical subdocument partitioning, deterministic content hashing, and linear Map indexing.",
      },
      {
        code: "03",
        titleEs: "Animaciones GPU 60fps",
        titleEn: "60fps GPU Animations",
        detailEs:
          "LazyMotion + transform/opacity + Canvas offscreen con DPR capado y pausa automática cuando no está visible.",
        detailEn:
          "LazyMotion + transform/opacity + offscreen Canvas with capped DPR and automatic pause when hidden.",
      },
    ],
    checklistEs: [
      "Respeta prefers-reduced-motion en todo el sitio",
      "Cero layout thrashing en scroll o resize",
      "Arquitectura Feature-Sliced lista para escalar",
    ],
    checklistEn: [
      "Respects prefers-reduced-motion site-wide",
      "Zero layout thrashing on scroll or resize",
      "Scalable Feature-Sliced folder architecture",
    ],
  },
];

export function EngineeringPageClient() {
  const { locale } = useLocale();
  const isEn = locale === "en";
  const [activeId, setActiveId] = useState<BlueprintId>("bff");

  const activeSpec =
    BLUEPRINTS.find((bp) => bp.id === activeId) ?? BLUEPRINTS[0]!;

  const icons: Record<BlueprintId, typeof Lock> = {
    bff: Lock,
    sse: Activity,
    quality: Cpu,
  };

  return (
    <section className="pb-12 pt-20 sm:pb-14 sm:pt-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          as="h1"
          title={isEn ? "Engineering Blueprints" : "Estándares de Ingeniería"}
          subtitle={
            isEn
              ? "How I design, secure, and ship modular production systems"
              : "Cómo diseño, aseguro y llevo a producción sistemas modulares"
          }
        />

        {/* Tabs de Blueprints */}
        <div className="mt-5 flex justify-center">
          <div className="relative z-0 inline-flex flex-wrap items-center justify-center gap-1 rounded-2xl border border-[#E7E2D8] bg-white/85 p-1 shadow-2xs dark:border-violet-400/20 dark:bg-[#121528]/85">
            {BLUEPRINTS.map((bp) => {
              const Icon = icons[bp.id];
              const isSelected = bp.id === activeId;
              return (
                <button
                  key={bp.id}
                  type="button"
                  onClick={() => setActiveId(bp.id)}
                  className={`relative flex cursor-pointer items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors sm:px-4 sm:text-sm ${
                    isSelected
                      ? "text-white dark:text-[#0B0D1A]"
                      : "text-stone-600 hover:text-stone-900 dark:text-slate-300 dark:hover:text-white"
                  }`}
                >
                  {isSelected ? (
                    <m.span
                      layoutId="engineering-blueprint-tab"
                      transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                      className="absolute inset-0 -z-10 rounded-xl bg-stone-900 dark:bg-violet-300"
                    />
                  ) : null}
                  <Icon size={14} />
                  <span>{isEn ? bp.tabLabelEn : bp.tabLabelEs}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Contenido interactivo */}
        <AnimatePresence mode="wait">
          <m.div
            key={activeSpec.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
            className="mt-6 space-y-5"
          >
            {/* Cabecera del Blueprint */}
            <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E7E2D8] bg-white/90 p-5 shadow-2xs sm:flex-row sm:items-center dark:border-violet-400/20 dark:bg-[#121528]/85">
              <div className="max-w-2xl">
                <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-amber-700 dark:text-violet-300">
                  <Database size={13} />
                  <span>
                    {isEn ? "Production Pattern" : "Patrón de Producción"}
                  </span>
                </div>
                <h2 className="mt-1 text-lg font-bold text-stone-900 sm:text-xl dark:text-violet-50">
                  {isEn ? activeSpec.titleEn : activeSpec.titleEs}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-stone-600 sm:text-sm dark:text-slate-300">
                  {isEn ? activeSpec.summaryEn : activeSpec.summaryEs}
                </p>
              </div>

              <Link
                href="/experiencia/pinax-platform"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[#D6CFC3] bg-[#FBF8F3] px-4 py-2 text-xs font-semibold text-stone-900 transition-colors hover:border-stone-900 hover:bg-stone-900 hover:text-white dark:border-violet-400/25 dark:bg-[#0B0D1A] dark:text-violet-100 dark:hover:border-violet-300 dark:hover:bg-violet-300 dark:hover:text-[#0B0D1A]"
              >
                <span>
                  {isEn ? "See applied in PINAX" : "Ver aplicado en PINAX"}
                </span>
                <ArrowRight size={13} />
              </Link>
            </div>

            {/* 3 Pilares */}
            <div className="grid gap-4 md:grid-cols-3">
              {activeSpec.pillars.map((pillar) => (
                <div
                  key={pillar.code}
                  className="rounded-2xl border border-[#E7E2D8] bg-white/90 p-5 dark:border-violet-400/20 dark:bg-[#121528]/85"
                >
                  <span className="inline-block rounded-md bg-[#FBF8F3] px-2 py-0.5 font-mono text-[11px] font-bold text-amber-700 dark:bg-[#0B0D1A] dark:text-violet-300">
                    {pillar.code}
                  </span>
                  <h3 className="mt-2.5 text-sm font-bold text-stone-900 sm:text-base dark:text-violet-50">
                    {isEn ? pillar.titleEn : pillar.titleEs}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-stone-600 sm:text-sm dark:text-slate-300">
                    {isEn ? pillar.detailEn : pillar.detailEs}
                  </p>
                </div>
              ))}
            </div>

            {/* Checklist de verificación */}
            <div className="flex flex-col justify-between gap-3 rounded-2xl border border-[#E7E2D8] bg-white/85 px-5 py-4 sm:flex-row sm:items-center dark:border-violet-400/20 dark:bg-[#121528]/85">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                {(isEn ? activeSpec.checklistEn : activeSpec.checklistEs).map(
                  (check) => (
                    <span
                      key={check}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-700 dark:text-slate-200"
                    >
                      <CheckCircle2
                        size={14}
                        className="shrink-0 text-emerald-600 dark:text-emerald-400"
                      />
                      <span>{check}</span>
                    </span>
                  )
                )}
              </div>

              <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[11px] text-stone-500 dark:text-slate-400">
                <ShieldCheck
                  size={14}
                  className="text-amber-700 dark:text-violet-300"
                />
                <Terminal size={12} />
                <span>CI Ready</span>
              </span>
            </div>
          </m.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
