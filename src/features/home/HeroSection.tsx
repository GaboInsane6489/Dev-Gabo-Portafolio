"use client";

import { useState } from "react";
import Link from "next/link";
import { m } from "framer-motion";
import { FileText, Plus, Sparkles } from "lucide-react";
import { useLocale } from "@/shared/contexts/LocaleContext";
import { PROFILE_DATA } from "@/shared/data/profile";
import { TRANSLATIONS } from "@/data/translations";
import { EASE_OUT_EXPO } from "@/shared/motion/MotionPrimitives";
import { ContactModal } from "@/shared/ui/ContactModal";
import { HeroAvatar } from "@/shared/ui/HeroAvatar";
import { SocialLinks } from "@/shared/ui/SocialLinks";
import { TypewriterRole } from "@/shared/ui/TypewriterRole";

export function HeroSection() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const { locale } = useLocale();
  const copy = TRANSLATIONS[locale].hero;
  const isEn = locale === "en";

  const openAssistant = () => {
    window.dispatchEvent(new CustomEvent("gabo-open-assistant"));
  };

  return (
    <>
      <section
        id="inicio"
        className="mx-auto flex min-h-[calc(100vh-4.5rem)] max-w-6xl items-center px-4 pb-5 pt-16 sm:px-6 sm:pb-8 sm:pt-20"
      >
        <div className="grid w-full items-center gap-6 lg:grid-cols-12 lg:gap-10">
          <m.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
            className="space-y-3.5 lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E7E2D8] bg-white/80 px-3 py-1 font-mono text-[11px] font-medium text-stone-600 shadow-2xs dark:border-violet-400/20 dark:bg-[#121528]/80 dark:text-violet-200">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span>{copy.location}</span>
            </div>

            <div className="space-y-1.5">
              <h1 className="text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl lg:text-5xl dark:text-violet-50">
                {copy.greeting}{" "}
                <span className="text-amber-700/80 dark:text-violet-300">
                  {PROFILE_DATA.firstName}
                </span>
              </h1>
              <TypewriterRole roles={copy.roles} />
            </div>

            <p className="max-w-xl text-sm leading-relaxed text-stone-600 sm:text-base dark:text-slate-300">
              {copy.bio}
            </p>

            {/* Tira de prueba real (4 KPIs clicables) */}
            <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
              {[
                {
                  label: isEn ? "42+ Prod Issues" : "42+ Issues Prod",
                  href: "/experiencia/pinax-platform",
                },
                {
                  label: "15/15 Hasura SPs",
                  href: "/experiencia/pinax-platform",
                },
                {
                  label: "0 F5 SSE HTTP/3",
                  href: "/experiencia/pinax-platform",
                },
                {
                  label: "+20k DAU",
                  href: "/experiencia/harrypotterhead-core",
                },
              ].map((kpi) => (
                <Link
                  key={kpi.label}
                  href={kpi.href}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#E7E2D8] bg-white/85 px-2.5 py-1 font-mono text-[11px] font-semibold text-stone-700 shadow-2xs transition-all duration-150 hover:-translate-y-0.5 hover:border-amber-600 hover:text-amber-800 dark:border-violet-400/25 dark:bg-[#121528]/90 dark:text-violet-200 dark:hover:border-violet-300 dark:hover:text-white"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-600 dark:bg-violet-400" />
                  <span>{kpi.label}</span>
                </Link>
              ))}
            </div>

            <div className="space-y-1 rounded-xl border border-[#E7E2D8]/80 bg-[#FBF8F3]/70 px-3 py-2 font-mono text-[11px] text-stone-600 dark:border-violet-400/15 dark:bg-[#121528]/60 dark:text-slate-300">
              <p>
                <span className="text-amber-600 dark:text-violet-400">&gt;</span>{" "}
                {isEn
                  ? "shipped: Zero-Trust BFF, 15/15 Hasura SPs & dual SSE @ Obeltech"
                  : "en producción: BFF Zero-Trust, 15/15 Hasura SPs y SSE dual @ Obeltech"}
              </p>
              <p>
                <span className="text-amber-600 dark:text-violet-400">&gt;</span>{" "}
                {isEn
                  ? "status: open to remote Full-Stack & Frontend engineering roles"
                  : "estado: disponible para roles remotos Full-Stack & Frontend"}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-0.5 sm:flex sm:flex-wrap sm:items-center">
              <button
                type="button"
                onClick={() => setIsContactOpen(true)}
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-xl bg-stone-900 px-4 py-2.5 text-xs font-semibold text-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-stone-800 hover:shadow-md active:scale-[0.98] sm:text-sm dark:bg-violet-400 dark:text-[#0B0D1A] dark:hover:bg-violet-300"
              >
                <Plus size={15} strokeWidth={2.2} />
                <span>{copy.hireCta}</span>
              </button>

              <Link
                href="/cv"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#D6CFC3] bg-white px-4 py-2.5 text-xs font-semibold text-stone-800 transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-600 hover:shadow-xs active:scale-[0.98] sm:text-sm dark:border-violet-400/25 dark:bg-[#121528] dark:text-violet-100 dark:hover:border-violet-400"
              >
                <FileText size={15} strokeWidth={2} />
                <span>{copy.cvPreviewCta}</span>
              </Link>

              <button
                type="button"
                onClick={openAssistant}
                className="col-span-2 inline-flex min-h-[42px] cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[#E7E2D8] bg-[#FBF8F3] px-3.5 py-2 text-xs font-semibold text-amber-800 transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-600 active:scale-[0.98] sm:col-span-1 sm:text-sm dark:border-violet-400/25 dark:bg-[#0B0D1A] dark:text-violet-300 dark:hover:border-violet-400"
              >
                <Sparkles size={14} />
                <span>{isEn ? "Ask AI" : "Preguntar a IA"}</span>
              </button>
            </div>

            <div className="space-y-2 pt-1">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-stone-400 dark:text-slate-500">
                {copy.followLabel}
              </p>
              <SocialLinks links={PROFILE_DATA.socials} />
            </div>
          </m.div>

          <HeroAvatar
            daySrc="/images/gabo-lofi-day-v3.jpg"
            nightSrc="/images/gabo-lofi-night-v3.jpg"
            alt={copy.avatarAlt}
            statusLabel={copy.statusBadge}
          />
        </div>
      </section>

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />
    </>
  );
}
