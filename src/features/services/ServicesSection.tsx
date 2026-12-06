"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  Cpu,
  ExternalLink,
  FileText,
  Layers,
  Mail,
  Send,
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
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);

  const topics: { id: InquiryTopic; label: string; subjectPrefix: string }[] = [
    {
      id: "web-bff",
      label: isEn ? "Web & BFF / Full-Time" : "Web & BFF / Rol Full-Time",
      subjectPrefix: isEn ? "Web / BFF / Role" : "Arquitectura Web / BFF / Rol",
    },
    {
      id: "ai-n8n",
      label: isEn ? "AI Agents & n8n" : "Agentes IA & n8n",
      subjectPrefix: isEn ? "AI & n8n Automation" : "Automatización IA & n8n",
    },
    {
      id: "fullstack-systems",
      label: isEn ? "Full Stack Project" : "Proyecto Full Stack",
      subjectPrefix: isEn ? "Full Stack Project" : "Proyecto Full Stack",
    },
  ];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_DATA.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Ignore clipboard restriction
    }
  };

  const handleSelectService = (serviceId: string) => {
    if (
      serviceId === "web-bff" ||
      serviceId === "ai-n8n" ||
      serviceId === "fullstack-systems"
    ) {
      setTopic(serviceId);
    }
    const target = document.getElementById("contacto-concierge");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const selected = topics.find((t) => t.id === topic) ?? topics[0]!;
    const subject = encodeURIComponent(
      `[${selected.subjectPrefix}] ${name || (isEn ? "Portfolio Inquiry" : "Contacto Portafolio")}`
    );
    const body = encodeURIComponent(
      `${isEn ? "Name" : "Nombre"}: ${name}\nEmail: ${email}\n\n${message}`
    );
    window.location.href = `mailto:${PROFILE_DATA.email}?subject=${subject}&body=${body}`;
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

            {/* Selector rápido táctil */}
            <div className="mt-3.5 flex flex-wrap gap-1.5">
              {topics.map((item) => {
                const active = topic === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTopic(item.id)}
                    className={`min-h-[36px] cursor-pointer rounded-full px-3.5 py-1 font-mono text-[11px] font-semibold transition-colors ${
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

            <form onSubmit={handleSubmit} className="mt-4 space-y-3">
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={isEn ? "Your Name" : "Tu nombre"}
                  className="min-h-[44px] w-full rounded-xl border border-[#E7E2D8] bg-[#FBF8F3] px-3.5 py-2 text-base text-stone-900 outline-none transition-colors placeholder:text-stone-400 focus:border-amber-600 sm:text-sm dark:border-violet-400/20 dark:bg-[#0B0D1A] dark:text-violet-50 dark:placeholder:text-slate-500 dark:focus:border-violet-400"
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={isEn ? "Your Email" : "Tu correo"}
                  className="min-h-[44px] w-full rounded-xl border border-[#E7E2D8] bg-[#FBF8F3] px-3.5 py-2 text-base text-stone-900 outline-none transition-colors placeholder:text-stone-400 focus:border-amber-600 sm:text-sm dark:border-violet-400/20 dark:bg-[#0B0D1A] dark:text-violet-50 dark:placeholder:text-slate-500 dark:focus:border-violet-400"
                />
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

              <button
                type="submit"
                className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-stone-900 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-stone-800 active:scale-[0.98] sm:w-auto dark:bg-violet-400 dark:text-[#0B0D1A] dark:hover:bg-violet-300"
              >
                <Send size={15} />
                <span>{isEn ? "Send Message" : "Enviar Mensaje"}</span>
              </button>
            </form>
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
