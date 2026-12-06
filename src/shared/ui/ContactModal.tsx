"use client";

import { useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Check, Copy, ExternalLink, Mail, Phone, X } from "lucide-react";
import { useLocale } from "@/shared/contexts/LocaleContext";
import { PROFILE_DATA } from "@/shared/data/profile";
import { TRANSLATIONS } from "@/data/translations";
import { useModalAccessibility } from "@/shared/hooks/useModalAccessibility";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [copied, setCopied] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const { locale } = useLocale();
  const copyText = TRANSLATIONS[locale].contactModal;

  useModalAccessibility(isOpen, dialogRef, onClose);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_DATA.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback silencioso si el navegador restringe clipboard
    }
  };

  return (
    <AnimatePresence>
      {isOpen ? (
        <m.div
          key="contact-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-neutral-950/50 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
        >
          <m.div
            ref={dialogRef}
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-3xl border border-neutral-200 bg-white p-6 shadow-2xl sm:p-8 dark:border-neutral-800 dark:bg-neutral-900"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/60 dark:text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  {copyText.availability}
                </span>
                <h3
                  id="contact-modal-title"
                  className="mt-3 text-2xl font-bold tracking-tight text-neutral-950 dark:text-neutral-50"
                >
                  {copyText.title}
                </h3>
                <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
                  {PROFILE_DATA.location}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={copyText.close}
                className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-neutral-200 text-neutral-500 transition-colors hover:border-neutral-900 hover:text-neutral-950 dark:border-neutral-700 dark:text-neutral-400 dark:hover:border-white dark:hover:text-white"
              >
                <X size={16} />
              </button>
            </div>

            <div className="mt-6 space-y-3">
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-neutral-200 bg-neutral-50/70 p-3.5 dark:border-neutral-800 dark:bg-neutral-950/70">
                <div className="flex min-w-0 items-center gap-3">
                  <Mail size={18} className="shrink-0 text-neutral-700 dark:text-neutral-300" />
                  <span className="truncate text-sm font-medium text-neutral-900 dark:text-neutral-100">
                    {PROFILE_DATA.email}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border border-neutral-200 bg-white px-3 py-1.5 text-xs font-semibold text-neutral-800 transition-colors hover:border-neutral-900 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-100 dark:hover:border-white"
                >
                  {copied ? (
                    <>
                      <Check size={13} className="text-emerald-600 dark:text-emerald-400" />
                      <span>{copyText.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy size={13} />
                      <span>{copyText.copy}</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href={`mailto:${PROFILE_DATA.email}?subject=Contacto%20desde%20Portafolio`}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-neutral-950 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200"
              >
                <Mail size={16} />
                <span>{copyText.sendEmail}</span>
              </a>

              <div className="grid grid-cols-2 gap-2.5 pt-1">
                <a
                  href="https://www.linkedin.com/in/gabriel-gonzalez-fullstack/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-neutral-200 bg-white px-4 py-2.5 text-xs font-semibold text-neutral-800 transition-colors hover:border-neutral-900 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:border-white"
                >
                  <span>LinkedIn</span>
                  <ExternalLink size={13} />
                </a>
                <a
                  href={`tel:${PROFILE_DATA.phone.replace(/\s+/g, "")}`}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-neutral-200 bg-white px-4 py-2.5 text-xs font-semibold text-neutral-800 transition-colors hover:border-neutral-900 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:border-white"
                >
                  <Phone size={13} />
                  <span>{copyText.call}</span>
                </a>
              </div>
            </div>
          </m.div>
        </m.div>
      ) : null}
    </AnimatePresence>
  );
}
