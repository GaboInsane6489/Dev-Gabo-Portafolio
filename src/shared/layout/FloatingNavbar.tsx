"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { m } from "framer-motion";
import {
  Briefcase,
  Code2,
  Cpu,
  Globe,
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

export function FloatingNavbar() {
  const pathname = usePathname();
  const { locale, toggleLocale } = useLocale();
  const { theme, toggleTheme } = useTheme();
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
      <header className="pointer-events-none fixed inset-x-0 top-4 z-40 flex justify-center px-2 sm:top-5 sm:px-4 print:hidden">
        <nav
          aria-label="Navegación principal"
          className="pointer-events-auto flex max-w-full items-center gap-0.5 rounded-full border border-[#E7E2D8] bg-[#FBF8F3]/90 p-1 shadow-[0_8px_30px_rgba(28,25,23,0.07)] backdrop-blur-md transition-colors duration-300 sm:gap-1 sm:p-1.5 dark:border-violet-400/20 dark:bg-[#121528]/85 dark:shadow-[0_8px_30px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(167,139,250,0.12)]"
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
                className={`relative flex items-center gap-1 rounded-full px-2 py-1.5 text-[11px] font-medium transition-colors duration-200 active:scale-[0.97] sm:gap-1.5 sm:px-3.5 sm:py-2 sm:text-sm ${
                  isActive
                    ? "text-white dark:text-[#0B0D1A]"
                    : "text-stone-600 hover:text-stone-900 dark:text-slate-300 dark:hover:text-violet-100"
                }`}
              >
                {isActive ? (
                  <m.span
                    layoutId="active-nav-pill"
                    transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
                    className="absolute inset-0 -z-10 rounded-full bg-stone-900 shadow-xs dark:bg-violet-300"
                  />
                ) : null}
                <Icon size={14} strokeWidth={2} className="hidden md:block" />
                <span>{item.label}</span>
              </Link>
            );
          })}

          <span
            aria-hidden="true"
            className="mx-0.5 h-4 w-px bg-neutral-200 sm:h-5 dark:bg-neutral-800"
          />

          <button
            type="button"
            onClick={toggleLocale}
            aria-label={
              locale === "es"
                ? "Switch language to English"
                : "Cambiar idioma a Español"
            }
            title={locale === "es" ? "Switch to English" : "Cambiar a Español"}
            className="inline-flex cursor-pointer items-center gap-1 rounded-full px-1.5 py-1.5 font-mono text-[10px] font-semibold text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-950 active:scale-95 sm:px-2.5 sm:py-2 sm:text-xs dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-neutral-100"
          >
            <Globe size={12} className="hidden sm:block" />
            <span>{locale.toUpperCase()}</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark" ? "Cambiar a modo día" : "Cambiar a modo noche"
            }
            title={theme === "dark" ? "Modo día" : "Modo noche"}
            className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-neutral-600 transition-all duration-200 hover:bg-neutral-100 hover:text-neutral-950 active:scale-95 sm:h-8 sm:w-8 dark:text-amber-300 dark:hover:bg-neutral-800 dark:hover:text-amber-200"
          >
            <m.span
              key={theme}
              initial={{ rotate: -25, opacity: 0, scale: 0.85 }}
              animate={{ rotate: 0, opacity: 1, scale: 1 }}
              transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
              className="flex items-center justify-center"
            >
              {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
            </m.span>
          </button>
        </nav>
      </header>
    </>
  );
}
