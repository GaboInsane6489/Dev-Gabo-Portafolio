"use client";

import Image from "next/image";
import { useLocale } from "@/shared/contexts/LocaleContext";
import { PROFILE_DATA } from "@/shared/data/profile";
import { TRANSLATIONS } from "@/data/translations";
import { Reveal } from "@/shared/motion/MotionPrimitives";
import { TechBadge } from "@/shared/ui/TechBadge";
import { TimelineBlock } from "@/shared/ui/TimelineBlock";
import { EDUCATION_DATA } from "@/features/experience/data";

export function AboutSection() {
  const { locale } = useLocale();
  const copy = TRANSLATIONS[locale].about;
  const education = EDUCATION_DATA[locale];

  return (
    <section className="pb-12 pt-20 sm:pb-14 sm:pt-24">
      <div className="mx-auto grid max-w-6xl items-start gap-8 px-6 lg:grid-cols-12 lg:gap-10">
        <Reveal className="order-2 lg:sticky lg:top-24 lg:order-1 lg:col-span-5">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-[#E7E2D8] bg-white shadow-[0_20px_50px_-28px_rgba(28,25,23,0.16)] lg:aspect-square dark:border-violet-400/20 dark:bg-[#121528]">
            <Image
              src={PROFILE_DATA.workspaceImageSrc}
              alt={PROFILE_DATA.workspaceImageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 420px"
              className="object-cover transition-all duration-500 dark:invert dark:hue-rotate-180 dark:brightness-95 dark:contrast-105"
            />
          </div>
        </Reveal>

        <Reveal
          delay={0.05}
          className="order-1 space-y-5 lg:order-2 lg:col-span-7"
        >
          <div className="space-y-2">
            <h1 className="text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl dark:text-violet-50">
              {copy.title}
            </h1>
            <p className="text-sm font-semibold text-amber-800 sm:text-base dark:text-violet-300">
              {PROFILE_DATA.fullName}
            </p>
            <p className="text-xs leading-relaxed text-stone-600 sm:text-sm dark:text-slate-300">
              {copy.bio}
            </p>
          </div>

          <TimelineBlock
            heading={copy.experienceHeading}
            entries={copy.experience}
          />

          <TimelineBlock
            heading={copy.educationHeading}
            entries={education}
          />

          <div className="space-y-2.5">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-neutral-950 dark:text-neutral-100">
              {copy.skillsHeading}
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {PROFILE_DATA.skills.map((skill) => (
                <TechBadge key={skill} label={skill} variant="compact" />
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
