"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  Cpu,
  ExternalLink,
  FileText,
  Layers,
  Mail,
  Send,
  Sparkles,
} from "lucide-react";
import { useLocale } from "@/shared/contexts/LocaleContext";
import { useTheme } from "@/shared/contexts/ThemeContext";
import { PROFILE_DATA } from "@/shared/data/profile";
import { TRANSLATIONS } from "@/data/translations";
import {
  SpotlightCard,
  StaggerGroup,
  StaggerItem,
} from "@/shared/motion/MotionPrimitives";
import { SectionHeader } from "@/shared/ui/SectionHeader";

type InquiryTopic = "web-bff" | "ai-n8n" | "fullstack-systems";
type UrgencyMode = "immediate" | "this-month" | "remote-role";

const SERVICE_ICONS = {
  layers: Layers,
  cpu: Cpu,
  code: Code2,
} as const;

export function ServicesSection() {
  const { locale } = useLocale();
  const { theme } = useTheme();
  const isNight = theme === "dark";
  const copy = TRANSLATIONS[locale].services;
  const isEn = locale === "en";

  const [topic, setTopic] = useState<InquiryTopic>("web-bff");
  const [urgency, setUrgency] = useState<UrgencyMode>("remote-role");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const topics: { id: InquiryTopic; label: string; subjectPrefix: string }[] = [
    {
      id: "web-bff",
      label: isEn ? "Web & BFF" : "Web & BFF",
      subjectPrefix: isEn ? "Web / BFF" : "Arquitectura Web / BFF",
    },
    {
      id: "ai-n8n",
      label: isEn ? "AI & n8n" : "IA & n8n",
      subjectPrefix: isEn ? "AI & n8n" : "Automatización IA & n8n",
    },
    {
      id: "fullstack-systems",
      label: isEn ? "Full Stack" : "Full Stack",
      subjectPrefix: isEn ? "Full Stack" : "Full Stack",
    },
  ];

  const urgencies: { id: UrgencyMode; label: string }[] = [
    { id: "immediate", label: isEn ? "Immediate" : "Inmediato" },
    { id: "this-month", label: isEn ? "This Month" : "Este mes" },
    { id: "remote-role", label: isEn ? "Remote Role" : "Rol Remoto" },
  ];

  const smartStarters = [
    {
      id: "role",
      label: isEn ? "Hiring Full Stack Dev" : "Buscamos Dev Full Stack",
      topic: "fullstack-systems" as InquiryTopic,
      urgency: "remote-role" as UrgencyMode,
      text: isEn
        ? "Hi Gabriel, we are looking for a Full Stack / Next.js engineer for a remote team. We'd love to review your availability and BFF/Hasura experience."
        : "Hola Gabriel, buscamos un ingeniero Full Stack / Next.js para equipo remoto. Nos gustaría conversar sobre tu disponibilidad y experiencia con BFF/Hasura.",
    },
    {
      id: "ai-n8n",
      label: isEn ? "Automate AI / n8n flow" : "Automatizar flujo IA/n8n",
      topic: "ai-n8n" as InquiryTopic,
      urgency: "immediate" as UrgencyMode,
      text: isEn
        ? "Hi Gabriel, we need to integrate AI workflows in n8n with a resilient Next.js UI (SSE streaming / authenticated webhooks). Can we scope a sprint?"
        : "Hola Gabriel, necesitamos conectar flujos IA en n8n con una interfaz Next.js resiliente (streaming SSE / webhooks autenticados). ¿Podemos revisar el alcance?",
    },
    {
      id: "audit",
      label: isEn ? "Optimize / harden app" : "Optimizar/asegurar app",
      topic: "web-bff" as InquiryTopic,
      urgency: "this-month" as UrgencyMode,
      text: isEn
        ? "Hi Gabriel, we want to harden our Next.js/API security (HttpOnly, RBAC, Stored Procedures) and optimize frontend performance. Let's talk."
        : "Hola Gabriel, queremos reforzar la seguridad de nuestra app Next.js/API (HttpOnly, RBAC, Stored Procedures) y optimizar rendimiento. Conversemos.",
    },
  ];

  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const isNameValid = name.trim().length >= 2;
  const isMessageValid = message.trim().length >= 15;
  const completedFields = [isNameValid, isEmailValid, isMessageValid].filter(Boolean).length;

  const selectedTopic = topics.find((t) => t.id === topic) ?? topics[0]!;
  const selectedUrgency = urgencies.find((u) => u.id === urgency) ?? urgencies[0]!;

  const briefSubject = `[${selectedTopic.subjectPrefix} · ${selectedUrgency.label}] ${name.trim() || (isEn ? "Portfolio Inquiry" : "Contacto Portafolio")}`;
  const briefBody = `${isEn ? "Name" : "Nombre"}: ${name.trim()}\nEmail: ${email.trim()}\n${isEn ? "Focus" : "Servicio"}: ${selectedTopic.label}\n${isEn ? "Timeline" : "Modalidad"}: ${selectedUrgency.label}\n\n${message.trim()}`;

  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PROFILE_DATA.email)}&su=${encodeURIComponent(briefSubject)}&body=${encodeURIComponent(briefBody)}`;
  const mailtoUrl = `mailto:${PROFILE_DATA.email}?subject=${encodeURIComponent(briefSubject)}&body=${encodeURIComponent(briefBody)}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_DATA.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Ignore clipboard restriction
    }
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(`${briefSubject}\n\n${briefBody}`);
      setCopiedBrief(true);
      setTimeout(() => setCopiedBrief(false), 2200);
    } catch {
      // Ignore clipboard restriction
    }
  };

  const handleApplyStarter = (starter: (typeof smartStarters)[number]) => {
    setTopic(starter.topic);
    setUrgency(starter.urgency);
    setMessage(starter.text);
    setIsSubmitted(false);
  };

  const handleSelectService = (serviceId: string) => {
    if (
      serviceId === "web-bff" ||
      serviceId === "ai-n8n" ||
      serviceId === "fullstack-systems"
    ) {
      setTopic(serviceId);
      setIsSubmitted(false);
    }
    const target = document.getElementById("contacto-concierge");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitted(true);
  };

  const githubUrl =
    PROFILE_DATA.socials.find((s) => s.id === "github")?.href ??
    "https://github.com/GaboInsane6489";
  const linkedinUrl =
    PROFILE_DATA.socials.find((s) => s.id === "linkedin")?.href ??
    "https://www.linkedin.com/in/gabriel-gonzález-020964329/";

  return (
    <section className="pb-12 pt-20 sm:pb-14 sm:pt-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          as="h1"
          title={isEn ? "Let's Build Together" : "Contacto y Servicios"}
          subtitle={
            isEn
              ? "Direct channel for engineering teams, remote roles, and high-impact products"
              : "Canal directo para equipos de ingeniería, roles remotos y proyectos estratégicos"
          }
        />

        {/* BLOQUE 1 (PRIMERO): Concierge de Contacto */}
        <div
          id="contacto-concierge"
          className="mt-6 grid scroll-mt-24 gap-5 lg:grid-cols-12"
        >
          {/* Formulario Pulido (7 cols) */}
          <SpotlightCard className="p-5 sm:p-6 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-bold tracking-tight text-stone-900 sm:text-xl dark:text-violet-50">
                {isEn ? "Send a Direct Message" : "Envíame un mensaje directo"}
              </h2>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/[0.08] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-700 dark:text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                <span>{isEn ? "Reply < 24h" : "Respuesta < 24h"}</span>
              </span>
            </div>

            <p className="mt-1 text-xs text-stone-600 sm:text-sm dark:text-slate-300">
              {isEn
                ? "Pick a focus area and share your context."
                : "Elige el motivo y cuéntame brevemente qué necesitas."}
            </p>

            {/* Selector de Contexto en 2 pasos rápidos */}
            <div className="mt-3.5 grid gap-3 sm:grid-cols-2">
              <div>
                <p className="mb-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-stone-400 dark:text-slate-400">
                  {isEn ? "1. Service" : "1. Servicio"}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {topics.map((item) => {
                    const active = topic === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setTopic(item.id);
                          setIsSubmitted(false);
                        }}
                        className={`min-h-[34px] cursor-pointer rounded-full px-3 py-1 font-mono text-[11px] font-semibold transition-colors ${
                          active
                            ? "bg-amber-700 text-white shadow-2xs dark:bg-violet-300 dark:text-[#0B0D1A]"
                            : "border border-[#E7E2D8] bg-[#FBF8F3] text-stone-600 hover:border-amber-600 hover:text-stone-900 dark:border-violet-400/20 dark:bg-[#0B0D1A] dark:text-slate-300 dark:hover:border-violet-400"
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="mb-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-stone-400 dark:text-slate-400">
                  {isEn ? "2. Urgency / Mode" : "2. Urgencia / Modalidad"}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {urgencies.map((item) => {
                    const active = urgency === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setUrgency(item.id);
                          setIsSubmitted(false);
                        }}
                        className={`min-h-[34px] cursor-pointer rounded-full px-3 py-1 font-mono text-[11px] font-semibold transition-colors ${
                          active
                            ? "bg-stone-900 text-white shadow-2xs dark:bg-violet-400 dark:text-[#0B0D1A]"
                            : "border border-[#E7E2D8] bg-[#FBF8F3] text-stone-600 hover:border-amber-600 hover:text-stone-900 dark:border-violet-400/20 dark:bg-[#0B0D1A] dark:text-slate-300 dark:hover:border-violet-400"
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {isSubmitted ? (
              <div className="mt-4 rounded-2xl border border-emerald-500/30 bg-emerald-500/[0.06] p-4 sm:p-5 dark:border-emerald-400/30 dark:bg-emerald-500/[0.08]">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-300">
                    <CheckCircle2 size={18} />
                    <h3 className="text-sm font-bold sm:text-base">
                      {isEn
                        ? "Smart Brief Ready to Send"
                        : "Brief Inteligente Listo para Enviar"}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsSubmitted(false)}
                    className="cursor-pointer font-mono text-[11px] font-semibold text-stone-500 underline hover:text-stone-900 dark:text-slate-300 dark:hover:text-white"
                  >
                    {isEn ? "Edit" : "Editar"}
                  </button>
                </div>

                <p className="mt-1.5 text-xs text-stone-600 sm:text-sm dark:text-slate-300">
                  {isEn
                    ? "Choose your preferred channel below so your message never gets stuck:"
                    : "Elige tu canal favorito para enviarlo al instante sin depender de apps locales:"}
                </p>

                <div className="mt-3.5 grid gap-2.5 sm:grid-cols-3">
                  <a
                    href={gmailUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl bg-stone-900 px-3 py-2 text-xs font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-stone-800 dark:bg-violet-400 dark:text-[#0B0D1A] dark:hover:bg-violet-300"
                  >
                    <ExternalLink size={14} />
                    <span>{isEn ? "Open Gmail Web" : "Abrir Gmail Web"}</span>
                  </a>

                  <a
                    href={mailtoUrl}
                    className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-[#D6CFC3] bg-white px-3 py-2 text-xs font-semibold text-stone-800 transition-colors hover:border-amber-600 dark:border-violet-400/25 dark:bg-[#121528] dark:text-violet-100 dark:hover:border-violet-300"
                  >
                    <Mail size={14} />
                    <span>{isEn ? "Mail App (mailto)" : "App Correo"}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyBrief}
                    className="inline-flex min-h-[42px] cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[#D6CFC3] bg-white px-3 py-2 text-xs font-semibold text-stone-800 transition-colors hover:border-amber-600 dark:border-violet-400/25 dark:bg-[#121528] dark:text-violet-100 dark:hover:border-violet-300"
                  >
                    {copiedBrief ? (
                      <>
                        <Check size={14} className="text-emerald-500" />
                        <span>{isEn ? "Brief Copied!" : "¡Brief Copiado!"}</span>
                      </>
                    ) : (
                      <>
                        <Copy size={14} />
                        <span>{isEn ? "Copy Full Brief" : "Copiar Brief"}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-4 space-y-3">
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={isEn ? "Your Name" : "Tu nombre"}
                      className="min-h-[44px] w-full rounded-xl border border-[#E7E2D8] bg-[#FBF8F3] px-3.5 py-2 pr-9 text-base text-stone-900 outline-none transition-colors placeholder:text-stone-400 focus:border-amber-600 sm:text-sm dark:border-violet-400/20 dark:bg-[#0B0D1A] dark:text-violet-50 dark:placeholder:text-slate-500 dark:focus:border-violet-400"
                    />
                    {isNameValid ? (
                      <Check
                        size={15}
                        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-emerald-500"
                      />
                    ) : null}
                  </div>

                  <div className="relative">
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={isEn ? "Your Email" : "Tu correo"}
                      className="min-h-[44px] w-full rounded-xl border border-[#E7E2D8] bg-[#FBF8F3] px-3.5 py-2 pr-9 text-base text-stone-900 outline-none transition-colors placeholder:text-stone-400 focus:border-amber-600 sm:text-sm dark:border-violet-400/20 dark:bg-[#0B0D1A] dark:text-violet-50 dark:placeholder:text-slate-500 dark:focus:border-violet-400"
                    />
                    {isEmailValid ? (
                      <Check
                        size={15}
                        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-emerald-500"
                      />
                    ) : null}
                  </div>
                </div>

                {/* Plantillas 1-Clic ("Smart Starters") */}
                <div className="space-y-1.5">
                  <p className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-stone-400 dark:text-slate-400">
                    <Sparkles size={11} className="text-amber-600 dark:text-violet-400" />
                    <span>
                      {isEn ? "1-Click Smart Starters:" : "Plantillas 1-Clic:"}
                    </span>
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {smartStarters.map((starter) => (
                      <button
                        key={starter.id}
                        type="button"
                        onClick={() => handleApplyStarter(starter)}
                        className="cursor-pointer rounded-lg border border-[#E7E2D8] bg-white px-2.5 py-1 font-mono text-[11px] font-medium text-stone-700 transition-colors hover:border-amber-600 hover:text-amber-800 dark:border-violet-400/20 dark:bg-[#121528] dark:text-violet-200 dark:hover:border-violet-300"
                      >
                        + {starter.label}
                      </button>
                    ))}
                  </div>
                </div>

                <textarea
                  rows={3}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={
                    isEn
                      ? "Tell me about your team, role, or project scope..."
                      : "Cuéntame sobre tu equipo, vacante o alcance del proyecto..."
                  }
                  className="w-full resize-none rounded-xl border border-[#E7E2D8] bg-[#FBF8F3] px-3.5 py-2.5 text-base text-stone-900 outline-none transition-colors placeholder:text-stone-400 focus:border-amber-600 sm:text-sm dark:border-violet-400/20 dark:bg-[#0B0D1A] dark:text-violet-50 dark:placeholder:text-slate-500 dark:focus:border-violet-400"
                />

                <div className="flex flex-wrap items-center justify-between gap-3 pt-0.5">
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-stone-900 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-stone-800 active:scale-[0.98] sm:w-auto dark:bg-violet-400 dark:text-[#0B0D1A] dark:hover:bg-violet-300"
                  >
                    <Send size={15} />
                    <span>{isEn ? "Prepare Smart Brief" : "Preparar Envío"}</span>
                  </button>

                  <span className="font-mono text-[11px] text-stone-500 dark:text-slate-400">
                    {isEn ? "Brief progress:" : "Progreso:"} {completedFields}/3
                  </span>
                </div>
              </form>
            )}
          </SpotlightCard>

          {/* Canales Directos 1-Clic (5 cols) */}
          <SpotlightCard className="justify-between p-5 sm:p-6 lg:col-span-5">
            <div>
              <div className="relative mb-3.5 aspect-[16/9] w-full overflow-hidden rounded-xl border border-[#E7E2D8] bg-[#FBF8F3] dark:border-violet-400/20 dark:bg-[#0B0D1A]">
                <Image
                  src="/images/contact-lofi-day.jpg"
                  alt={isEn ? "Lo-Fi Contact Studio" : "Estudio Lo-Fi de Contacto"}
                  fill
                  sizes="(max-width: 1024px) 100vw, 420px"
                  className="object-cover"
                />
                <Image
                  src="/images/contact-lofi-night.jpg"
                  alt=""
                  aria-hidden="true"
                  fill
                  sizes="(max-width: 1024px) 100vw, 420px"
                  className={`object-cover transition-opacity duration-700 ${
                    isNight ? "opacity-100" : "opacity-0"
                  }`}
                />
              </div>

              <div className="flex items-center justify-between gap-2">
                <h2 className="text-base font-bold tracking-tight text-stone-900 sm:text-lg dark:text-violet-50">
                  {isEn ? "Direct Channels" : "Canales Directos"}
                </h2>
                <span className="font-mono text-[10px] text-stone-400 dark:text-slate-400">
                  Caracas · Remoto
                </span>
              </div>

              <div className="mt-3 space-y-2">
                <div className="flex items-center justify-between gap-2 rounded-xl border border-[#E7E2D8] bg-[#FBF8F3] px-3.5 py-2.5 dark:border-violet-400/20 dark:bg-[#0B0D1A]">
                  <a
                    href={`mailto:${PROFILE_DATA.email}`}
                    className="flex min-w-0 items-center gap-2.5 text-xs font-medium text-stone-800 hover:text-amber-700 dark:text-violet-100 dark:hover:text-violet-300"
                  >
                    <Mail
                      size={15}
                      className="shrink-0 text-amber-600 dark:text-violet-400"
                    />
                    <span className="truncate font-mono">{PROFILE_DATA.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-[32px] shrink-0 cursor-pointer items-center gap-1 rounded-lg border border-[#E7E2D8] bg-white px-2.5 py-1 font-mono text-[10px] font-semibold text-stone-700 transition-colors hover:border-amber-600 dark:border-violet-400/25 dark:bg-[#121528] dark:text-violet-200"
                  >
                    {copiedEmail ? (
                      <>
                        <Check size={11} className="text-emerald-500" />
                        <span>{isEn ? "Copied" : "Copiado"}</span>
                      </>
                    ) : (
                      <>
                        <Copy size={11} />
                        <span>{isEn ? "Copy" : "Copiar"}</span>
                      </>
                    )}
                  </button>
                </div>

                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[44px] items-center justify-between rounded-xl border border-[#E7E2D8] bg-[#FBF8F3] px-4 py-2.5 text-xs font-semibold text-stone-800 transition-colors hover:border-amber-600 dark:border-violet-400/20 dark:bg-[#0B0D1A] dark:text-violet-100 dark:hover:border-violet-400"
                >
                  <span>LinkedIn · Gabriel González</span>
                  <ExternalLink size={13} className="text-stone-400" />
                </a>

                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[44px] items-center justify-between rounded-xl border border-[#E7E2D8] bg-[#FBF8F3] px-4 py-2.5 text-xs font-semibold text-stone-800 transition-colors hover:border-amber-600 dark:border-violet-400/20 dark:bg-[#0B0D1A] dark:text-violet-100 dark:hover:border-violet-400"
                >
                  <span>GitHub · @GaboInsane6489</span>
                  <ExternalLink size={13} className="text-stone-400" />
                </a>

                <Link
                  href="/cv"
                  className="flex min-h-[44px] items-center justify-between rounded-xl border border-[#E7E2D8] bg-[#FBF8F3] px-4 py-2.5 text-xs font-semibold text-stone-800 transition-colors hover:border-amber-600 dark:border-violet-400/20 dark:bg-[#0B0D1A] dark:text-violet-100 dark:hover:border-violet-400"
                >
                  <span className="flex items-center gap-2">
                    <FileText
                      size={14}
                      className="text-amber-700 dark:text-violet-300"
                    />
                    <span>{isEn ? "Open Web / PDF Resume" : "Ver CV Web / PDF"}</span>
                  </span>
                  <ArrowUpRight size={13} className="text-stone-400" />
                </Link>
              </div>
            </div>

            <p className="mt-4 font-mono text-[11px] text-stone-400 dark:text-slate-500">
              {isEn
                ? "Open to remote Full Stack / Frontend roles & consulting."
                : "Abierto a roles remotos Full Stack / Frontend y consultoría."}
            </p>
          </SpotlightCard>
        </div>

        {/* BLOQUE 2 (ABAJO): Especialidades conectadas al formulario */}
        <div className="mt-10">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-amber-700 dark:text-violet-300">
                {copy.title}
              </p>
              <h2 className="text-lg font-bold tracking-tight text-stone-900 sm:text-xl dark:text-violet-50">
                {copy.subtitle}
              </h2>
            </div>
          </div>

          <StaggerGroup className="grid gap-5 md:grid-cols-3">
            {copy.items.map((service, index) => {
              const Icon = SERVICE_ICONS[service.iconName];
              return (
                <StaggerItem key={service.id} className="h-full">
                  <SpotlightCard className="flex h-full flex-col justify-between p-5 sm:p-6">
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E7E2D8] bg-[#FBF8F3] text-amber-700 dark:border-violet-400/25 dark:bg-[#0B0D1A] dark:text-violet-300">
                          <Icon size={20} strokeWidth={1.85} />
                        </div>
                        <span className="font-mono text-xs font-bold text-stone-300 dark:text-violet-400/40">
                          0{index + 1}
                        </span>
                      </div>

                      <h3 className="mt-3.5 text-base font-bold tracking-tight text-stone-900 sm:text-lg dark:text-violet-50">
                        {service.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-stone-600 sm:text-sm dark:text-slate-300">
                        {service.description}
                      </p>

                      <div className="mt-3.5 flex flex-wrap gap-1.5">
                        {service.highlights.map((item) => (
                          <span
                            key={item}
                            className="rounded-md bg-[#FBF8F3] px-2 py-0.5 font-mono text-[11px] font-medium text-stone-600 dark:bg-[#0B0D1A] dark:text-slate-300"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleSelectService(service.id)}
                      className="mt-4 inline-flex min-h-[40px] w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[#D6CFC3] bg-[#FBF8F3] px-3.5 py-2 text-xs font-semibold text-stone-900 transition-colors hover:border-stone-900 hover:bg-stone-900 hover:text-white dark:border-violet-400/25 dark:bg-[#0B0D1A] dark:text-violet-100 dark:hover:border-violet-300 dark:hover:bg-violet-300 dark:hover:text-[#0B0D1A]"
                    >
                      <span>
                        {isEn ? "Inquire about this" : "Consultar por esto"}
                      </span>
                      <ArrowUpRight size={13} />
                    </button>
                  </SpotlightCard>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}
