import { Mail } from "lucide-react";
import type { SocialLink } from "@/shared/types/portfolio";

interface SocialLinksProps {
  links: SocialLink[];
  size?: "sm" | "md";
}

function GithubIcon({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedinIcon({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export function SocialLinks({ links, size = "md" }: SocialLinksProps) {
  const boxClass = size === "sm" ? "h-9 w-9 rounded-lg" : "h-10 w-10 rounded-xl";
  const iconSize = size === "sm" ? 16 : 18;

  return (
    <div className="flex items-center gap-2.5">
      {links.map((item) => {
        return (
          <a
            key={item.id}
            href={item.href}
            target={item.external ? "_blank" : undefined}
            rel={item.external ? "noopener noreferrer" : undefined}
            aria-label={item.label}
            title={item.label}
            className={`inline-flex ${boxClass} items-center justify-center border border-[#E7E2D8] bg-white text-stone-600 transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-600 hover:text-stone-950 hover:shadow-sm dark:border-violet-400/20 dark:bg-[#121528] dark:text-slate-300 dark:hover:border-violet-400 dark:hover:text-violet-100`}
          >
            {item.id === "github" ? (
              <GithubIcon size={iconSize} />
            ) : item.id === "linkedin" ? (
              <LinkedinIcon size={iconSize} />
            ) : (
              <Mail size={iconSize} strokeWidth={1.9} />
            )}
          </a>
        );
      })}
    </div>
  );
}
