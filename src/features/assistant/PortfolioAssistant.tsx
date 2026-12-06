"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, m } from "framer-motion";
import { ArrowUpRight, Send, Sparkles, X } from "lucide-react";
import { useLocale } from "@/shared/contexts/LocaleContext";
import { EASE_OUT_EXPO } from "@/shared/motion/MotionPrimitives";
import {
  generateAssistantReply,
  QUICK_PROMPTS,
  type ChatMessage,
} from "./chatEngine";

export function PortfolioAssistant() {
  const pathname = usePathname();
  const { locale } = useLocale();
  const isEn = locale === "en";

  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [lastTopic, setLastTopic] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: "welcome",
      sender: "bot",
      text: isEn
        ? "Hi! I'm Gabo's assistant. Ask me about his production work, stack, diplomas, or hiring availability."
        : "¡Hola! Soy el asistente de Gabo. Pregúntame sobre su experiencia en producción, stack, certificados o disponibilidad.",
    },
  ]);

  const listRef = useRef<HTMLDivElement>(null);
  const msgCounterRef = useRef(1);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    window.addEventListener("gabo-open-assistant", handleOpen);
    return () => window.removeEventListener("gabo-open-assistant", handleOpen);
  }, []);

  if (pathname === "/cv") {
    return null;
  }

  const sendQuery = (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed) return;

    const userId = `u-${msgCounterRef.current++}`;
    const botId = `b-${msgCounterRef.current++}`;

    const userMsg: ChatMessage = {
      id: userId,
      sender: "user",
      text: trimmed,
    };

    const reply = generateAssistantReply(trimmed, locale, lastTopic);
    setLastTopic(reply.topic);

    const botMsg: ChatMessage = {
      id: botId,
      sender: "bot",
      text: reply.text,
      links: reply.links,
      suggestions: reply.suggestions,
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput("");
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendQuery(input);
  };

  const quickPrompts = QUICK_PROMPTS[locale];

  return (
    <div className="fixed bottom-20 right-3 z-40 md:bottom-5 md:right-5 print:hidden">
      <AnimatePresence>
        {isOpen ? (
          <m.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
            className="mb-3 flex h-[430px] w-[min(92vw,360px)] flex-col overflow-hidden rounded-2xl border border-[#E7E2D8] bg-[#FBF8F3]/95 shadow-2xl backdrop-blur-md dark:border-violet-400/30 dark:bg-[#121528]/95"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#E7E2D8] bg-white/80 px-4 py-3 dark:border-violet-400/20 dark:bg-[#0B0D1A]/80">
              <div className="flex items-center gap-2.5">
                <span className="relative h-8 w-8 overflow-hidden rounded-xl border border-amber-700/30 bg-[#0B0D1A] dark:border-violet-400/30">
                  <Image
                    src="/images/fox-emblem.jpg"
                    alt="Gabo AI"
                    fill
                    sizes="32px"
                    className="object-cover"
                  />
                </span>
                <div>
                  <p className="text-xs font-bold text-stone-900 dark:text-violet-50">
                    {isEn ? "Gabo AI Assistant" : "Asistente IA de Gabo"}
                  </p>
                  <p className="flex items-center gap-1 font-mono text-[10px] text-emerald-600 dark:text-emerald-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    <span>{isEn ? "Online · Instant" : "En línea · Respuesta 0ms"}</span>
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label={isEn ? "Close assistant" : "Cerrar asistente"}
                className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-stone-500 transition-colors hover:bg-stone-200/70 hover:text-stone-900 dark:text-slate-400 dark:hover:bg-violet-400/15 dark:hover:text-white"
              >
                <X size={15} />
              </button>
            </div>

            {/* Mensajes */}
            <div
              ref={listRef}
              className="flex-1 space-y-3 overflow-y-auto px-3.5 py-3"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.sender === "user" ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                      msg.sender === "user"
                        ? "bg-stone-900 text-white dark:bg-violet-400 dark:text-[#0B0D1A]"
                        : "border border-[#E7E2D8] bg-white text-stone-700 dark:border-violet-400/20 dark:bg-[#0B0D1A] dark:text-slate-200"
                    }`}
                  >
                    {msg.text}
                  </div>

                  {msg.links && msg.links.length > 0 ? (
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {msg.links.map((link) => (
                        <Link
                          key={link.href}
                          href={link.href}
                          onClick={() => setIsOpen(false)}
                          className="inline-flex items-center gap-1 rounded-full border border-amber-700/30 bg-white px-2.5 py-1 font-mono text-[10px] font-semibold text-amber-800 transition-colors hover:bg-amber-700 hover:text-white dark:border-violet-400/30 dark:bg-[#0B0D1A] dark:text-violet-300 dark:hover:bg-violet-400 dark:hover:text-[#0B0D1A]"
                        >
                          <span>{link.label}</span>
                          <ArrowUpRight size={10} />
                        </Link>
                      ))}
                    </div>
                  ) : null}

                  {msg.suggestions && msg.suggestions.length > 0 ? (
                    <div className="mt-1.5 flex flex-wrap gap-1">
                      {msg.suggestions.map((sug) => (
                        <button
                          key={sug}
                          type="button"
                          onClick={() => sendQuery(sug)}
                          className="cursor-pointer rounded-full border border-[#E7E2D8] bg-[#FBF8F3] px-2.5 py-1 text-[10px] font-medium text-stone-600 transition-colors hover:border-amber-600 hover:text-stone-900 dark:border-violet-400/20 dark:bg-[#121528] dark:text-slate-300 dark:hover:border-violet-400 dark:hover:text-white"
                        >
                          {sug}
                        </button>
                      ))}
                    </div>
                  ) : null}
                </div>
              ))}

              {/* Preguntas rápidas iniciales */}
              {messages.length === 1 ? (
                <div className="space-y-1.5 pt-1">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-stone-400 dark:text-slate-500">
                    {isEn ? "Quick questions" : "Preguntas rápidas"}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {quickPrompts.map((prompt) => (
                      <button
                        key={prompt.id}
                        type="button"
                        onClick={() => sendQuery(prompt.query)}
                        className="cursor-pointer rounded-xl border border-[#E7E2D8] bg-white px-2.5 py-1.5 text-left text-[11px] font-medium text-stone-700 transition-colors hover:border-amber-600 hover:text-stone-950 dark:border-violet-400/20 dark:bg-[#0B0D1A] dark:text-slate-200 dark:hover:border-violet-400"
                      >
                        {prompt.label}
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>

            {/* Input (16px en móvil para evitar auto-zoom iOS) */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-[#E7E2D8] bg-white/85 px-3 py-2 dark:border-violet-400/20 dark:bg-[#0B0D1A]/85"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={
                  isEn ? "Ask about stack, experience..." : "Pregunta sobre stack, experiencia..."
                }
                className="min-h-[40px] flex-1 bg-transparent text-base text-stone-900 outline-none placeholder:text-stone-400 sm:text-xs dark:text-violet-50 dark:placeholder:text-slate-500"
              />
              <button
                type="submit"
                aria-label={isEn ? "Send" : "Enviar"}
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg bg-stone-900 text-white transition-colors hover:bg-stone-800 sm:h-7 sm:w-7 dark:bg-violet-400 dark:text-[#0B0D1A] dark:hover:bg-violet-300"
              >
                <Send size={13} />
              </button>
            </form>
          </m.div>
        ) : null}
      </AnimatePresence>

      {/* Botón flotante */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isEn ? "Open AI Assistant" : "Abrir Asistente IA"}
        className="ml-auto flex cursor-pointer items-center gap-2 rounded-full border border-[#E7E2D8] bg-stone-900 px-4 py-2.5 text-xs font-semibold text-white shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-stone-800 active:scale-[0.97] dark:border-violet-400/35 dark:bg-violet-400 dark:text-[#0B0D1A] dark:hover:bg-violet-300"
      >
        <Sparkles size={14} />
        <span>{isEn ? "Ask AI" : "Asistente IA"}</span>
      </button>
    </div>
  );
}
