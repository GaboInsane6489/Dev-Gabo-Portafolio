"use client";

import { Code2, Cpu, Layers } from "lucide-react";
import { SpotlightCard } from "@/shared/motion/MotionPrimitives";
import type { ServiceItem } from "@/shared/types/portfolio";

interface ServiceCardProps {
  service: ServiceItem;
}

const SERVICE_ICONS = {
  layers: Layers,
  cpu: Cpu,
  code: Code2,
} as const;

export function ServiceCard({ service }: ServiceCardProps) {
  const Icon = SERVICE_ICONS[service.iconName];

  return (
    <SpotlightCard className="h-full p-5 text-center sm:p-6">
      <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl border border-[#E7E2D8] bg-[#FBF8F3] text-amber-700 transition-colors duration-300 group-hover:border-stone-900 group-hover:bg-stone-900 group-hover:text-white dark:border-violet-400/25 dark:bg-[#0B0D1A] dark:text-violet-300 dark:group-hover:border-violet-300 dark:group-hover:bg-violet-300 dark:group-hover:text-[#0B0D1A]">
        <Icon size={20} strokeWidth={1.85} />
      </div>

      <h3 className="mt-3.5 text-base font-bold tracking-tight text-stone-900 sm:text-lg dark:text-violet-50">
        {service.title}
      </h3>
      <p className="mt-2 flex-1 text-xs leading-relaxed text-stone-600 sm:text-sm dark:text-slate-300">
        {service.description}
      </p>

      <div className="mt-3.5 flex flex-wrap justify-center gap-1.5 pt-1">
        {service.highlights.map((item) => (
          <span
            key={item}
            className="rounded-md bg-[#FBF8F3] px-2 py-0.5 font-mono text-[11px] font-medium text-stone-600 dark:bg-[#0B0D1A] dark:text-slate-300"
          >
            {item}
          </span>
        ))}
      </div>
    </SpotlightCard>
  );
}
