"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

interface TypewriterRoleProps {
  roles: string[];
  typingSpeedMs?: number;
  deletingSpeedMs?: number;
  pauseMs?: number;
}

function subscribeReducedMotion(callback: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getReducedMotionSnapshot(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot(): boolean {
  return false;
}

export function TypewriterRole({
  roles,
  typingSpeedMs = 68,
  deletingSpeedMs = 38,
  pauseMs = 1750,
}: TypewriterRoleProps) {
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState(roles[0] ?? "");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion || roles.length <= 1) return;

    const currentRole = roles[roleIndex] ?? "";
    let timeoutId: ReturnType<typeof setTimeout>;

    if (!isDeleting && text === currentRole) {
      timeoutId = setTimeout(() => setIsDeleting(true), pauseMs);
    } else if (isDeleting && text === "") {
      timeoutId = setTimeout(() => {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }, 180);
    } else {
      const nextText = isDeleting
        ? currentRole.slice(0, Math.max(0, text.length - 1))
        : currentRole.slice(0, text.length + 1);

      timeoutId = setTimeout(
        () => setText(nextText),
        isDeleting ? deletingSpeedMs : typingSpeedMs
      );
    }

    return () => clearTimeout(timeoutId);
  }, [
    text,
    isDeleting,
    roleIndex,
    roles,
    typingSpeedMs,
    deletingSpeedMs,
    pauseMs,
    prefersReducedMotion,
  ]);

  const displayedText = prefersReducedMotion ? (roles[0] ?? "") : text;

  return (
    <p
      className="min-h-[2.25rem] text-xl font-semibold tracking-tight text-stone-800 sm:text-2xl dark:text-violet-100"
      aria-live="polite"
    >
      <span>{displayedText}</span>
      <span
        aria-hidden="true"
        className="ml-1 inline-block h-[1.15em] w-[2.5px] translate-y-[0.16em] animate-pulse rounded-full bg-amber-600 motion-reduce:animate-none dark:bg-violet-400"
      />
    </p>
  );
}
