"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Gauge,
  ShieldCheck,
} from "lucide-react";
import { useLocale } from "@/shared/contexts/LocaleContext";
import { useTheme } from "@/shared/contexts/ThemeContext";
import { EASE_OUT_EXPO, Reveal } from "@/shared/motion/MotionPrimitives";

interface ValueScene {
  id: string;
  icon: typeof ShieldCheck;
  tabLabelEs: string;
  tabLabelEn: string;
  eyebrowEs: string;
  eyebrowEn: string;
  titleEs: string;
  titleEn: string;
  descriptionEs: string;
  descriptionEn: string;
  proofEs: string;
  proofEn: string;
  href: string;
  ctaEs: string;
  ctaEn: string;
}

const VALUE_SCENES: ValueScene[] = [
  {
    id: "zero-trust",
    icon: ShieldCheck,
    tabLabelEs: "Zero-Trust BFF",
    tabLabelEn: "Zero-Trust BFF",
    eyebrowEs: "01 · Seguridad & Arquitectura",
    eyebrowEn: "01 · Security & Architecture",
    titleEs: "Aplicaciones Next.js blindadas sin exponer secretos ni datos críticos",
    titleEn: "Hardened Next.js apps with zero client-side secret or SQL exposure",
    descriptionEs:
      "Diseño capas BFF con sesiones HttpOnly, validación criptográfica de webhooks y permisos por rol para que el frontend nunca hable directamente con tablas ni credenciales sensibles.",
    descriptionEn:
      "I architect BFF layers with HttpOnly sessions, cryptographic webhook verification, and strict RBAC so the browser never touches raw tables or sensitive tokens.",
    proofEs: "15/15 Stored Procedures · 0 secretos en cliente",
    proofEn: "15/15 Stored Procedures · 0 client secrets",
    href: "/experiencia/pinax-platform",
    ctaEs: "Ver arquitectura en producción",
    ctaEn: "View production architecture",
  },
  {
    id: "realtime",
    icon: Activity,
    tabLabelEs: "Tiempo Real (0 F5)",
    tabLabelEn: "Real-Time (0 F5)",
    eyebrowEs: "02 · Streaming & Estado Reactivo",
    eyebrowEn: "02 · Streaming & Reactive State",
    titleEs: "Interfaces vivas que se actualizan solas sin recargar la página",
    titleEn: "Live interfaces that stay in sync without a single manual reload",
    descriptionEs:
      "Construyo canales SSE resilientes a proxies HTTP/3 con colas serializadas y aislamiento determinista de estado, eliminando pantallas congeladas y cruces de información entre pestañas.",
    descriptionEn:
      "I build HTTP/3-resilient SSE streams with serialized queues and deterministic state isolation—eliminating frozen loaders and cross-tab state bleed.",
    proofEs: "Keep-Alive 15s · 0 race conditions",
    proofEn: "15s Keep-Alive · 0 race conditions",
    href: "/experiencia/pinax-platform",
    ctaEs: "Explorar resoluciones SSE",
    ctaEn: "Explore SSE resolutions",
  },
  {
    id: "ai-workflows",
    icon: Cpu,
    tabLabelEs: "IA & Automatización",
    tabLabelEn: "AI & Automation",
    eyebrowEs: "03 · Pipelines IA & n8n",
    eyebrowEn: "03 · AI & n8n Pipelines",
    titleEs: "Agentes de IA y flujos n8n conectados con precisión a tu producto",
    titleEn: "AI agents and n8n workflows seamlessly wired into your product UI",
    descriptionEs:
      "Conecto flujos asíncronos de extracción documental e IA (Gemini API + n8n) directamente con la experiencia del usuario, entregando progreso en vivo y manejo honesto de errores.",
    descriptionEn:
      "I connect async document extraction and AI pipelines (Gemini API + n8n) directly to the user experience with live progress feedback and graceful error recovery.",
    proofEs: "Orquestación n8n + Gemini API en vivo",
    proofEn: "Live n8n + Gemini API orchestration",
    href: "/servicios",
    ctaEs: "Cotizar integración IA",
    ctaEn: "Scope an AI integration",
  },
  {
    id: "performance",
    icon: Gauge,
    tabLabelEs: "Escala & Performance",
    tabLabelEn: "Scale & Performance",
    eyebrowEs: "04 · Alto Tráfico & Refactor",
    eyebrowEn: "04 · High Traffic & Refactoring",
    titleEs: "Código limpio y bases de datos rápidas listas para miles de usuarios",
    titleEn: "Clean codebases and fast queries built for thousands of daily users",
    descriptionEs:
      "Transformo monolitos frágiles en módulos mantenibles y optimizo consultas críticas con transacciones SQL atómicas para sostener picos de tráfico sin degradar la experiencia.",
    descriptionEn:
      "I break down fragile monoliths into clean modules and optimize critical database paths with atomic SQL transactions to handle traffic spikes effortlessly.",
    proofEs: "+20k DAU · O(N²) → O(1) · -61% líneas",
    proofEn: "20k+ DAU · O(N²) → O(1) · -61% LOC",
    href: "/experiencia/harrypotterhead-core",
    ctaEs: "Ver caso de alto tráfico",
    ctaEn: "View high-traffic case study",
  },
];

export function HomeValueCarousel() {
  const { locale } = useLocale();
  const { theme } = useTheme();
  const isEn = locale === "en";
  const isNight = theme === "dark";
  const prefersReducedMotion = useReducedMotion();

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const activeScene = VALUE_SCENES[activeIndex] ?? VALUE_SCENES[0]!;
  const activeVideoSrc = isNight
    ? "/videos/home-studio-loop-night.mp4"
    : "/videos/home-studio-loop.mp4";
  const activePosterSrc = isNight
    ? "/images/home-studio-poster-night.jpg"
    : "/images/home-studio-poster.jpg";

  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % VALUE_SCENES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [isPaused, prefersReducedMotion]);

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + VALUE_SCENES.length) % VALUE_SCENES.length
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % VALUE_SCENES.length);
  };

  return (
    <section
      aria-label={isEn ? "What problems I solve" : "Qué problemas resuelvo"}
      className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16"
    >
      <Reveal className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-amber-700 dark:text-violet-300">
            {isEn ? "Core Specialty" : "Especialidad Principal"}
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl dark:text-violet-50">
            {isEn
              ? "What I actually solve for your team"
              : "Lo que resuelvo para tu equipo o producto"}
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePrev}
            aria-label={isEn ? "Previous pillar" : "Pilar anterior"}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[#E7E2D8] bg-white/90 text-stone-700 transition-colors duration-150 hover:border-amber-600 hover:text-stone-950 dark:border-violet-400/20 dark:bg-[#121528]/90 dark:text-violet-200 dark:hover:border-violet-300 dark:hover:text-white"
          >
            <ChevronLeft size={16} />
          </button>
          <span className="min-w-[44px] text-center font-mono text-xs font-semibold text-stone-500 dark:text-slate-400">
            0{activeIndex + 1} / 0{VALUE_SCENES.length}
          </span>
          <button
            type="button"
            onClick={handleNext}
            aria-label={isEn ? "Next pillar" : "Siguiente pilar"}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[#E7E2D8] bg-white/90 text-stone-700 transition-colors duration-150 hover:border-amber-600 hover:text-stone-950 dark:border-violet-400/20 dark:bg-[#121528]/90 dark:text-violet-200 dark:hover:border-violet-300 dark:hover:text-white"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </Reveal>

      {/* Main Stage: Continuous Day/Night Lo-Fi Studio Video Loop + Rotating Value Pitch */}
      <div
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocus={() => setIsPaused(true)}
        onBlur={() => setIsPaused(false)}
        className="overflow-hidden rounded-3xl border border-[#E7E2D8] bg-white/90 shadow-[0_20px_50px_-30px_rgba(28,25,23,0.18)] backdrop-blur-xs dark:border-violet-400/20 dark:bg-[#121528]/90 dark:shadow-[0_20px_55px_-28px_rgba(139,92,246,0.22)]"
      >
        <div className="grid items-stretch lg:grid-cols-12">
          {/* Continuous 16:9 Day/Night Lo-Fi Animated Studio Loop */}
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#FBF8F3] lg:col-span-7 lg:aspect-auto lg:min-h-[360px] dark:bg-[#0B0D1A]">
            {/* Instant Day/Night poster backdrop so theme switching never flashes black */}
            <Image
              src="/images/home-studio-poster.jpg"
              alt={
                isEn
                  ? "Gabriel González Lo-Fi engineering studio (Day)"
                  : "Estudio Lo-Fi de ingeniería de Gabriel González (Día)"
              }
              fill
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-cover"
            />
            <Image
              src="/images/home-studio-poster-night.jpg"
              alt=""
              aria-hidden="true"
              fill
              sizes="(max-width: 1024px) 100vw, 60vw"
              className={`object-cover transition-opacity duration-500 ease-out ${
                isNight ? "opacity-100" : "opacity-0"
              }`}
            />

            {!prefersReducedMotion ? (
              <video
                key={activeVideoSrc}
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                poster={activePosterSrc}
                aria-label={
                  isEn
                    ? "Gabriel González Lo-Fi engineering studio animation"
                    : "Animación Lo-Fi del estudio de ingeniería de Gabriel González"
                }
                className="relative z-10 h-full w-full object-cover"
              >
                <source src={activeVideoSrc} type="video/mp4" />
              </video>
            ) : null}

            {/* Subtle bottom gradient for proof pill legibility */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-20 bg-gradient-to-t from-stone-950/60 via-stone-950/15 to-transparent" />

            <AnimatePresence mode="wait">
              <m.div
                key={activeScene.id}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                className="absolute bottom-3.5 left-3.5 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-stone-950/75 px-3 py-1 font-mono text-[11px] font-semibold text-white backdrop-blur-md"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400 dark:bg-violet-300" />
                <span>{isEn ? activeScene.proofEn : activeScene.proofEs}</span>
              </m.div>
            </AnimatePresence>
          </div>

          {/* Value Pitch Panel */}
          <div className="flex flex-col justify-between p-5 sm:p-7 lg:col-span-5">
            <AnimatePresence mode="wait">
              <m.div
                key={activeScene.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                className="space-y-3"
              >
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E7E2D8] bg-[#FBF8F3] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-amber-800 dark:border-violet-400/25 dark:bg-[#0B0D1A] dark:text-violet-300">
                  {isEn ? activeScene.eyebrowEn : activeScene.eyebrowEs}
                </span>

                <h3 className="text-xl font-bold leading-snug tracking-tight text-stone-900 sm:text-2xl dark:text-violet-50">
                  {isEn ? activeScene.titleEn : activeScene.titleEs}
                </h3>

                <p className="text-xs leading-relaxed text-stone-600 sm:text-sm dark:text-slate-300">
                  {isEn ? activeScene.descriptionEn : activeScene.descriptionEs}
                </p>
              </m.div>
            </AnimatePresence>

            <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#E7E2D8] pt-4 dark:border-violet-400/15">
              <Link
                href={activeScene.href}
                className="group inline-flex items-center gap-1.5 rounded-xl bg-stone-900 px-4 py-2.5 text-xs font-semibold text-white transition-all duration-150 ease-out hover:-translate-y-0.5 hover:bg-stone-800 dark:bg-violet-400 dark:text-[#0B0D1A] dark:hover:bg-violet-300"
              >
                <span>{isEn ? activeScene.ctaEn : activeScene.ctaEs}</span>
                <ArrowUpRight
                  size={14}
                  className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>

              <div className="flex items-center gap-1.5">
                {VALUE_SCENES.map((scene, idx) => (
                  <button
                    key={scene.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={isEn ? scene.tabLabelEn : scene.tabLabelEs}
                    aria-current={idx === activeIndex ? "true" : undefined}
                    className={`h-2 cursor-pointer rounded-full transition-all duration-200 ${
                      idx === activeIndex
                        ? "w-6 bg-amber-700 dark:bg-violet-300"
                        : "w-2 bg-stone-300 hover:bg-stone-400 dark:bg-violet-400/25 dark:hover:bg-violet-400/50"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 4-Pillar Quick Selector Bar */}
        <div className="grid grid-cols-2 border-t border-[#E7E2D8] bg-[#FBF8F3]/70 sm:grid-cols-4 dark:border-violet-400/15 dark:bg-[#0B0D1A]/70">
          {VALUE_SCENES.map((scene, idx) => {
            const Icon = scene.icon;
            const isSelected = idx === activeIndex;
            return (
              <button
                key={scene.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`relative flex cursor-pointer items-center gap-2 border-r border-b border-[#E7E2D8]/70 px-3.5 py-3 text-left text-xs font-semibold transition-colors duration-150 last:border-r-0 sm:border-b-0 dark:border-violet-400/10 ${
                  isSelected
                    ? "bg-white text-stone-950 dark:bg-[#161A33] dark:text-violet-100"
                    : "text-stone-500 hover:bg-white/60 hover:text-stone-900 dark:text-slate-400 dark:hover:bg-[#121528] dark:hover:text-violet-100"
                }`}
              >
                {isSelected ? (
                  <span className="absolute inset-x-0 top-0 h-0.5 bg-amber-700 dark:bg-violet-300" />
                ) : null}
                <Icon
                  size={14}
                  className={
                    isSelected
                      ? "shrink-0 text-amber-700 dark:text-violet-300"
                      : "shrink-0 text-stone-400 dark:text-slate-500"
                  }
                />
                <span className="truncate">
                  {isEn ? scene.tabLabelEn : scene.tabLabelEs}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
