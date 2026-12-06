"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { m } from "framer-motion";
import {
  Briefcase,
  Code2,
  Cpu,
  Home,
  Moon,
  Sun,
  User,
} from "lucide-react";
import { useLocale } from "@/shared/contexts/LocaleContext";
import { useTheme } from "@/shared/contexts/ThemeContext";
import { NAV_ITEMS } from "@/shared/data/nav";
import { EASE_OUT_EXPO } from "@/shared/motion/MotionPrimitives";
import type { SectionId } from "@/shared/types/portfolio";

const NAV_ICONS: Record<SectionId, typeof Home> = {
  inicio: Home,
  acerca: User,
  experiencia: Briefcase,
  ingenieria: Cpu,
  servicios: Code2,
};

function SegmentedControls({ compact = false }: { compact?: boolean }) {
  const { locale, toggleLocale } = useLocale();
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="flex items-center gap-1.5">
      {/* Segmented Language Switcher (ES | EN) */}
      <div
        role="group"
        aria-label="Language selector"
        className="relative z-0 inline-flex items-center rounded-full border border-[#E7E2D8] bg-[#EFEAE0]/90 p-0.5 dark:border-violet-400/20 dark:bg-[#0B0D1A]/90"
      >
        {(["es", "en"] as const).map((lang) => {
          const active = locale === lang;
          return (
            <button
              key={lang}
              type="button"
              onClick={() => {
                if (!active) toggleLocale();
              }}
              aria-pressed={active}
              className={`relative cursor-pointer rounded-full font-mono text-[10px] font-bold uppercase transition-colors ${
                compact ? "px-2 py-1" : "px-2.5 py-1 text-[11px]"
              } ${
                active
                  ? "text-white dark:text-[#0B0D1A]"
                  : "text-stone-500 hover:text-stone-900 dark:text-slate-400 dark:hover:text-white"
              }`}
            >
              {active ? (
                <m.span
                  layoutId={compact ? "mob-locale-pill" : "desk-locale-pill"}
                  transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                  className="absolute inset-0 -z-10 rounded-full bg-stone-900 dark:bg-violet-300"
                />
              ) : null}
              <span>{lang}</span>
            </button>
          );
        })}
      </div>

      {/* Segmented Theme Switcher (Day | Night) */}
      <div
        role="group"
        aria-label="Theme selector"
        className="relative z-0 inline-flex items-center rounded-full border border-[#E7E2D8] bg-[#EFEAE0]/90 p-0.5 dark:border-violet-400/20 dark:bg-[#0B0D1A]/90"
      >
        {(["light", "dark"] as const).map((mode) => {
          const active = theme === mode;
          const Icon = mode === "light" ? Sun : Moon;
          return (
            <button
              key={mode}
              type="button"
              onClick={() => {
                if (!active) toggleTheme();
              }}
              aria-label={mode === "light" ? "Modo día" : "Modo noche"}
              aria-pressed={active}
              className={`relative flex cursor-pointer items-center justify-center rounded-full transition-colors ${
                compact ? "h-6 w-6" : "h-7 w-7"
              } ${
                active
                  ? mode === "light"
                    ? "text-white"
                    : "text-[#0B0D1A]"
                  : "text-stone-500 hover:text-stone-900 dark:text-slate-400 dark:hover:text-white"
              }`}
            >
              {active ? (
                <m.span
                  layoutId={compact ? "mob-theme-pill" : "desk-theme-pill"}
                  transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                  className={`absolute inset-0 -z-10 rounded-full ${
                    mode === "light" ? "bg-amber-700" : "bg-violet-300"
                  }`}
                />
              ) : null}
              <Icon size={12} strokeWidth={2.2} />
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function FloatingNavbar() {
  const pathname = usePathname();
  const { locale } = useLocale();
  const navItems = NAV_ITEMS[locale];

  if (pathname === "/cv") {
    return null;
  }

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-30 h-20 bg-gradient-to-b from-[#FBF8F3]/90 via-[#FBF8F3]/45 to-transparent dark:from-[#0B0D1A]/90 dark:via-[#0B0D1A]/45 print:hidden"
      />

      {/* Desktop Top Dock (md+) */}
      <header className="pointer-events-none fixed inset-x-0 top-4 z-40 hidden justify-center px-4 md:flex print:hidden">
        <nav
          aria-label="Navegación principal"
          className="pointer-events-auto flex items-center gap-1.5 rounded-full border border-[#E7E2D8] bg-[#FBF8F3]/90 py-1.5 pl-2 pr-2 shadow-[0_8px_30px_rgba(28,25,23,0.08)] backdrop-blur-md transition-colors duration-300 dark:border-violet-400/20 dark:bg-[#121528]/85 dark:shadow-[0_8px_30px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(167,139,250,0.12)]"
        >
          {/* Emblema Zorro */}
          <Link
            href="/"
            aria-label="Inicio — Gabriel González"
            className="group flex items-center gap-2 rounded-full py-0.5 pl-0.5 pr-2 transition-colors hover:bg-[#EFEAE0]/60 dark:hover:bg-violet-400/10"
          >
            <span className="relative h-7 w-7 overflow-hidden rounded-full border border-amber-700/30 bg-[#0B0D1A] ring-2 ring-transparent transition-all group-hover:ring-amber-600/30 dark:border-violet-400/40 dark:group-hover:ring-violet-400/30">
              <Image
                src="/images/fox-emblem.jpg"
                alt="Gabo Emblem"
                fill
                sizes="28px"
                className="object-cover"
              />
            </span>
            <span className="font-mono text-xs font-bold tracking-tight text-stone-900 dark:text-violet-100">
              Gabo
            </span>
          </Link>

          <span
            aria-hidden="true"
            className="h-4 w-px bg-[#E7E2D8] dark:bg-violet-400/20"
          />

          {/* Tabs centrales */}
          <div className="flex items-center gap-0.5">
            {navItems.map((item) => {
              const isActive =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              const Icon = NAV_ICONS[item.id];

              return (
                <Link
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors duration-200 active:scale-[0.97] lg:px-3.5 lg:text-sm ${
                    isActive
                      ? "text-white dark:text-[#0B0D1A]"
                      : "text-stone-600 hover:text-stone-900 dark:text-slate-300 dark:hover:text-violet-100"
                  }`}
                >
                  {isActive ? (
                    <m.span
                      layoutId="active-nav-pill"
                      transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                      className="absolute inset-0 -z-10 rounded-full bg-stone-900 shadow-xs dark:bg-violet-300"
                    />
                  ) : null}
                  <Icon size={14} strokeWidth={2} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>

          <span
            aria-hidden="true"
            className="h-4 w-px bg-[#E7E2D8] dark:bg-violet-400/20"
          />

          <SegmentedControls />
        </nav>
      </header>

      {/* Mobile Top Bar (< md): Emblema + Switchers táctiles */}
      <header className="pointer-events-none fixed inset-x-0 top-3 z-40 flex justify-between px-3 md:hidden print:hidden">
        <div className="pointer-events-auto flex w-full items-center justify-between rounded-full border border-[#E7E2D8] bg-[#FBF8F3]/92 px-2.5 py-1.5 shadow-[0_8px_24px_rgba(28,25,23,0.08)] backdrop-blur-md dark:border-violet-400/20 dark:bg-[#121528]/90">
          <Link href="/" className="flex items-center gap-2">
            <span className="relative h-7 w-7 overflow-hidden rounded-full border border-amber-700/30 bg-[#0B0D1A] dark:border-violet-400/40">
              <Image
                src="/images/fox-emblem.jpg"
                alt="Gabo Emblem"
                fill
                sizes="28px"
                className="object-cover"
              />
            </span>
            <span className="font-mono text-xs font-bold text-stone-900 dark:text-violet-100">
              Gabo.dev
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          </Link>

          <SegmentedControls compact />
        </div>
      </header>

      {/* Mobile Bottom Ergonomic Dock (< md) */}
      <nav
        aria-label="Navegación móvil"
        className="fixed inset-x-3 bottom-3 z-40 flex items-center justify-around rounded-2xl border border-[#E7E2D8] bg-[#FBF8F3]/95 p-1 shadow-[0_12px_32px_rgba(28,25,23,0.14)] backdrop-blur-md md:hidden dark:border-violet-400/25 dark:bg-[#121528]/95 dark:shadow-[0_12px_32px_rgba(0,0,0,0.65)] print:hidden"
      >
        {navItems.map((item) => {
          const isActive =
            item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
          const Icon = NAV_ICONS[item.id];

          return (
            <Link
              key={item.id}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={`relative flex min-h-[44px] flex-1 touch-manipulation flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1 text-[10px] font-semibold transition-colors ${
                isActive
                  ? "text-white dark:text-[#0B0D1A]"
                  : "text-stone-500 hover:text-stone-900 dark:text-slate-400 dark:hover:text-violet-100"
              }`}
            >
              {isActive ? (
                <m.span
                  layoutId="mobile-nav-pill"
                  transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                  className="absolute inset-0 -z-10 rounded-xl bg-stone-900 dark:bg-violet-300"
                />
              ) : null}
              <Icon size={15} strokeWidth={2} />
              <span className="truncate">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}
