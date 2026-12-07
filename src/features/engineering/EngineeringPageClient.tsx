"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, m } from "framer-motion";
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Database,
  GitCompare,
  Layers,
  Lock,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";
import { useLocale } from "@/shared/contexts/LocaleContext";
import { EASE_OUT_EXPO, SpotlightCard } from "@/shared/motion/MotionPrimitives";
import { SectionHeader } from "@/shared/ui/SectionHeader";

type LabTab = "simulator" | "comparator" | "standards";
type SimScenario = "zero-trust" | "sse-stream";
type StandardCategory = "all" | "security" | "performance" | "architecture";

interface PipelineNode {
  id: string;
  step: number;
  titleEs: string;
  titleEn: string;
  subtitleEs: string;
  subtitleEn: string;
  badge: string;
  detailEs: string;
  detailEn: string;
  icon: typeof Lock;
}

const PIPELINE_NODES: PipelineNode[] = [
  {
    id: "browser",
    step: 0,
    titleEs: "Browser UI (React 19)",
    titleEn: "Browser UI (React 19)",
    subtitleEs: "useSyncExternalStore · 0 Secretos",
    subtitleEn: "useSyncExternalStore · 0 Secrets",
    badge: "Client",
    detailEs:
      "Renderizado reactivo aislado por subdocumento y caché FNV-1a. Sin tokens en localStorage ni queries SQL expuestas.",
    detailEn:
      "Reactive rendering isolated per subdocument with FNV-1a cache. Zero tokens in localStorage and zero exposed SQL.",
    icon: Layers,
  },
  {
    id: "bff",
    step: 1,
    titleEs: "Next.js BFF (App Router)",
    titleEn: "Next.js BFF (App Router)",
    subtitleEs: "HttpOnly · timingSafeEqual · RBAC",
    subtitleEn: "HttpOnly · timingSafeEqual · RBAC",
    badge: "Zero-Trust",
    detailEs:
      "Valida sesión HttpOnly, firma HMAC en tiempo constante y enruta mutaciones hacia la capa de datos o SSE.",
    detailEn:
      "Validates HttpOnly session, constant-time HMAC signatures, and routes mutations to data or SSE streams.",
    icon: Lock,
  },
  {
    id: "hasura",
    step: 2,
    titleEs: "Hasura + 15/15 SPs",
    titleEn: "Hasura + 15/15 SPs",
    subtitleEs: "M2M RS256 · Transacción Atómica",
    subtitleEn: "M2M RS256 · Atomic Transaction",
    badge: "Data",
    detailEs:
      "Contratos deterministas vía Stored Procedures en PostgreSQL sin exponer tablas crudas ni permitir race conditions.",
    detailEn:
      "Deterministic contracts via PostgreSQL Stored Procedures without exposing raw tables or allowing race conditions.",
    icon: Database,
  },
  {
    id: "n8n",
    step: 3,
    titleEs: "n8n IA + Túnel SSE",
    titleEn: "n8n AI + SSE Tunnel",
    subtitleEs: "Keep-Alive 15s · HTTP/3 QUIC",
    subtitleEn: "15s Keep-Alive · HTTP/3 QUIC",
    badge: "0 F5",
    detailEs:
      "Orquestación asíncrona de agentes IA con streaming dual (jobId/UUID) y cola serializada sin recargas manuales.",
    detailEn:
      "Async AI agent orchestration with dual streaming (jobId/UUID) and serialized queue with zero manual reloads.",
    icon: Activity,
  },
];

const SIM_LOGS: Record<
  SimScenario,
  {
    labelEs: string;
    labelEn: string;
    steps: {
      node: number;
      latency: string;
      logEs: string;
      logEn: string;
    }[];
  }
> = {
  "zero-trust": {
    labelEs: "Simular Request Zero-Trust",
    labelEn: "Simulate Zero-Trust Request",
    steps: [
      {
        node: 0,
        latency: "4ms",
        logEs: "[UI] POST /api/bff/action (cookie HttpOnly adjunta, 0 secretos en payload)",
        logEn: "[UI] POST /api/bff/action (HttpOnly cookie attached, 0 secrets in payload)",
      },
      {
        node: 1,
        latency: "11ms",
        logEs: "[BFF] Sesión verificada · RBAC OK · firma HMAC validada (timingSafeEqual)",
        logEn: "[BFF] Session verified · RBAC OK · HMAC signature verified (timingSafeEqual)",
      },
      {
        node: 2,
        latency: "18ms",
        logEs: "[Hasura] M2M RS256 -> sp_execute_atomic_tx() -> Commit 200 OK",
        logEn: "[Hasura] M2M RS256 -> sp_execute_atomic_tx() -> Commit 200 OK",
      },
      {
        node: 3,
        latency: "6ms",
        logEs: "[UI Sync] Estado hidratado determinísticamente vía Map + hash FNV-1a",
        logEn: "[UI Sync] State deterministically hydrated via Map + FNV-1a hash",
      },
    ],
  },
  "sse-stream": {
    labelEs: "Simular Stream SSE 0-F5",
    labelEn: "Simulate 0-F5 SSE Stream",
    steps: [
      {
        node: 0,
        latency: "3ms",
        logEs: "[UI] Suscripción useSyncExternalStore abierta (jobId + UUID dual)",
        logEn: "[UI] useSyncExternalStore subscription opened (dual jobId + UUID)",
      },
      {
        node: 1,
        latency: "9ms",
        logEs: "[BFF] Stream SSE iniciado · X-Accel-Buffering: no · HTTP/3 QUIC safe",
        logEn: "[BFF] SSE stream started · X-Accel-Buffering: no · HTTP/3 QUIC safe",
      },
      {
        node: 2,
        latency: "24ms",
        logEs: "[n8n IA] Agente procesando · heartbeat Keep-Alive 15s emitido sin timeout 524",
        logEn: "[n8n AI] Agent running · 15s Keep-Alive heartbeat emitted avoiding 524 timeout",
      },
      {
        node: 3,
        latency: "5ms",
        logEs: "[UI] Cola serializada aplicada en vivo -> 0 F5 requerido, 0 state bleed",
        logEn: "[UI] Serialized queue applied live -> 0 F5 required, 0 state bleed",
      },
    ],
  },
};

interface ComparatorCase {
  id: string;
  tag: string;
  titleEs: string;
  titleEn: string;
  beforeMetric: string;
  afterMetric: string;
  beforeEs: string;
  beforeEn: string;
  afterEs: string;
  afterEn: string;
}

const COMPARATOR_CASES: ComparatorCase[] = [
  {
    id: "monolith",
    tag: "SRP & Modularidad",
    titleEs: "De God File Monolítico a Dominios",
    titleEn: "From Monolithic God File to Domains",
    beforeMetric: "1,784 líneas",
    afterMetric: "692 líneas (-61%)",
    beforeEs:
      "Un solo archivo mezclaba estado global, llamadas fetch, reglas de negocio y UI compleja, provocando regresiones al editar.",
    beforeEn:
      "A single file mixed global state, fetch calls, business rules, and complex UI, causing regressions on every edit.",
    afterEs:
      "Descomposición por Feature-Sliced Design: hooks puros, subcomponentes aislados y contratos TypeScript estrictos.",
    afterEn:
      "Feature-Sliced decomposition: pure hooks, isolated subcomponents, and strict TypeScript contracts.",
  },
  {
    id: "complexity",
    tag: "Algoritmos & Caché",
    titleEs: "Búsqueda O(N²) → Map + FNV-1a",
    titleEn: "O(N²) Lookup → Map + FNV-1a",
    beforeMetric: "O(N²) renders",
    afterMetric: "O(1) lookup",
    beforeEs:
      "Recorridos anidados sobre arrays para conciliar subdocumentos causaban lag perceptible y fugas de estado entre pestañas.",
    beforeEn:
      "Nested array scans to reconcile subdocuments caused noticeable lag and state bleed across tabs.",
    afterEs:
      "Indexación lineal con Map y particionamiento por hash determinista FNV-1a para aislar cada entidad.",
    afterEn:
      "Linear Map indexing and deterministic FNV-1a hash partitioning to isolate every entity.",
  },
  {
    id: "hasura",
    tag: "Zero-Trust Data",
    titleEs: "SQL Directo → 15/15 Hasura SPs",
    titleEn: "Raw SQL → 15/15 Hasura SPs",
    beforeMetric: "Queries acopladas",
    afterMetric: "15/15 SPs + RS256",
    beforeEs:
      "Consultas ad-hoc y exposición parcial de estructura relacional dificultaban auditorías de permisos y transacciones.",
    beforeEn:
      "Ad-hoc queries and partial schema exposure complicated permission audits and atomic transactions.",
    afterEs:
      "Migración completa a 15 Stored Procedures detrás de Hasura M2M RS256 y BFF con sesiones HttpOnly.",
    afterEn:
      "Full migration to 15 Stored Procedures behind Hasura M2M RS256 and HttpOnly BFF sessions.",
  },
  {
    id: "sse",
    tag: "Resiliencia HTTP/3",
    titleEs: "Cortes SSE 524/QUIC → Túnel Dual",
    titleEn: "SSE 524/QUIC Drops → Dual Tunnel",
    beforeMetric: "Requería F5",
    afterMetric: "0 F5 · 15s Ping",
    beforeEs:
      "Timeouts 524 de proxy y buffering en HTTP/3 cortaban la respuesta de agentes IA dejando la UI desincronizada.",
    beforeEn:
      "Proxy 524 timeouts and HTTP/3 buffering dropped AI agent responses, leaving the UI out of sync.",
    afterEs:
      "Túnel dual por jobId/UUID con Keep-Alive cada 15s, cabeceras anti-buffering y cola serializada en cliente.",
    afterEn:
      "Dual jobId/UUID tunnel with 15s Keep-Alive, anti-buffering headers, and serialized client queue.",
  },
];

interface QualityStandard {
  id: string;
  category: Exclude<StandardCategory, "all">;
  metric: string;
  titleEs: string;
  titleEn: string;
  detailEs: string;
  detailEn: string;
}

const QUALITY_STANDARDS: QualityStandard[] = [
  {
    id: "tsc-eslint",
    category: "architecture",
    metric: "0 Errors",
    titleEs: "TypeScript Strict & ESLint Clean",
    titleEn: "TypeScript Strict & ESLint Clean",
    detailEs:
      "Cero casts inseguros, cero warnings bloqueantes y verificación completa previa a cada deploy.",
    detailEn:
      "Zero unsafe casts, zero blocking warnings, and full pre-deploy type verification.",
  },
  {
    id: "secrets",
    category: "security",
    metric: "100% BFF",
    titleEs: "Sanitización Total de Secretos",
    titleEn: "Full Secret Sanitization",
    detailEs:
      "Ninguna API key, IP interna o tabla de base de datos llega al bundle público del navegador.",
    detailEn:
      "Zero API keys, internal IPs, or database table names ever reach the public browser bundle.",
  },
  {
    id: "gpu-fps",
    category: "performance",
    metric: "60 FPS GPU",
    titleEs: "Animaciones Composited + Reduced Motion",
    titleEn: "Composited Animations + Reduced Motion",
    detailEs:
      "Solo transform/opacity con LazyMotion, Canvas con DPR capado y soporte completo de prefers-reduced-motion.",
    detailEn:
      "Transform/opacity only via LazyMotion, DPR-capped Canvas, and full prefers-reduced-motion support.",
  },
  {
    id: "timing-safe",
    category: "security",
    metric: "HMAC + RBAC",
    titleEs: "Validación Criptográfica en Tiempo Constante",
    titleEn: "Constant-Time Cryptographic Validation",
    detailEs:
      "Verificación de webhooks y tokens con crypto.timingSafeEqual y control estricto de roles por ruta.",
    detailEn:
      "Webhook and token checks using crypto.timingSafeEqual with strict per-route role guards.",
  },
  {
    id: "builds",
    category: "architecture",
    metric: "58/58 Builds",
    titleEs: "Integridad de Entrega & Documentación",
    titleEn: "Delivery & Documentation Integrity",
    detailEs:
      "Rutas estáticas verificadas, contratos compartidos y trazabilidad de incidencias resueltas en producción.",
    detailEn:
      "Verified static routes, shared contracts, and traceable production incident resolution.",
  },
  {
    id: "atomic",
    category: "performance",
    metric: "Atomic TX",
    titleEs: "Cero Race Conditions en Concurrencia",
    titleEn: "Zero Concurrency Race Conditions",
    detailEs:
      "Operaciones críticas encapsuladas en transacciones atómicas y colas serializadas en UI.",
    detailEn:
      "Critical operations encapsulated in atomic transactions and serialized UI update queues.",
  },
];

export function EngineeringPageClient() {
  const { locale } = useLocale();
  const isEn = locale === "en";

  const [activeTab, setActiveTab] = useState<LabTab>("simulator");

  // Simulator state
  const [scenario, setScenario] = useState<SimScenario>("zero-trust");
  const [activeNode, setActiveNode] = useState<number>(0);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [logs, setLogs] = useState<
    { node: number; latency: string; text: string }[]
  >([]);
  const timersRef = useRef<number[]>([]);

  // Comparator state ("before" vs "after" per card or global)
  const [compareMode, setCompareMode] = useState<Record<string, "before" | "after">>({
    monolith: "after",
    complexity: "after",
    hasura: "after",
    sse: "after",
  });

  // Standards filter
  const [stdCategory, setStdCategory] = useState<StandardCategory>("all");

  const clearSimTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearSimTimers();
  }, []);

  const runSimulation = (targetScenario: SimScenario) => {
    clearSimTimers();
    setScenario(targetScenario);
    setIsRunning(true);
    setLogs([]);
    setActiveNode(0);

    const steps = SIM_LOGS[targetScenario].steps;
    steps.forEach((stepItem, idx) => {
      const timerId = window.setTimeout(() => {
        setActiveNode(stepItem.node);
        setLogs((prev) => [
          ...prev,
          {
            node: stepItem.node,
            latency: stepItem.latency,
            text: isEn ? stepItem.logEn : stepItem.logEs,
          },
        ]);
        if (idx === steps.length - 1) {
          setIsRunning(false);
        }
      }, idx * 420);
      timersRef.current.push(timerId);
    });
  };

  const resetSimulation = () => {
    clearSimTimers();
    setIsRunning(false);
    setActiveNode(0);
    setLogs([]);
  };

  const selectedNode = PIPELINE_NODES[activeNode] ?? PIPELINE_NODES[0]!;

  const filteredStandards =
    stdCategory === "all"
      ? QUALITY_STANDARDS
      : QUALITY_STANDARDS.filter((item) => item.category === stdCategory);

  const tabs: { id: LabTab; labelEs: string; labelEn: string; icon: typeof Cpu }[] = [
    {
      id: "simulator",
      labelEs: "Simulador 4 Capas",
      labelEn: "4-Layer Simulator",
      icon: Zap,
    },
    {
      id: "comparator",
      labelEs: "Antes → Después",
      labelEn: "Before → After",
      icon: GitCompare,
    },
    {
      id: "standards",
      labelEs: "Radar de Calidad",
      labelEn: "Quality Radar",
      icon: ShieldCheck,
    },
  ];

  return (
    <section className="pb-12 pt-20 sm:pb-14 sm:pt-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          as="h1"
          title={isEn ? "Engineering Lab" : "Laboratorio de Ingeniería"}
          subtitle={
            isEn
              ? "Interactive architecture simulator, real refactoring benchmarks, and production quality gates"
              : "Simulador interactivo de arquitectura, comparativas reales y estándares de producción"
          }
        />

        {/* Tabs principales */}
        <div className="mt-5 flex justify-center">
          <div className="relative z-0 inline-flex flex-wrap items-center justify-center gap-1 rounded-2xl border border-[#E7E2D8] bg-white/85 p-1 shadow-2xs dark:border-violet-400/20 dark:bg-[#121528]/85">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isSelected = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors sm:px-4 sm:text-sm ${
                    isSelected
                      ? "text-white dark:text-[#0B0D1A]"
                      : "text-stone-600 hover:text-stone-900 dark:text-slate-300 dark:hover:text-white"
                  }`}
                >
                  {isSelected ? (
                    <m.span
                      layoutId="engineering-lab-tab"
                      transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                      className="absolute inset-0 -z-10 rounded-xl bg-stone-900 dark:bg-violet-300"
                    />
                  ) : null}
                  <Icon size={14} />
                  <span>{isEn ? tab.labelEn : tab.labelEs}</span>
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {activeTab === "simulator" ? (
            <m.div
              key="simulator"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
              className="mt-6 space-y-5"
            >
              {/* Controles de simulación */}
              <SpotlightCard className="p-5 sm:p-6">
                <div className="flex flex-col justify-between gap-4 border-b border-[#E7E2D8] pb-4 sm:flex-row sm:items-center dark:border-violet-400/15">
                  <div>
                    <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-amber-700 dark:text-violet-300">
                      <Sparkles size={13} />
                      <span>
                        {isEn ? "Live Architecture Flow" : "Flujo de Arquitectura en Vivo"}
                      </span>
                    </p>
                    <h2 className="mt-1 text-base font-bold text-stone-900 sm:text-lg dark:text-violet-50">
                      {isEn
                        ? "Run a simulated request or click any layer to inspect"
                        : "Ejecuta una simulación paso a paso o haz clic en cualquier capa"}
                    </h2>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => runSimulation("zero-trust")}
                      disabled={isRunning}
                      className={`inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-all disabled:opacity-60 ${
                        scenario === "zero-trust" && logs.length > 0
                          ? "bg-amber-700 text-white dark:bg-violet-300 dark:text-[#0B0D1A]"
                          : "bg-stone-900 text-white hover:bg-stone-800 dark:bg-violet-400 dark:text-[#0B0D1A] dark:hover:bg-violet-300"
                      }`}
                    >
                      <Play size={13} />
                      <span>
                        {isEn
                          ? SIM_LOGS["zero-trust"].labelEn
                          : SIM_LOGS["zero-trust"].labelEs}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => runSimulation("sse-stream")}
                      disabled={isRunning}
                      className={`inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition-all disabled:opacity-60 ${
                        scenario === "sse-stream" && logs.length > 0
                          ? "border-amber-700 bg-amber-700/10 text-amber-800 dark:border-violet-300 dark:bg-violet-400/20 dark:text-violet-100"
                          : "border-[#D6CFC3] bg-[#FBF8F3] text-stone-800 hover:border-amber-600 dark:border-violet-400/25 dark:bg-[#0B0D1A] dark:text-violet-200 dark:hover:border-violet-300"
                      }`}
                    >
                      <Activity size={13} />
                      <span>
                        {isEn
                          ? SIM_LOGS["sse-stream"].labelEn
                          : SIM_LOGS["sse-stream"].labelEs}
                      </span>
                    </button>

                    {logs.length > 0 ? (
                      <button
                        type="button"
                        onClick={resetSimulation}
                        aria-label={isEn ? "Reset simulation" : "Reiniciar simulación"}
                        className="inline-flex min-h-[38px] cursor-pointer items-center gap-1 rounded-xl border border-[#E7E2D8] bg-white px-2.5 py-1.5 text-xs font-medium text-stone-600 hover:text-stone-900 dark:border-violet-400/20 dark:bg-[#0B0D1A] dark:text-slate-300 dark:hover:text-white"
                      >
                        <RotateCcw size={13} />
                      </button>
                    ) : null}
                  </div>
                </div>

                {/* Diagrama 4 Nodos */}
                <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {PIPELINE_NODES.map((node, index) => {
                    const Icon = node.icon;
                    const isActive = activeNode === index;
                    const isVisited =
                      logs.some((l) => l.node === index) || isActive;
                    return (
                      <button
                        key={node.id}
                        type="button"
                        onClick={() => setActiveNode(index)}
                        className={`group relative flex cursor-pointer flex-col justify-between rounded-2xl border p-4 text-left transition-all duration-200 ${
                          isActive
                            ? "border-amber-600 bg-amber-50/70 shadow-sm dark:border-violet-300 dark:bg-violet-500/15"
                            : isVisited
                              ? "border-emerald-500/40 bg-white dark:border-emerald-400/30 dark:bg-[#0B0D1A]/80"
                              : "border-[#E7E2D8] bg-[#FBF8F3]/70 hover:border-amber-600/50 dark:border-violet-400/15 dark:bg-[#0B0D1A]/60 dark:hover:border-violet-400/40"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-[#E7E2D8] bg-white text-amber-700 dark:border-violet-400/25 dark:bg-[#121528] dark:text-violet-300">
                            <Icon size={16} />
                          </span>
                          <span className="rounded-md bg-stone-900/5 px-2 py-0.5 font-mono text-[10px] font-bold text-stone-600 dark:bg-violet-400/15 dark:text-violet-200">
                            0{index + 1} · {node.badge}
                          </span>
                        </div>

                        <div className="mt-3">
                          <h3 className="text-sm font-bold text-stone-900 dark:text-violet-50">
                            {isEn ? node.titleEn : node.titleEs}
                          </h3>
                          <p className="mt-0.5 font-mono text-[11px] text-stone-500 dark:text-slate-400">
                            {isEn ? node.subtitleEn : node.subtitleEs}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Inspector de Capa + Mini Consola */}
                <div className="mt-5 grid gap-4 lg:grid-cols-12">
                  <div className="rounded-2xl border border-[#E7E2D8] bg-[#FBF8F3] p-4 lg:col-span-5 dark:border-violet-400/20 dark:bg-[#0B0D1A]">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-amber-700 dark:text-violet-300">
                      {isEn ? "Selected Layer Spec" : "Detalle de Capa Seleccionada"}
                    </p>
                    <h3 className="mt-1 text-sm font-bold text-stone-900 sm:text-base dark:text-violet-50">
                      {isEn ? selectedNode.titleEn : selectedNode.titleEs}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-stone-600 sm:text-sm dark:text-slate-300">
                      {isEn ? selectedNode.detailEn : selectedNode.detailEs}
                    </p>
                    <Link
                      href="/experiencia/pinax-platform"
                      className="mt-3 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-amber-700 hover:underline dark:text-violet-300"
                    >
                      <span>
                        {isEn ? "See production case study" : "Ver caso real en PINAX"}
                      </span>
                      <ArrowRight size={12} />
                    </Link>
                  </div>

                  <div className="rounded-2xl border border-[#E7E2D8] bg-stone-950 p-4 font-mono text-xs text-slate-200 lg:col-span-7 dark:border-violet-400/25">
                    <div className="mb-2.5 flex items-center justify-between border-b border-white/10 pb-2 text-[11px] text-slate-400">
                      <span className="inline-flex items-center gap-1.5">
                        <Terminal size={12} className="text-emerald-400" />
                        <span>gabo-arch-trace.log</span>
                      </span>
                      <span>
                        {isRunning
                          ? isEn
                            ? "executing..."
                            : "ejecutando..."
                          : logs.length > 0
                            ? "200 OK"
                            : "idle"}
                      </span>
                    </div>

                    {logs.length === 0 ? (
                      <p className="py-4 text-slate-400">
                        {isEn
                          ? "> Press 'Simulate Zero-Trust Request' or 'Simulate 0-F5 SSE Stream' to trace execution."
                          : "> Pulsa 'Simular Request Zero-Trust' o 'Simular Stream SSE 0-F5' para trazar la ejecución."}
                      </p>
                    ) : (
                      <div className="space-y-1.5">
                        {logs.map((entry, idx) => (
                          <div
                            key={`${entry.node}-${idx}`}
                            className="flex items-start justify-between gap-2 text-[11px] leading-relaxed"
                          >
                            <span className="text-emerald-300">{entry.text}</span>
                            <span className="shrink-0 rounded bg-white/10 px-1.5 py-0.5 text-[10px] text-amber-300">
                              {entry.latency}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </SpotlightCard>
            </m.div>
          ) : null}

          {activeTab === "comparator" ? (
            <m.div
              key="comparator"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
              className="mt-6 grid gap-4 md:grid-cols-2"
            >
              {COMPARATOR_CASES.map((item) => {
                const mode = compareMode[item.id] ?? "after";
                const isAfter = mode === "after";
                return (
                  <SpotlightCard key={item.id} className="flex flex-col justify-between p-5">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-md bg-[#FBF8F3] px-2 py-0.5 font-mono text-[11px] font-semibold text-amber-700 dark:bg-[#0B0D1A] dark:text-violet-300">
                          {item.tag}
                        </span>

                        <div className="inline-flex rounded-xl border border-[#E7E2D8] bg-[#FBF8F3] p-0.5 dark:border-violet-400/20 dark:bg-[#0B0D1A]">
                          <button
                            type="button"
                            onClick={() =>
                              setCompareMode((prev) => ({
                                ...prev,
                                [item.id]: "before",
                              }))
                            }
                            className={`cursor-pointer rounded-lg px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors ${
                              !isAfter
                                ? "bg-rose-600 text-white"
                                : "text-stone-500 hover:text-stone-900 dark:text-slate-400 dark:hover:text-white"
                            }`}
                          >
                            {isEn ? "Legacy" : "Antes"}
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setCompareMode((prev) => ({
                                ...prev,
                                [item.id]: "after",
                              }))
                            }
                            className={`cursor-pointer rounded-lg px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors ${
                              isAfter
                                ? "bg-emerald-600 text-white"
                                : "text-stone-500 hover:text-stone-900 dark:text-slate-400 dark:hover:text-white"
                            }`}
                          >
                            {isEn ? "Solution" : "Después"}
                          </button>
                        </div>
                      </div>

                      <h3 className="mt-3 text-base font-bold text-stone-900 dark:text-violet-50">
                        {isEn ? item.titleEn : item.titleEs}
                      </h3>

                      <div className="mt-2 inline-flex items-center gap-2 font-mono text-xs">
                        <span
                          className={`rounded-md px-2 py-0.5 font-semibold ${
                            isAfter
                              ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                              : "bg-rose-500/10 text-rose-700 dark:text-rose-300"
                          }`}
                        >
                          {isAfter ? item.afterMetric : item.beforeMetric}
                        </span>
                      </div>

                      <p className="mt-2.5 text-xs leading-relaxed text-stone-600 sm:text-sm dark:text-slate-300">
                        {isAfter
                          ? isEn
                            ? item.afterEn
                            : item.afterEs
                          : isEn
                            ? item.beforeEn
                            : item.beforeEs}
                      </p>
                    </div>
                  </SpotlightCard>
                );
              })}
            </m.div>
          ) : null}

          {activeTab === "standards" ? (
            <m.div
              key="standards"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
              className="mt-6 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E7E2D8] bg-white/85 px-4 py-3 dark:border-violet-400/20 dark:bg-[#121528]/85">
                <div className="flex flex-wrap items-center gap-1.5">
                  {(
                    [
                      { id: "all", es: "Todos", en: "All" },
                      { id: "security", es: "Seguridad", en: "Security" },
                      { id: "performance", es: "Performance", en: "Performance" },
                      { id: "architecture", es: "Arquitectura", en: "Architecture" },
                    ] as const
                  ).map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setStdCategory(cat.id)}
                      className={`cursor-pointer rounded-full px-3 py-1 font-mono text-[11px] font-semibold transition-colors ${
                        stdCategory === cat.id
                          ? "bg-stone-900 text-white dark:bg-violet-300 dark:text-[#0B0D1A]"
                          : "border border-[#E7E2D8] bg-[#FBF8F3] text-stone-600 hover:border-amber-600 dark:border-violet-400/20 dark:bg-[#0B0D1A] dark:text-slate-300"
                      }`}
                    >
                      {isEn ? cat.en : cat.es}
                    </button>
                  ))}
                </div>

                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                  <CheckCircle2 size={14} />
                  <span>{isEn ? "Production Verified" : "Verificado en Producción"}</span>
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {filteredStandards.map((std) => (
                  <SpotlightCard key={std.id} className="p-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-md bg-[#FBF8F3] px-2 py-0.5 font-mono text-[11px] font-bold text-amber-700 dark:bg-[#0B0D1A] dark:text-violet-300">
                        {std.metric}
                      </span>
                      <CheckCircle2
                        size={15}
                        className="text-emerald-600 dark:text-emerald-400"
                      />
                    </div>
                    <h3 className="mt-3 text-sm font-bold text-stone-900 sm:text-base dark:text-violet-50">
                      {isEn ? std.titleEn : std.titleEs}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-stone-600 sm:text-sm dark:text-slate-300">
                      {isEn ? std.detailEn : std.detailEs}
                    </p>
                  </SpotlightCard>
                ))}
              </div>
            </m.div>
          ) : null}
        </AnimatePresence>
      </div>
    </section>
  );
}
