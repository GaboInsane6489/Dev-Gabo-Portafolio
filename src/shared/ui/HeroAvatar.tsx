"use client";

import Image from "next/image";
import { m, useMotionValue, useSpring, useTransform } from "framer-motion";
import type { MouseEvent } from "react";
import { useTheme } from "@/shared/contexts/ThemeContext";

interface HeroAvatarProps {
  daySrc: string;
  nightSrc: string;
  alt: string;
  statusLabel: string;
}

/**
 * Retrato Lo-Fi con transición sincronizada Día ↔ Noche sobre el fondo de oficina
 * con vista a la ciudad, usando únicamente propiedades GPU (opacity/transform).
 */
export function HeroAvatar({
  daySrc,
  nightSrc,
  alt,
  statusLabel,
}: HeroAvatarProps) {
  const { theme } = useTheme();
  const isNight = theme === "dark";

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [5, -5]), {
    stiffness: 220,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-5, 5]), {
    stiffness: 220,
    damping: 22,
  });

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(x);
    pointerY.set(y);
  };

  const handleMouseLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <m.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex justify-center lg:col-span-5 lg:justify-end"
    >
      <m.div
        animate={{ y: [0, -5, 0] }}
        transition={{
          duration: 5.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformPerspective: 900,
        }}
        className="group relative aspect-square w-full max-w-[230px] will-change-transform sm:max-w-[310px] lg:max-w-[355px]"
      >
        <div
          aria-hidden="true"
          className={`absolute -inset-3 rounded-[2.2rem] blur-2xl transition-all duration-700 ${
            isNight
              ? "bg-gradient-to-tr from-violet-600/30 via-indigo-500/15 to-cyan-400/20 opacity-90"
              : "bg-gradient-to-tr from-amber-500/20 via-orange-300/10 to-stone-900/5 opacity-80 group-hover:opacity-100"
          }`}
        />

        <div className="relative h-full w-full overflow-hidden rounded-3xl border border-[#E7E2D8] bg-[#FBF8F3] shadow-[0_24px_60px_-24px_rgba(28,25,23,0.22)] transition-colors duration-500 dark:border-violet-400/25 dark:bg-[#0B0D1A] dark:shadow-[0_24px_70px_-20px_rgba(139,92,246,0.35)]">
          <Image
            src={daySrc}
            alt={alt}
            fill
            priority
            sizes="(max-width: 768px) 350px, 390px"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025]"
          />

          <Image
            src={nightSrc}
            alt=""
            aria-hidden="true"
            fill
            priority
            sizes="(max-width: 768px) 350px, 390px"
            className={`object-cover transition-all duration-700 ease-out group-hover:scale-[1.025] ${
              isNight ? "opacity-100" : "opacity-0"
            }`}
          />

          <div className="absolute bottom-3.5 left-3.5 inline-flex items-center gap-2 rounded-full border border-neutral-200/90 bg-white/90 px-3 py-1.5 text-[11px] font-medium text-neutral-800 shadow-xs backdrop-blur-md transition-colors duration-300 dark:border-neutral-700/80 dark:bg-neutral-950/85 dark:text-neutral-100">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span>{statusLabel}</span>
          </div>
        </div>
      </m.div>
    </m.div>
  );
}
