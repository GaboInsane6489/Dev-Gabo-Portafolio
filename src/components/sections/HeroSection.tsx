"use client";

import { useState } from "react";
import Link from "next/link";
import { m } from "framer-motion";
import { FileText, Plus } from "lucide-react";
import { useLocale } from "@/contexts/LocaleContext";
import { PROFILE_DATA } from "@/data/profile";
import { TRANSLATIONS } from "@/data/translations";
import { ContactModal } from "@/components/ui/ContactModal";
import { HeroAvatar } from "@/components/ui/HeroAvatar";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { TypewriterRole } from "@/components/ui/TypewriterRole";

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

export function HeroSection() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const { locale } = useLocale();
  const copy = TRANSLATIONS[locale].hero;
  const isEn = locale === "en";

  return (
    <>
      <section
        id="inicio"
        className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-6xl items-center px-6 pb-16 pt-28 sm:pt-32"
      >
        <div className="grid w-full items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <m.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
            className="space-y-6 lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E7E2D8] bg-white/80 px-3.5 py-1.5 font-mono text-[11px] font-medium text-stone-600 shadow-2xs dark:border-violet-400/20 dark:bg-[#121528]/80 dark:text-violet-200">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span>{copy.location}</span>
            </div>

            <div className="space-y-3">
              <h1 className="text-4xl font-bold tracking-tight text-stone-900 sm:text-5xl lg:text-6xl dark:text-violet-50">
                {copy.greeting}{" "}
                <span className="text-amber-700/80 dark:text-violet-300">
                  {PROFILE_DATA.firstName}
                </span>
              </h1>
              <TypewriterRole roles={copy.roles} />
            </div>

            <p className="max-w-xl text-base leading-relaxed text-stone-600 sm:text-lg dark:text-slate-300">
              {copy.bio}
            </p>

            <div className="space-y-1 font-mono text-xs text-stone-500 dark:text-slate-400">
              <p>
                <span className="text-amber-600 dark:text-violet-400">&gt;</span>{" "}
                {isEn
                  ? "currently building enterprise BFF & AI workflows @ Obeltech"
                  : "desarrollando BFF empresarial & flujos IA @ Obeltech"}
              </p>
              <p>
                <span className="text-amber-600 dark:text-violet-400">&gt;</span>{" "}
                {isEn
                  ? "open to remote full-stack & frontend opportunities"
                  : "abierto a oportunidades remotas full-stack & frontend"}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => setIsContactOpen(true)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-stone-900 px-5 py-3 text-sm font-semibold text-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-stone-800 hover:shadow-md active:scale-[0.98] dark:bg-violet-400 dark:text-[#0B0D1A] dark:hover:bg-violet-300"
              >
                <Plus size={16} strokeWidth={2.2} />
                <span>{copy.hireCta}</span>
              </button>

              <Link
                href="/cv"
                className="inline-flex items-center gap-2 rounded-xl border border-[#D6CFC3] bg-white px-5 py-3 text-sm font-semibold text-stone-800 transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-600 hover:shadow-xs active:scale-[0.98] dark:border-violet-400/25 dark:bg-[#121528] dark:text-violet-100 dark:hover:border-violet-400"
              >
                <FileText size={16} strokeWidth={2} />
                <span>{copy.cvPreviewCta}</span>
              </Link>
            </div>

            <div className="space-y-2.5 pt-2">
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
