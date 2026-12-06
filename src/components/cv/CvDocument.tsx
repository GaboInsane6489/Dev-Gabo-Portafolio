"use client";

import Link from "next/link";
import {
  ArrowLeft,
  Globe,
  Mail,
  MapPin,
  Moon,
  Phone,
  Printer,
  Sun,
} from "lucide-react";
import { useLocale } from "@/contexts/LocaleContext";
import { useTheme } from "@/contexts/ThemeContext";
import { PROFILE_DATA } from "@/data/profile";
import { TRANSLATIONS } from "@/data/translations";

const SKILL_CATEGORIES = {
  es: [
    {
      label: "Frontend & UI",
      skills: ["Next.js", "React 19", "TypeScript", "Tailwind CSS", "Framer Motion"],
    },
    {
      label: "Backend & Datos",
      skills: ["Node.js", "Hasura GraphQL", "PostgreSQL 18", "FastAPI", "Python", "PHP"],
    },
    {
      label: "Seguridad & Infra",
      skills: ["Zero-Trust BFF", "JWT / M2M RS256", "RBAC", "Docker", "Nginx Gateway"],
    },
    {
      label: "IA & Tiempo Real",
      skills: ["n8n Workflows", "Gemini API", "Server-Sent Events", "Git / PR Reviews"],
    },
  ],
  en: [
    {
      label: "Frontend & UI",
      skills: ["Next.js", "React 19", "TypeScript", "Tailwind CSS", "Framer Motion"],
    },
    {
      label: "Backend & Data",
      skills: ["Node.js", "Hasura GraphQL", "PostgreSQL 18", "FastAPI", "Python", "PHP"],
    },
    {
      label: "Security & Infra",
      skills: ["Zero-Trust BFF", "JWT / M2M RS256", "RBAC", "Docker", "Nginx Gateway"],
    },
    {
      label: "AI & Real-Time",
      skills: ["n8n Workflows", "Gemini API", "Server-Sent Events", "Git / PR Reviews"],
    },
  ],
} as const;

const METRICS = {
  es: [
    { value: "15/15", label: "Stored Procedures Hasura" },
    { value: "683 → 0", label: "Errores ESLint resueltos" },
    { value: "+20k", label: "Usuarios diarios (DAU)" },
    { value: "O(n) → O(1)", label: "Optimización Bulk SQL" },
  ],
  en: [
    { value: "15/15", label: "Hasura Stored Procedures" },
    { value: "683 → 0", label: "ESLint errors resolved" },
    { value: "20k+", label: "Daily active users" },
    { value: "O(n) → O(1)", label: "Bulk SQL optimization" },
  ],
} as const;

export function CvDocument() {
  const { locale, toggleLocale } = useLocale();
  const { theme, toggleTheme } = useTheme();
  const content = TRANSLATIONS[locale];
  const isEn = locale === "en";

  return (
    <main className="min-h-screen px-4 py-5 sm:py-7 print:bg-white print:p-0">
      <div className="mx-auto mb-4 flex max-w-5xl flex-wrap items-center justify-between gap-3 print:hidden">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 py-2 text-xs font-semibold text-neutral-700 shadow-xs transition-colors hover:border-neutral-950 hover:text-neutral-950 dark:border-neutral-800 dark:bg-[#0D0F14] dark:text-neutral-200 dark:hover:border-neutral-600 dark:hover:text-white"
        >
          <ArrowLeft size={14} />
          <span>{isEn ? "Back to portfolio" : "Volver al portafolio"}</span>
        </Link>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLocale}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-3.5 py-2 font-mono text-xs font-semibold text-neutral-700 transition-colors hover:border-neutral-950 dark:border-neutral-800 dark:bg-[#0D0F14] dark:text-neutral-200"
          >
            <Globe size={13} />
            <span>{locale.toUpperCase()}</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Modo día" : "Modo noche"}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-700 transition-colors hover:border-neutral-950 dark:border-neutral-800 dark:bg-[#0D0F14] dark:text-amber-300"
          >
            {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-neutral-950 px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200"
          >
            <Printer size={14} />
            <span>{isEn ? "Print / Save PDF" : "Imprimir / Guardar PDF"}</span>
          </button>
        </div>
      </div>

      <article className="mx-auto max-w-5xl overflow-hidden rounded-3xl border border-neutral-200/90 bg-white shadow-[0_24px_60px_-28px_rgba(0,0,0,0.12)] dark:border-neutral-800/90 dark:bg-[#0D0F14] dark:shadow-[0_24px_60px_-24px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.06)] print:max-w-none print:rounded-none print:border-0 print:bg-white print:text-neutral-950 print:shadow-none">
        <header className="border-b border-neutral-200/80 bg-neutral-50/70 px-6 py-5 sm:px-8 sm:py-6 dark:border-neutral-800/80 dark:bg-[#090B10] print:border-neutral-200 print:bg-white print:px-0 print:py-4">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-neutral-950 font-mono text-sm font-bold tracking-tight text-white dark:bg-blue-600 print:bg-neutral-950 print:text-white">
                GG
              </div>
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl dark:text-neutral-50 print:text-2xl print:text-neutral-950">
                  {PROFILE_DATA.fullName}
                </h1>
                <p className="mt-0.5 text-sm font-semibold text-blue-600 dark:text-blue-400 print:text-blue-700">
                  {PROFILE_DATA.headline}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 font-mono text-xs text-neutral-500 dark:text-neutral-400 print:text-neutral-600">
              <MapPin size={13} className="shrink-0" />
              <span>{content.hero.location}</span>
            </div>
          </div>
        </header>

        <div className="grid lg:grid-cols-12 print:grid-cols-12">
          {/* Columna izquierda: Contacto, Stack, Educación, Idiomas */}
          <aside className="space-y-7 border-b border-neutral-200/80 bg-neutral-50/40 p-8 lg:col-span-4 lg:border-b-0 lg:border-r dark:border-neutral-800/80 dark:bg-[#0A0C11] print:col-span-4 print:border-b-0 print:border-r print:border-neutral-200 print:bg-white print:p-5 print:pl-0">
            <section className="space-y-3">
              <h2 className="font-mono text-[11px] font-bold uppercase tracking-widest text-neutral-400">
                {isEn ? "Contact" : "Contacto"}
              </h2>
              <div className="space-y-2 text-xs text-neutral-700 dark:text-neutral-300 print:text-neutral-700">
                <a
                  href={`mailto:${PROFILE_DATA.email}`}
                  className="flex items-center gap-2 hover:text-blue-600 dark:hover:text-blue-400"
                >
                  <Mail size={13} className="shrink-0 text-neutral-400" />
                  <span className="truncate">{PROFILE_DATA.email}</span>
                </a>
                <a
                  href={`tel:${PROFILE_DATA.phone.replace(/\s+/g, "")}`}
                  className="flex items-center gap-2 hover:text-blue-600 dark:hover:text-blue-400"
                >
                  <Phone size={13} className="shrink-0 text-neutral-400" />
                  <span>{PROFILE_DATA.phone}</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/gabriel-gonzalez-fullstack/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block truncate font-mono text-[11px] underline decoration-neutral-300 underline-offset-4 hover:text-blue-600 dark:decoration-neutral-700 dark:hover:text-blue-400"
                >
                  linkedin.com/in/gabriel-gonzalez-fullstack
                </a>
                <a
                  href="https://github.com/GaboInsane6489"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block truncate font-mono text-[11px] underline decoration-neutral-300 underline-offset-4 hover:text-blue-600 dark:decoration-neutral-700 dark:hover:text-blue-400"
                >
                  github.com/GaboInsane6489
                </a>
              </div>
            </section>

            <section className="space-y-4">
              <h2 className="font-mono text-[11px] font-bold uppercase tracking-widest text-neutral-400">
                {isEn ? "Technical Stack" : "Stack Técnico"}
              </h2>
              <div className="space-y-3.5">
                {SKILL_CATEGORIES[locale].map((group) => (
                  <div key={group.label} className="space-y-1.5">
                    <p className="text-xs font-semibold text-neutral-900 dark:text-neutral-100 print:text-neutral-900">
                      {group.label}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {group.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md border border-neutral-200 bg-white px-2 py-0.5 font-mono text-[10px] font-medium text-neutral-700 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 print:border-neutral-300 print:bg-white print:text-neutral-800"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="space-y-3">
              <h2 className="font-mono text-[11px] font-bold uppercase tracking-widest text-neutral-400">
                {isEn ? "Education" : "Educación"}
              </h2>
              <div className="space-y-3">
                {content.about.education.map((edu) => (
                  <div key={edu.id} className="space-y-0.5">
                    <p className="text-xs font-bold text-neutral-950 dark:text-neutral-100 print:text-neutral-950">
                      {edu.title}
                    </p>
                    <p className="text-[11px] text-neutral-600 dark:text-neutral-400 print:text-neutral-600">
                      {edu.organization}
                    </p>
                    <p className="font-mono text-[10px] text-neutral-500">
                      {edu.period}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="space-y-2">
              <h2 className="font-mono text-[11px] font-bold uppercase tracking-widest text-neutral-400">
                {isEn ? "Languages" : "Idiomas"}
              </h2>
              <div className="space-y-1 text-xs text-neutral-700 dark:text-neutral-300 print:text-neutral-700">
                <p>
                  <span className="font-semibold">
                    {isEn ? "Spanish:" : "Español:"}
                  </span>{" "}
                  {isEn ? "Native" : "Nativo"}
                </p>
                <p>
                  <span className="font-semibold">
                    {isEn ? "English:" : "Inglés:"}
                  </span>{" "}
                  {isEn ? "Technical / Working" : "Técnico / Profesional"}
                </p>
              </div>
            </section>
          </aside>

          {/* Columna derecha: Métricas, Perfil, Experiencia, Contribuciones */}
          <div className="space-y-7 p-8 lg:col-span-8 print:col-span-8 print:p-5 print:pr-0">
            <section className="grid grid-cols-2 gap-3 sm:grid-cols-4 print:grid-cols-4">
              {METRICS[locale].map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-2xl border border-neutral-200/80 bg-neutral-50/70 p-3 dark:border-neutral-800 dark:bg-[#090B10] print:rounded-lg print:border-neutral-200 print:bg-neutral-50"
                >
                  <p className="font-mono text-base font-bold text-neutral-950 dark:text-blue-400 print:text-neutral-950">
                    {metric.value}
                  </p>
                  <p className="mt-0.5 text-[11px] leading-tight text-neutral-500 dark:text-neutral-400 print:text-neutral-600">
                    {metric.label}
                  </p>
                </div>
              ))}
            </section>

            <section className="space-y-2">
              <h2 className="font-mono text-[11px] font-bold uppercase tracking-widest text-neutral-400">
                {isEn ? "Executive Summary" : "Perfil Profesional"}
              </h2>
              <p className="text-sm leading-relaxed text-neutral-700 dark:text-neutral-300 print:text-xs print:text-neutral-700">
                {content.about.bio}
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-mono text-[11px] font-bold uppercase tracking-widest text-neutral-400">
                {isEn ? "Work Experience" : "Experiencia Laboral"}
              </h2>
              <div className="space-y-5 border-l-2 border-neutral-200 pl-4 dark:border-neutral-800 print:border-neutral-300">
                {content.about.experience.map((exp) => (
                  <div key={exp.id} className="relative space-y-1.5">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[21px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-neutral-950 dark:border-[#0D0F14] dark:bg-blue-400 print:border-white print:bg-neutral-950"
                    />
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-sm font-bold text-neutral-950 sm:text-base dark:text-neutral-50 print:text-sm print:text-neutral-950">
                        {exp.title}{" "}
                        <span className="font-medium text-neutral-500 dark:text-neutral-400 print:text-neutral-600">
                          · {exp.organization}
                        </span>
                      </h3>
                      <span className="font-mono text-[11px] text-neutral-500">
                        {exp.period}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-neutral-600 sm:text-sm dark:text-neutral-400 print:text-xs print:text-neutral-600">
                      {exp.description}
                    </p>
                    {exp.highlights ? (
                      <ul className="space-y-1 pt-1 text-xs leading-relaxed text-neutral-700 dark:text-neutral-300 print:text-[11px] print:text-neutral-700">
                        {exp.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span
                              aria-hidden="true"
                              className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-blue-600 dark:bg-blue-400 print:bg-blue-600"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                ))}
              </div>
            </section>

            <section className="space-y-3">
              <h2 className="font-mono text-[11px] font-bold uppercase tracking-widest text-neutral-400">
                {isEn
                  ? "Systems & Team Contributions"
                  : "Sistemas y Contribuciones en Equipo"}
              </h2>
              <div className="grid gap-3 sm:grid-cols-2 print:grid-cols-2">
                {content.projects.items.slice(0, 2).map((project) => (
                  <div
                    key={project.id}
                    className="rounded-2xl border border-neutral-200/80 bg-neutral-50/50 p-4 dark:border-neutral-800 dark:bg-[#090B10] print:rounded-lg print:border-neutral-200 print:bg-white print:p-3"
                  >
                    <p className="text-xs font-bold text-neutral-950 dark:text-neutral-50 print:text-neutral-950">
                      {project.title}
                    </p>
                    <p className="mt-0.5 font-mono text-[10px] text-blue-600 dark:text-blue-400 print:text-neutral-500">
                      {project.subtitle}
                    </p>
                    <p className="mt-1.5 text-[11px] leading-relaxed text-neutral-600 dark:text-neutral-400 print:text-neutral-600">
                      {project.summary}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </article>
    </main>
  );
}
