"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Globe, Mail, MapPin, Moon, Printer, Sun } from "lucide-react";
import { useLocale } from "@/shared/contexts/LocaleContext";
import { useTheme } from "@/shared/contexts/ThemeContext";
import { PROFILE_DATA } from "@/shared/data/profile";
import { TRANSLATIONS } from "@/data/translations";
import { EDUCATION_DATA } from "@/features/experience/data";

function RatingDots({ level }: { level: 1 | 2 | 3 | 4 | 5 }) {
  return (
    <span className="inline-flex items-center gap-1" aria-label={`${level} de 5`}>
      {[1, 2, 3, 4, 5].map((dot) => (
        <span
          key={dot}
          className={`h-2 w-2 rounded-full ${
            dot <= level
              ? "bg-amber-700 dark:bg-violet-400 print:bg-amber-800"
              : "bg-stone-300 dark:bg-slate-700 print:bg-stone-300"
          }`}
        />
      ))}
    </span>
  );
}

export function CvDocument() {
  const { locale, toggleLocale } = useLocale();
  const { theme, toggleTheme } = useTheme();
  const content = TRANSLATIONS[locale];
  const education = EDUCATION_DATA[locale];
  const isEn = locale === "en";

  return (
    <main className="min-h-screen px-4 py-5 sm:py-7 print:bg-white print:p-0">
      {/* Barra superior web (oculta al imprimir) */}
      <div className="mx-auto mb-4 flex max-w-4xl flex-wrap items-center justify-between gap-3 print:hidden">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-[#E7E2D8] bg-white px-4 py-2 text-xs font-semibold text-stone-700 shadow-2xs transition-colors hover:border-amber-600 hover:text-stone-950 dark:border-violet-400/20 dark:bg-[#121528] dark:text-violet-100 dark:hover:border-violet-400"
        >
          <ArrowLeft size={14} />
          <span>{isEn ? "Back to portfolio" : "Volver al portafolio"}</span>
        </Link>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLocale}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#E7E2D8] bg-white px-3.5 py-2 font-mono text-xs font-semibold text-stone-700 transition-colors hover:border-amber-600 dark:border-violet-400/20 dark:bg-[#121528] dark:text-violet-100"
          >
            <Globe size={13} />
            <span>{locale.toUpperCase()}</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Modo día" : "Modo noche"}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#E7E2D8] bg-white text-stone-700 transition-colors hover:border-amber-600 dark:border-violet-400/20 dark:bg-[#121528] dark:text-amber-300"
          >
            {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-stone-900 px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-stone-800 dark:bg-violet-400 dark:text-[#0B0D1A] dark:hover:bg-violet-300"
          >
            <Printer size={14} />
            <span>{isEn ? "Print / Save PDF" : "Imprimir / Guardar PDF"}</span>
          </button>
        </div>
      </div>

      {/* Documento CV — Formato 2 Columnas estilo Lo-Fi + Foto Real */}
      <article className="mx-auto max-w-4xl overflow-hidden rounded-2xl border border-[#E7E2D8] bg-white shadow-[0_24px_60px_-28px_rgba(28,25,23,0.16)] dark:border-violet-400/20 dark:bg-[#121528] dark:shadow-[0_24px_60px_-24px_rgba(0,0,0,0.65)] print:max-w-none print:rounded-none print:border-0 print:bg-white print:text-stone-950 print:shadow-none">
        {/* Banda superior de acento */}
        <div className="h-3.5 w-full bg-amber-700 dark:bg-violet-500 print:h-3 print:bg-amber-800" />

        {/* Cabecera de Nombre */}
        <header className="px-7 pb-4 pt-6 sm:px-9 print:px-6 print:pb-3 print:pt-4">
          <h1 className="text-2xl font-bold tracking-tight text-amber-800 sm:text-3xl dark:text-violet-300 print:text-2xl print:text-amber-800">
            {PROFILE_DATA.fullName}
          </h1>
          <p className="mt-0.5 font-mono text-xs font-medium text-stone-500 dark:text-slate-400 print:text-stone-600">
            {PROFILE_DATA.headline}
          </p>
        </header>

        {/* Cuerpo en 2 columnas (Sidebar + Main) */}
        <div className="grid gap-6 px-7 pb-7 sm:grid-cols-12 sm:px-9 print:grid-cols-12 print:gap-5 print:px-6 print:pb-5">
          {/* Columna Izquierda (~33%): Foto Real, Datos Personales, Habilidades, Idiomas */}
          <aside className="space-y-5 rounded-xl bg-[#FAF6F0] p-4 sm:col-span-4 dark:bg-[#0B0D1A]/85 print:col-span-4 print:bg-[#FAF6F0] print:p-3.5">
            <div className="relative mx-auto aspect-square w-full max-w-[190px] overflow-hidden rounded-xl border border-[#E7E2D8] bg-white dark:border-violet-400/25 print:max-w-[155px]">
              <Image
                src="/images/gabo-dev.jpeg"
                alt={PROFILE_DATA.fullName}
                fill
                priority
                sizes="190px"
                className="object-cover object-top"
              />
            </div>

            {/* Datos personales */}
            <section className="space-y-2 border-t border-[#E7E2D8] pt-3.5 dark:border-violet-400/15 print:border-stone-200">
              <h2 className="text-sm font-bold text-amber-800 dark:text-violet-300 print:text-amber-800">
                {isEn ? "Personal Details" : "Datos personales"}
              </h2>
              <div className="space-y-2 text-[11px] leading-snug text-stone-700 dark:text-slate-300 print:text-stone-800">
                <div>
                  <p className="font-semibold text-stone-900 dark:text-violet-100 print:text-stone-900">
                    {isEn ? "Email" : "Correo electrónico"}
                  </p>
                  <p className="inline-flex items-center gap-1 break-all">
                    <Mail size={10} className="shrink-0 text-amber-700 dark:text-violet-300" />
                    <span>{PROFILE_DATA.email}</span>
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-stone-900 dark:text-violet-100 print:text-stone-900">
                    {isEn ? "Location" : "Ubicación"}
                  </p>
                  <p className="inline-flex items-center gap-1">
                    <MapPin size={10} className="shrink-0 text-amber-700 dark:text-violet-300" />
                    <span>{content.hero.location}</span>
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-stone-900 dark:text-violet-100 print:text-stone-900">
                    GitHub & LinkedIn
                  </p>
                  <p className="font-mono text-[10px]">github.com/GaboInsane6489</p>
                  <p className="font-mono text-[10px]">in/gabriel-gonzález-020964329</p>
                </div>
              </div>
            </section>

            {/* Habilidades con 5 puntos */}
            <section className="space-y-2 border-t border-[#E7E2D8] pt-3.5 dark:border-violet-400/15 print:border-stone-200">
              <h2 className="text-sm font-bold text-amber-800 dark:text-violet-300 print:text-amber-800">
                {isEn ? "Skills" : "Habilidades"}
              </h2>
              <ul className="space-y-1.5 text-[11px] text-stone-700 dark:text-slate-200 print:text-stone-800">
                {PROFILE_DATA.skillRatings.map((skill) => (
                  <li
                    key={skill.name}
                    className="flex items-center justify-between gap-2"
                  >
                    <span className="truncate font-medium">{skill.name}</span>
                    <RatingDots level={skill.level} />
                  </li>
                ))}
              </ul>
            </section>

            {/* Idiomas con 5 puntos */}
            <section className="space-y-2 border-t border-[#E7E2D8] pt-3.5 dark:border-violet-400/15 print:border-stone-200">
              <h2 className="text-sm font-bold text-amber-800 dark:text-violet-300 print:text-amber-800">
                {isEn ? "Languages" : "Idiomas"}
              </h2>
              <ul className="space-y-1.5 text-[11px] text-stone-700 dark:text-slate-200 print:text-stone-800">
                {PROFILE_DATA.languages.map((lang) => (
                  <li
                    key={lang.name}
                    className="flex items-center justify-between gap-2"
                  >
                    <span className="font-medium">
                      {isEn && lang.name === "Español"
                        ? "Spanish"
                        : isEn && lang.name === "Inglés"
                        ? "English"
                        : lang.name}
                    </span>
                    <RatingDots level={lang.level} />
                  </li>
                ))}
              </ul>
            </section>
          </aside>

          {/* Columna Derecha (~67%): Perfil, Experiencia, Formación */}
          <div className="space-y-5 sm:col-span-8 print:col-span-8 print:space-y-4">
            {/* Perfil */}
            <section className="border-b border-[#E7E2D8] pb-3.5 dark:border-violet-400/15 print:border-stone-200">
              <h2 className="text-base font-bold text-amber-800 dark:text-violet-300 print:text-amber-800">
                {isEn ? "Profile" : "Perfil"}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-stone-700 dark:text-slate-300 print:text-stone-800">
                {content.about.bio}
              </p>
            </section>

            {/* Experiencia */}
            <section className="border-b border-[#E7E2D8] pb-3.5 dark:border-violet-400/15 print:border-stone-200">
              <h2 className="text-base font-bold text-amber-800 dark:text-violet-300 print:text-amber-800">
                {isEn ? "Experience" : "Experiencia"}
              </h2>
              <div className="mt-2.5 space-y-3.5">
                {content.about.experience.map((job) => (
                  <div key={job.id}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-xs font-bold text-stone-900 sm:text-sm dark:text-violet-50 print:text-stone-950">
                        {job.title}
                      </h3>
                      <span className="font-mono text-[11px] font-semibold text-amber-700 dark:text-violet-300 print:text-amber-800">
                        {job.period}
                      </span>
                    </div>
                    <p className="text-[11px] font-semibold text-amber-700/90 dark:text-violet-300/90 print:text-amber-800">
                      {job.organization}
                      {job.location ? `, ${job.location}` : ""}
                    </p>
                    {job.highlights ? (
                      <ul className="mt-1.5 space-y-1 text-[11px] leading-relaxed text-stone-700 dark:text-slate-300 print:text-stone-800">
                        {job.highlights.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-2">
                            <span
                              aria-hidden="true"
                              className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-stone-800 dark:bg-violet-300 print:bg-stone-800"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                ))}
              </div>
            </section>

            {/* Formación */}
            <section>
              <h2 className="text-base font-bold text-amber-800 dark:text-violet-300 print:text-amber-800">
                {isEn ? "Education & Credentials" : "Formación"}
              </h2>
              <div className="mt-2.5 space-y-2.5">
                {education.map((edu) => (
                  <div key={edu.id}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-xs font-bold text-stone-900 dark:text-violet-50 print:text-stone-950">
                        {edu.title}
                      </h3>
                      <span className="font-mono text-[11px] font-semibold text-amber-700 dark:text-violet-300 print:text-amber-800">
                        {edu.period}
                      </span>
                    </div>
                    <p className="text-[11px] font-medium text-amber-700/90 dark:text-violet-300/90 print:text-amber-800">
                      {edu.organization}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>

        {/* Banda inferior de acento */}
        <div className="flex h-6 w-full items-center justify-center bg-amber-700 font-mono text-[10px] font-medium text-white/90 dark:bg-violet-500 print:h-5 print:bg-amber-800">
          <span>Gabriel González · Software Engineer · {PROFILE_DATA.email}</span>
        </div>
      </article>
    </main>
  );
}
