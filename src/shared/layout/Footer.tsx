"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Check, Copy, FileText } from "lucide-react";
import { useLocale } from "@/shared/contexts/LocaleContext";
import { PROFILE_DATA } from "@/shared/data/profile";
import { SocialLinks } from "@/shared/ui/SocialLinks";

export function Footer() {
  const pathname = usePathname();
  const { locale } = useLocale();
  const [copied, setCopied] = useState(false);

  if (pathname === "/cv") {
    return null;
  }

  const isEn = locale === "en";

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_DATA.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard restriction
    }
  };

  return (
    <footer className="border-t border-[#E7E2D8] bg-[#FBF8F3]/75 backdrop-blur-xs transition-colors duration-300 dark:border-violet-400/15 dark:bg-[#0B0D1A]/85 print:hidden">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 pb-24 pt-4 md:flex-row md:py-4 md:pr-36">
        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-stone-500 dark:text-slate-400">
          <span className="inline-flex items-center gap-1.5 font-medium text-stone-800 dark:text-violet-100">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            {isEn ? "Available · Caracas / Remote" : "Disponible · Caracas / Remoto"}
          </span>
          <span aria-hidden="true" className="text-stone-300 dark:text-violet-900">
            •
          </span>
          <span>© 2026 {PROFILE_DATA.firstName} González</span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#E7E2D8] bg-white px-3 py-1.5 font-mono text-[11px] font-medium text-stone-700 transition-colors hover:border-amber-600 hover:text-stone-950 dark:border-violet-400/20 dark:bg-[#121528] dark:text-slate-300 dark:hover:border-violet-400 dark:hover:text-white"
          >
            {copied ? (
              <>
                <Check size={12} className="text-emerald-500" />
                <span>{isEn ? "Copied" : "Copiado"}</span>
              </>
            ) : (
              <>
                <Copy size={12} />
                <span>{PROFILE_DATA.email}</span>
              </>
            )}
          </button>

          <Link
            href="/cv"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E7E2D8] bg-white px-3 py-1.5 text-xs font-medium text-stone-700 transition-colors hover:border-amber-600 hover:text-stone-950 dark:border-violet-400/20 dark:bg-[#121528] dark:text-slate-300 dark:hover:border-violet-400 dark:hover:text-white"
          >
            <FileText size={13} />
            <span>CV</span>
          </Link>

          <SocialLinks links={PROFILE_DATA.socials} size="sm" />
        </div>
      </div>
    </footer>
  );
}
