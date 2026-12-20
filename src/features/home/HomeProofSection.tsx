"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Mail,
  Rocket,
  Shield,
} from "lucide-react";
import { useLocale } from "@/shared/contexts/LocaleContext";
import { EXPERIENCE_PROJECTS } from "@/features/experience/data";
import {
  Reveal,
  SpotlightCard,
  StaggerGroup,
  StaggerItem,
} from "@/shared/motion/MotionPrimitives";
import { ContactModal } from "@/shared/ui/ContactModal";

export function HomeProofSection() {
  const { locale } = useLocale();
  const isEn = locale === "en";
  const [isContactOpen, setIsContactOpen] = useState(false);

  const projects = EXPERIENCE_PROJECTS[locale];

  const principles = [
    {
      icon: Shield,
      title: isEn ? "Production-First Quality" : "Calidad Lista para Producción",
      detail: isEn
        ? "Zero TypeScript hacks, zero client secrets, and strict pre-deploy checks on every PR."
        : "Cero atajos en TypeScript, cero secretos en el cliente y validación estricta antes de cada deploy.",
    },
    {
      icon: Code2,
      title: isEn ? "Maintainable Architecture" : "Arquitectura Mantenible",
      detail: isEn
        ? "Clean Feature-Sliced modules that other engineers can understand and extend from day one."
        : "Módulos limpios que cualquier otro ingeniero del equipo puede leer y escalar desde el día uno.",
    },
    {
      icon: Rocket,
      title: isEn ? "Remote-Ready Ownership" : "Autonomía en Equipos Remotos",
      detail: isEn
        ? "Direct collaboration across Frontend, Backend, DB, and AI teams without micro-management."
        : "Coordinación directa entre Frontend, Backend, BD e IA sin necesidad de micro-gestión.",
    },
  ];

  return (
    <>
      <section
        aria-label={isEn ? "Proven impact and why hire me" : "Casos reales y por qué trabajar conmigo"}
        className="mx-auto w-full max-w-6xl space-y-10 px-4 pb-16 pt-4 sm:px-6 sm:pb-20"
      >
        {/* Featured Case Studies (clickable direct entry) */}
        <div className="space-y-5">
          <Reveal className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-amber-700 dark:text-violet-300">
                {isEn ? "Proven Track Record" : "Evidencia en Producción"}
              </p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl dark:text-violet-50">
                {isEn
                  ? "Systems shipped & problems solved"
                  : "Sistemas reales donde generé impacto"}
              </h2>
            </div>

            <Link
              href="/experiencia"
              className="group inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-amber-800 transition-colors hover:text-stone-950 dark:text-violet-300 dark:hover:text-white"
            >
              <span>
                {isEn
                  ? "View full experience & certifications"
                  : "Ver experiencia y certificaciones"}
              </span>
              <ArrowRight
                size={14}
                className="transition-transform duration-150 group-hover:translate-x-0.5"
              />
            </Link>
          </Reveal>

          <StaggerGroup className="grid gap-4 md:grid-cols-3">
            {projects.map((project) => {
              const primaryMetric = project.caseStudy.metrics[0];
              const secondaryMetric = project.caseStudy.metrics[1];
              return (
                <StaggerItem key={project.id} className="h-full">
                  <Link
                    href={`/experiencia/${project.id}`}
                    className="group block h-full rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 dark:focus-visible:ring-violet-400"
                  >
                    <SpotlightCard className="flex h-full flex-col justify-between p-5 transition-all duration-150 ease-out group-hover:-translate-y-0.5 group-hover:border-amber-600/60 dark:group-hover:border-violet-300/60">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="rounded-full border border-[#E7E2D8] bg-[#FBF8F3] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-amber-800 dark:border-violet-400/25 dark:bg-[#0B0D1A] dark:text-violet-300">
                            {project.badge}
                          </span>
                          <ArrowUpRight
                            size={16}
                            className="text-stone-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-amber-700 dark:text-slate-500 dark:group-hover:text-violet-300"
                          />
                        </div>

                        <h3 className="mt-3 text-base font-bold tracking-tight text-stone-900 dark:text-violet-50">
                          {project.title}
                        </h3>
                        <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-stone-600 dark:text-slate-300">
                          {project.summary}
                        </p>
                      </div>

                      <div className="mt-4 flex items-center gap-2 border-t border-[#E7E2D8] pt-3 dark:border-violet-400/15">
                        {primaryMetric ? (
                          <span className="rounded-lg bg-[#FBF8F3] px-2.5 py-1 font-mono text-[11px] font-bold text-stone-800 dark:bg-[#0B0D1A] dark:text-violet-200">
                            {primaryMetric.value} {primaryMetric.label}
                          </span>
                        ) : null}
                        {secondaryMetric ? (
                          <span className="truncate font-mono text-[10px] text-stone-500 dark:text-slate-400">
                            · {secondaryMetric.value}
                          </span>
                        ) : null}
                      </div>
                    </SpotlightCard>
                  </Link>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>

        {/* Why Hire Me + Closing Conversion CTA */}
        <Reveal>
          <div className="rounded-3xl border border-[#E7E2D8] bg-white/90 p-6 shadow-xs backdrop-blur-xs sm:p-8 dark:border-violet-400/20 dark:bg-[#121528]/90">
            <div className="grid gap-5 border-b border-[#E7E2D8] pb-6 md:grid-cols-3 dark:border-violet-400/15">
              {principles.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="space-y-2">
                    <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#E7E2D8] bg-[#FBF8F3] text-amber-700 dark:border-violet-400/25 dark:bg-[#0B0D1A] dark:text-violet-300">
                      <Icon size={17} />
                    </div>
                    <h3 className="text-sm font-bold text-stone-900 dark:text-violet-50">
                      {item.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-stone-600 dark:text-slate-300">
                      {item.detail}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="space-y-1">
                <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                  <CheckCircle2 size={13} />
                  <span>
                    {isEn
                      ? "Available for Remote Full-Stack / Frontend Roles & Projects"
                      : "Disponible para roles remotos Frontend / Full-Stack y proyectos"}
                  </span>
                </p>
                <h3 className="text-lg font-bold tracking-tight text-stone-900 sm:text-xl dark:text-violet-50">
                  {isEn
                    ? "Need an engineer who ships reliable systems fast?"
                    : "¿Buscas un ingeniero que entregue sistemas rápidos y confiables?"}
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <Link
                  href="/servicios"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-stone-900 px-4 py-2.5 text-xs font-semibold text-white transition-all duration-150 ease-out hover:-translate-y-0.5 hover:bg-stone-800 sm:text-sm dark:bg-violet-400 dark:text-[#0B0D1A] dark:hover:bg-violet-300"
                >
                  <span>{isEn ? "Start a Smart Brief" : "Armar Smart Brief"}</span>
                  <ArrowRight size={14} />
                </Link>

                <button
                  type="button"
                  onClick={() => setIsContactOpen(true)}
                  className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#D6CFC3] bg-[#FBF8F3] px-4 py-2.5 text-xs font-semibold text-stone-800 transition-all duration-150 ease-out hover:-translate-y-0.5 hover:border-amber-600 sm:text-sm dark:border-violet-400/25 dark:bg-[#0B0D1A] dark:text-violet-100 dark:hover:border-violet-300"
                >
                  <Mail size={14} />
                  <span>{isEn ? "Direct Contact" : "Contacto Directo"}</span>
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />
    </>
  );
}
