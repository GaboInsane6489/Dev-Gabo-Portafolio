"use client";

import { useState, type FormEvent } from "react";
import { ExternalLink, Mail, Send } from "lucide-react";
import { useLocale } from "@/shared/contexts/LocaleContext";
import { PROFILE_DATA } from "@/shared/data/profile";
import { TRANSLATIONS } from "@/data/translations";
import {
  SpotlightCard,
  StaggerGroup,
  StaggerItem,
} from "@/shared/motion/MotionPrimitives";
import { SectionHeader } from "@/shared/ui/SectionHeader";
import { ServiceCard } from "@/shared/ui/ServiceCard";

type InquiryTopic = "role" | "freelance" | "ai";

export function ServicesSection() {
  const { locale } = useLocale();
  const copy = TRANSLATIONS[locale].services;
  const isEn = locale === "en";

  const [topic, setTopic] = useState<InquiryTopic>("role");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const topics: { id: InquiryTopic; label: string; subjectPrefix: string }[] = [
    {
      id: "role",
      label: isEn ? "Full-Time / Remote Role" : "Contratación / Rol Remoto",
      subjectPrefix: isEn ? "Role Opportunity" : "Oportunidad Laboral",
    },
    {
      id: "freelance",
      label: isEn ? "Freelance Project" : "Proyecto Freelance",
      subjectPrefix: isEn ? "Freelance Project" : "Proyecto Freelance",
    },
    {
      id: "ai",
      label: isEn ? "AI & n8n Automation" : "Automatización IA & n8n",
      subjectPrefix: isEn ? "AI / n8n Inquiry" : "Consulta IA & n8n",
    },
  ];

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
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader title={copy.title} subtitle={copy.subtitle} />

        <StaggerGroup className="mt-6 grid gap-5 md:grid-cols-3">
          {copy.items.map((service) => (
            <StaggerItem key={service.id} className="h-full">
              <ServiceCard service={service} />
            </StaggerItem>
          ))}
        </StaggerGroup>

        {/* Contacto Directo */}
        <div className="mt-8 grid gap-5 sm:mt-10 lg:grid-cols-12">
          <SpotlightCard className="p-5 sm:p-6 lg:col-span-7">
            <h2 className="text-lg font-bold tracking-tight text-stone-900 sm:text-xl dark:text-violet-50">
              {isEn ? "Send a Direct Message" : "Envíame un mensaje directo"}
            </h2>
            <p className="mt-1 text-xs text-stone-600 sm:text-sm dark:text-slate-300">
              {isEn
                ? "Select a topic and tell me about your team or project."
                : "Selecciona el motivo y cuéntame sobre tu equipo o proyecto."}
            </p>

            {/* Selector rápido de motivo */}
            <div className="mt-3.5 flex flex-wrap gap-1.5">
              {topics.map((item) => {
                const active = topic === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTopic(item.id)}
                    className={`cursor-pointer rounded-full px-3 py-1 font-mono text-[11px] font-medium transition-colors ${
                      active
                        ? "bg-amber-700 text-white dark:bg-violet-300 dark:text-[#0B0D1A]"
                        : "border border-[#E7E2D8] bg-[#FBF8F3] text-stone-600 hover:border-amber-600 dark:border-violet-400/20 dark:bg-[#0B0D1A] dark:text-slate-300"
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
                  className="w-full rounded-xl border border-[#E7E2D8] bg-[#FBF8F3] px-3.5 py-2 text-xs text-stone-900 outline-none transition-colors placeholder:text-stone-400 focus:border-amber-600 sm:text-sm dark:border-violet-400/20 dark:bg-[#0B0D1A] dark:text-violet-50 dark:placeholder:text-slate-500 dark:focus:border-violet-400"
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={isEn ? "Your Email" : "Tu correo"}
                  className="w-full rounded-xl border border-[#E7E2D8] bg-[#FBF8F3] px-3.5 py-2 text-xs text-stone-900 outline-none transition-colors placeholder:text-stone-400 focus:border-amber-600 sm:text-sm dark:border-violet-400/20 dark:bg-[#0B0D1A] dark:text-violet-50 dark:placeholder:text-slate-500 dark:focus:border-violet-400"
                />
              </div>

              <textarea
                rows={3}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={
                  isEn
                    ? "How can I help your team?"
                    : "¿En qué puedo ayudar a tu equipo?"
                }
                className="w-full resize-none rounded-xl border border-[#E7E2D8] bg-[#FBF8F3] px-3.5 py-2.5 text-xs text-stone-900 outline-none transition-colors placeholder:text-stone-400 focus:border-amber-600 sm:text-sm dark:border-violet-400/20 dark:bg-[#0B0D1A] dark:text-violet-50 dark:placeholder:text-slate-500 dark:focus:border-violet-400"
              />

              <button
                type="submit"
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-stone-900 px-5 py-2.5 text-xs font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-stone-800 active:scale-[0.98] sm:text-sm dark:bg-violet-400 dark:text-[#0B0D1A] dark:hover:bg-violet-300"
              >
                <Send size={15} />
                <span>{isEn ? "Send Message" : "Enviar Mensaje"}</span>
              </button>
            </form>
          </SpotlightCard>

          <SpotlightCard className="justify-between p-5 sm:p-6 lg:col-span-5">
            <div>
              <h2 className="text-lg font-bold tracking-tight text-stone-900 sm:text-xl dark:text-violet-50">
                {isEn ? "Connect With Me" : "Conecta Conmigo"}
              </h2>
              <p className="mt-1 text-xs text-stone-600 sm:text-sm dark:text-slate-300">
                {TRANSLATIONS[locale].hero.location}
              </p>

              <div className="mt-4 space-y-2.5">
                <a
                  href={`mailto:${PROFILE_DATA.email}`}
                  className="flex items-center justify-between rounded-xl border border-[#E7E2D8] bg-[#FBF8F3] px-4 py-2.5 text-xs font-medium text-stone-800 transition-colors hover:border-amber-600 dark:border-violet-400/20 dark:bg-[#0B0D1A] dark:text-violet-100 dark:hover:border-violet-400"
                >
                  <span className="flex items-center gap-2.5">
                    <Mail size={15} className="text-amber-600 dark:text-violet-400" />
                    <span className="font-mono">{PROFILE_DATA.email}</span>
                  </span>
                  <ExternalLink size={13} className="text-stone-400" />
                </a>

                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-[#E7E2D8] bg-[#FBF8F3] px-4 py-2.5 text-xs font-semibold text-stone-800 transition-colors hover:border-amber-600 dark:border-violet-400/20 dark:bg-[#0B0D1A] dark:text-violet-100 dark:hover:border-violet-400"
                >
                  <span>LinkedIn · Gabriel González</span>
                  <ExternalLink size={13} className="text-stone-400" />
                </a>

                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-[#E7E2D8] bg-[#FBF8F3] px-4 py-2.5 text-xs font-semibold text-stone-800 transition-colors hover:border-amber-600 dark:border-violet-400/20 dark:bg-[#0B0D1A] dark:text-violet-100 dark:hover:border-violet-400"
                >
                  <span>GitHub · @GaboInsane6489</span>
                  <ExternalLink size={13} className="text-stone-400" />
                </a>
              </div>
            </div>

            <p className="mt-5 font-mono text-[11px] text-stone-400 dark:text-slate-500">
              {isEn
                ? "Response time: usually within 24 hours."
                : "Tiempo de respuesta habitual: menos de 24 horas."}
            </p>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
