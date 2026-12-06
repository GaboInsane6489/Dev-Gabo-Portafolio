"use client";

import Image from "next/image";
import { useLocale } from "@/contexts/LocaleContext";
import { PROFILE_DATA } from "@/data/profile";
import { TRANSLATIONS } from "@/data/translations";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { TechBadge } from "@/components/ui/TechBadge";
import { TimelineBlock } from "@/components/ui/TimelineBlock";

export function AboutSection() {
  const { locale } = useLocale();
  const copy = TRANSLATIONS[locale].about;

  return (
    <section className="py-28 sm:py-32">
      <div className="mx-auto grid max-w-6xl items-start gap-12 px-6 lg:grid-cols-12 lg:gap-14">
        <Reveal className="order-2 lg:sticky lg:top-28 lg:order-1 lg:col-span-5">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-[#E7E2D8] bg-white shadow-[0_20px_50px_-28px_rgba(28,25,23,0.16)] lg:aspect-[3/4] dark:border-violet-400/20 dark:bg-[#121528]">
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
          delay={0.08}
          className="order-1 space-y-8 lg:order-2 lg:col-span-7"
        >
          <div className="space-y-3">
            <h2 className="text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl dark:text-violet-50">
              {copy.title}
            </h2>
            <p className="text-base font-semibold text-amber-800 sm:text-lg dark:text-violet-300">
              {PROFILE_DATA.fullName}
            </p>
            <p className="text-sm leading-relaxed text-stone-600 sm:text-base dark:text-slate-300">
              {copy.bio}
            </p>
          </div>

          <TimelineBlock
            heading={copy.experienceHeading}
            entries={copy.experience}
          />

          <TimelineBlock
            heading={copy.educationHeading}
            entries={copy.education}
          />

          <div className="space-y-3.5">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-neutral-950 dark:text-neutral-100">
              {copy.skillsHeading}
            </h3>
            <div className="flex flex-wrap gap-2">
              {PROFILE_DATA.skills.map((skill) => (
                <TechBadge key={skill} label={skill} />
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
