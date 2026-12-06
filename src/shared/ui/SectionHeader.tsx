interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  as?: "h1" | "h2";
}

export function SectionHeader({
  title,
  subtitle,
  align = "center",
  as = "h1",
}: SectionHeaderProps) {
  const alignmentClass = align === "center" ? "text-center mx-auto" : "text-left";
  const HeadingTag = as;

  return (
    <div className={`max-w-2xl ${alignmentClass}`}>
      <HeadingTag className="text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl dark:text-violet-50">
        {title}
      </HeadingTag>
      {subtitle ? (
        <p className="mt-2 text-sm text-stone-500 sm:text-base dark:text-slate-400">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
