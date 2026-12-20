"use client";

import Image from "next/image";
import Link from "next/link";
import { useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Bug,
  GitPullRequest,
  Layers,
  ShieldCheck,
} from "lucide-react";
import { useLocale } from "@/shared/contexts/LocaleContext";
import { useTheme } from "@/shared/contexts/ThemeContext";
import {
  Reveal,
  SpotlightCard,
  StaggerGroup,
  StaggerItem,
} from "@/shared/motion/MotionPrimitives";

interface PlaybookItem {
  id: string;
  imageSrc: string;
  imageNightSrc: string;
  icon: typeof GitPullRequest;
  tagEs: string;
  tagEn: string;
  titleEs: string;
  titleEn: string;
  descriptionEs: string;
  descriptionEn: string;
}

const PLAYBOOK_ITEMS: PlaybookItem[] = [
  {
    id: "architecture",
    imageSrc: "/images/exp-playbook-architecture.jpg",
    imageNightSrc: "/images/exp-playbook-architecture-night.jpg",
    icon: GitPullRequest,
    tagEs: "PR Reviews & Modularidad",
    tagEn: "PR Reviews & Modularity",
    titleEs: "De Caos a Arquitectura Limpia",
    titleEn: "From Chaos to Clean Architecture",
    descriptionEs:
      "Entrego Pull Requests pequeños, tipados en TypeScript estricto y desacoplados por dominio para que cualquier ingeniero del equipo pueda iterar sin regresiones.",
    descriptionEn:
      "I ship focused, strictly typed Pull Requests decoupled by domain so any engineer on the team can iterate safely without regressions.",
  },
  {
    id: "debugging",
    imageSrc: "/images/exp-playbook-debugging.jpg",
    imageNightSrc: "/images/exp-playbook-debugging-night.jpg",
    icon: Bug,
    tagEs: "Causa Raíz en Producción",
    tagEn: "Production Root-Cause",
    titleEs: "Diagnóstico sin Parches",
    titleEn: "Root-Cause Debugging",
    descriptionEs:
      "Resuelvo incidencias críticas (race conditions, cortes SSE HTTP/3, concurrencia SQL) trazando la causa raíz real en lugar de esconder síntomas en el cliente.",
    descriptionEn:
      "I resolve critical incidents (race conditions, HTTP/3 SSE drops, SQL concurrency) by tracing the true root cause instead of patching symptoms on the client.",
  },
  {
    id: "collaboration",
    imageSrc: "/images/exp-playbook-collaboration.jpg",
    imageNightSrc: "/images/exp-playbook-collaboration-night.jpg",
    icon: Layers,
    tagEs: "Trabajo Remoto en 4 Capas",
    tagEn: "4-Layer Remote Sync",
    titleEs: "Autonomía en Equipos Distribuidos",
    titleEn: "Autonomous Remote Ownership",
    descriptionEs:
      "Coordino contratos claros entre Frontend, Backend, Base de Datos e IA/n8n con comunicación asíncrona efectiva y cero micro-gestión.",
    descriptionEn:
      "I align crisp contracts across Frontend, Backend, Database, and AI/n8n layers with clear async communication and zero micromanagement.",
  },
];

export function ExperienceShowcaseBanner() {
  const { locale } = useLocale();
  const isEn = locale === "en";
  const prefersReducedMotion = useReducedMotion();

  const metrics = [
    {
      value: "42+",
      label: isEn ? "Prod Issues Solved" : "Issues en Producción",
    },
    {
      value: "+20k",
      label: isEn ? "Daily Active Users" : "Usuarios Diarios",
    },
    {
      value: "15/15",
      label: "Hasura SPs",
    },
    {
      value: "0",
      label: isEn ? "Client Secrets" : "Secretos en Cliente",
    },
  ];

  return (
    <Reveal className="mt-6">
      <div className="overflow-hidden rounded-3xl border border-[#E7E2D8] bg-white/90 shadow-[0_18px_45px_-28px_rgba(28,25,23,0.16)] backdrop-blur-xs dark:border-violet-400/20 dark:bg-[#121528]/90 dark:shadow-[0_18px_50px_-26px_rgba(139,92,246,0.22)]">
        <div className="grid items-stretch lg:grid-cols-12">
          {/* 16:9 Twilight Production Showcase Video Loop */}
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0B0D1A] lg:col-span-7 lg:aspect-auto lg:min-h-[300px]">
            <Image
              src="/images/exp-showcase-poster.jpg"
              alt={
                isEn
                  ? "Gabriel González overseeing production deployment pipelines in his Lo-Fi studio"
                  : "Gabriel González supervisando despliegues en producción desde su estudio Lo-Fi"
              }
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover"
            />

            {!prefersReducedMotion ? (
              <video
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                poster="/images/exp-showcase-poster.jpg"
                aria-label={
                  isEn
                    ? "Gabriel González production engineering studio loop"
                    : "Animación del estudio de ingeniería en producción de Gabriel González"
                }
                className="relative z-10 h-full w-full object-cover"
              >
                <source src="/videos/exp-showcase-loop.mp4" type="video/mp4" />
              </video>
            ) : null}

            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-20 bg-gradient-to-t from-stone-950/65 via-stone-950/20 to-transparent" />
            <div className="absolute bottom-3.5 left-3.5 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-stone-950/75 px-3 py-1 font-mono text-[11px] font-semibold text-white backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span>
                {isEn
                  ? "Production Track Record · Ship & Scale"
                  : "Historial en Producción · Entrega & Escala"}
              </span>
            </div>
          </div>

          {/* Consolidated Executive Summary */}
          <div className="flex flex-col justify-between p-5 sm:p-6 lg:col-span-5">
            <div className="space-y-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E7E2D8] bg-[#FBF8F3] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-amber-800 dark:border-violet-400/25 dark:bg-[#0B0D1A] dark:text-violet-300">
                <ShieldCheck size={12} />
                <span>{isEn ? "Engineering in Action" : "Ingeniería en Acción"}</span>
              </span>

              <h2 className="text-lg font-bold leading-snug tracking-tight text-stone-900 sm:text-xl dark:text-violet-50">
                {isEn
                  ? "Real production ownership across finance, AI, and high-traffic apps"
                  : "Experiencia real liderando código en producción: finanzas, IA y alto tráfico"}
              </h2>

              <p className="text-xs leading-relaxed text-stone-600 dark:text-slate-300">
                {isEn
                  ? "Click any project card below to inspect architecture decisions, before/after refactors, and sanitized incident resolutions."
                  : "Haz clic en cualquiera de las tarjetas de abajo para explorar decisiones de arquitectura, comparativas antes/después y resoluciones reales."}
              </p>

              <div className="grid grid-cols-2 gap-2 pt-1">
                {metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-xl border border-[#E7E2D8] bg-[#FBF8F3]/85 px-3 py-2 dark:border-violet-400/15 dark:bg-[#0B0D1A]/85"
                  >
                    <p className="font-mono text-sm font-bold text-amber-700 dark:text-violet-300">
                      {m.value}
                    </p>
                    <p className="truncate text-[10px] font-medium text-stone-500 dark:text-slate-400">
                      {m.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 border-t border-[#E7E2D8] pt-3.5 dark:border-violet-400/15">
              <Link
                href="/experiencia/pinax-platform"
                className="group inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-stone-900 px-4 py-2.5 text-xs font-semibold text-white transition-all duration-150 ease-out hover:-translate-y-0.5 hover:bg-stone-800 dark:bg-violet-400 dark:text-[#0B0D1A] dark:hover:bg-violet-300"
              >
                <span>
                  {isEn
                    ? "Inspect Flagship Case Study (PINAX)"
                    : "Explorar Caso Principal (PINAX)"}
                </span>
                <ArrowUpRight
                  size={14}
                  className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

export function ExperiencePlaybookSection() {
  const { locale } = useLocale();
  const { theme } = useTheme();
  const isEn = locale === "en";
  const isNight = theme === "dark";

  return (
    <div className="mt-10 space-y-5">
      <Reveal className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-amber-700 dark:text-violet-300">
            {isEn ? "Engineering Playbook" : "Forma de Trabajo"}
          </p>
          <h2 className="mt-1 text-xl font-bold tracking-tight text-stone-900 sm:text-2xl dark:text-violet-50">
            {isEn
              ? "How I operate inside a real engineering team"
              : "Cómo trabajo dentro de un equipo real"}
          </h2>
        </div>
        <p className="max-w-md text-xs text-stone-500 dark:text-slate-400">
          {isEn
            ? "Beyond frameworks: habits that keep production stable and teams moving fast."
            : "Más allá de las herramientas: hábitos que mantienen producción estable y al equipo avanzando."}
        </p>
      </Reveal>

      <StaggerGroup className="grid gap-5 md:grid-cols-3">
        {PLAYBOOK_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <StaggerItem key={item.id} className="h-full">
              <SpotlightCard className="group flex h-full flex-col overflow-hidden transition-all duration-150 ease-out hover:-translate-y-0.5">
                <div className="relative aspect-[3/2] w-full overflow-hidden border-b border-[#E7E2D8] bg-[#FBF8F3] dark:border-violet-400/20 dark:bg-[#0B0D1A]">
                  <Image
                    src={item.imageSrc}
                    alt={isEn ? item.titleEn : item.titleEs}
                    fill
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />
                  <Image
                    src={item.imageNightSrc}
                    alt=""
                    aria-hidden="true"
                    fill
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className={`object-cover transition-[opacity,transform] duration-500 ease-out group-hover:scale-[1.03] ${
                      isNight ? "opacity-100" : "opacity-0"
                    }`}
                  />
                </div>

                <div className="flex flex-1 flex-col p-4 sm:p-5">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[#E7E2D8] bg-[#FBF8F3] text-amber-700 dark:border-violet-400/25 dark:bg-[#0B0D1A] dark:text-violet-300">
                      <Icon size={14} />
                    </span>
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-amber-700 dark:text-violet-300">
                      {isEn ? item.tagEn : item.tagEs}
                    </span>
                  </div>

                  <h3 className="mt-2.5 text-base font-bold tracking-tight text-stone-900 dark:text-violet-50">
                    {isEn ? item.titleEn : item.titleEs}
                  </h3>
                  <p className="mt-1.5 flex-1 text-xs leading-relaxed text-stone-600 dark:text-slate-300">
                    {isEn ? item.descriptionEn : item.descriptionEs}
                  </p>
                </div>
              </SpotlightCard>
            </StaggerItem>
          );
        })}
      </StaggerGroup>
    </div>
  );
}
