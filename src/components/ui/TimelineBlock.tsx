import type { TimelineEntry } from "@/types/portfolio";

interface TimelineBlockProps {
  heading: string;
  entries: TimelineEntry[];
}

export function TimelineBlock({ heading, entries }: TimelineBlockProps) {
  return (
    <div className="space-y-4">
      <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-stone-900 dark:text-violet-200">
        {heading}
      </h3>
      <div className="space-y-5 border-l-2 border-[#E7E2D8] pl-4 dark:border-violet-400/25">
        {entries.map((entry) => (
          <div key={entry.id} className="relative space-y-1.5">
            <span
              aria-hidden="true"
              className="absolute -left-[21px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-[#FBF8F3] bg-amber-600 dark:border-[#0B0D1A] dark:bg-violet-400"
            />
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
              <p className="text-sm font-semibold text-stone-900 sm:text-base dark:text-violet-50">
                {entry.title}
              </p>
              <span className="font-mono text-xs text-stone-500 dark:text-slate-400">
                {entry.period}
              </span>
            </div>
            <p className="text-xs font-medium text-amber-800/90 sm:text-sm dark:text-violet-300">
              {entry.organization}
              {entry.location ? ` · ${entry.location}` : ""}
            </p>
            <p className="text-sm leading-relaxed text-stone-600 dark:text-slate-300">
              {entry.description}
            </p>
            {entry.highlights && entry.highlights.length > 0 ? (
              <ul className="mt-2 space-y-1 text-xs leading-relaxed text-stone-600 sm:text-sm dark:text-slate-300">
                {entry.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-amber-600 dark:bg-violet-400"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}
