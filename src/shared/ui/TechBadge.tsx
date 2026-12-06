interface TechBadgeProps {
  label: string;
  variant?: "default" | "compact";
}

export function TechBadge({ label, variant = "default" }: TechBadgeProps) {
  const paddingClass =
    variant === "compact" ? "px-2.5 py-1 text-xs" : "px-3.5 py-1.5 text-xs sm:text-sm";

  return (
    <span
      className={`inline-flex items-center rounded-full border border-[#E7E2D8] bg-[#FBF8F3] font-medium text-stone-700 transition-colors duration-200 hover:border-amber-600/60 hover:bg-white hover:text-stone-950 dark:border-violet-400/20 dark:bg-[#0B0D1A]/80 dark:text-slate-300 dark:hover:border-violet-400/50 dark:hover:bg-[#121528] dark:hover:text-violet-100 ${paddingClass}`}
    >
      {label}
    </span>
  );
}
