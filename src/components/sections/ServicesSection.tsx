"use client";

import { useState, type FormEvent } from "react";
import { ExternalLink, Mail, Send } from "lucide-react";
import { useLocale } from "@/contexts/LocaleContext";
import { PROFILE_DATA } from "@/data/profile";
import { TRANSLATIONS } from "@/data/translations";
import {
  SpotlightCard,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ServiceCard } from "@/components/ui/ServiceCard";

export function ServicesSection() {
  const { locale } = useLocale();
  const copy = TRANSLATIONS[locale].services;
  const isEn = locale === "en";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = encodeURIComponent(
      `${isEn ? "Portfolio Inquiry from" : "Contacto desde Portafolio de"} ${name || "Cliente"}`
    );
    const body = encodeURIComponent(
      `${isEn ? "Name" : "Nombre"}: ${name}\nEmail: ${email}\n\n${message}`
    );
    window.location.href = `mailto:${PROFILE_DATA.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section className="py-28 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader title={copy.title} subtitle={copy.subtitle} />

        <StaggerGroup className="mt-12 grid gap-7 md:grid-cols-3">
          {copy.items.map((service) => (
            <StaggerItem key={service.id} className="h-full">
              <ServiceCard service={service} />
            </StaggerItem>
          ))}
        </StaggerGroup>

        {/* Contacto Directo (Formulario + Tarjetas sociales) */}
        <div className="mt-16 grid gap-6 lg:grid-cols-12">
          <SpotlightCard className="p-7 lg:col-span-7">
            <h2 className="text-xl font-bold tracking-tight text-stone-900 dark:text-violet-50">
              {isEn ? "Send a Direct Message" : "Envíame un mensaje directo"}
            </h2>
            <p className="mt-1.5 text-sm text-stone-600 dark:text-slate-300">
              {isEn
                ? "Tell me about your project, team, or role and let's connect."
                : "Cuéntame sobre tu proyecto, equipo o vacante y coordinamos."}
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={isEn ? "Your Name" : "Tu nombre"}
                  className="w-full rounded-xl border border-[#E7E2D8] bg-[#FBF8F3] px-4 py-2.5 text-sm text-stone-900 outline-none transition-colors placeholder:text-stone-400 focus:border-amber-600 dark:border-violet-400/20 dark:bg-[#0B0D1A] dark:text-violet-50 dark:placeholder:text-slate-500 dark:focus:border-violet-400"
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={isEn ? "Your Email" : "Tu correo"}
                  className="w-full rounded-xl border border-[#E7E2D8] bg-[#FBF8F3] px-4 py-2.5 text-sm text-stone-900 outline-none transition-colors placeholder:text-stone-400 focus:border-amber-600 dark:border-violet-400/20 dark:bg-[#0B0D1A] dark:text-violet-50 dark:placeholder:text-slate-500 dark:focus:border-violet-400"
                />
              </div>

              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={
                  isEn
                    ? "How can I help your team?"
                    : "¿En qué puedo ayudar a tu equipo?"
                }
                className="w-full resize-none rounded-xl border border-[#E7E2D8] bg-[#FBF8F3] px-4 py-3 text-sm text-stone-900 outline-none transition-colors placeholder:text-stone-400 focus:border-amber-600 dark:border-violet-400/20 dark:bg-[#0B0D1A] dark:text-violet-50 dark:placeholder:text-slate-500 dark:focus:border-violet-400"
              />

              <button
                type="submit"
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-stone-900 px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-stone-800 active:scale-[0.98] dark:bg-violet-400 dark:text-[#0B0D1A] dark:hover:bg-violet-300"
              >
                <Send size={15} />
                <span>{isEn ? "Send Message" : "Enviar Mensaje"}</span>
              </button>
            </form>
          </SpotlightCard>

          <SpotlightCard className="justify-between p-7 lg:col-span-5">
            <div>
              <h2 className="text-xl font-bold tracking-tight text-stone-900 dark:text-violet-50">
                {isEn ? "Connect With Me" : "Conecta Conmigo"}
              </h2>
              <p className="mt-1.5 text-sm text-stone-600 dark:text-slate-300">
                {TRANSLATIONS[locale].hero.location}
              </p>

              <div className="mt-6 space-y-3">
                <a
                  href={`mailto:${PROFILE_DATA.email}`}
                  className="flex items-center justify-between rounded-xl border border-[#E7E2D8] bg-[#FBF8F3] px-4 py-3 text-xs font-medium text-stone-800 transition-colors hover:border-amber-600 dark:border-violet-400/20 dark:bg-[#0B0D1A] dark:text-violet-100 dark:hover:border-violet-400"
                >
                  <span className="flex items-center gap-2.5">
                    <Mail size={15} className="text-amber-600 dark:text-violet-400" />
                    <span className="font-mono">{PROFILE_DATA.email}</span>
                  </span>
                  <ExternalLink size={13} className="text-stone-400" />
                </a>

                <a
                  href="https://www.linkedin.com/in/gabriel-gonzalez-fullstack/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-[#E7E2D8] bg-[#FBF8F3] px-4 py-3 text-xs font-semibold text-stone-800 transition-colors hover:border-amber-600 dark:border-violet-400/20 dark:bg-[#0B0D1A] dark:text-violet-100 dark:hover:border-violet-400"
                >
                  <span>LinkedIn · /in/gabriel-gonzalez-fullstack</span>
                  <ExternalLink size={13} className="text-stone-400" />
                </a>

                <a
                  href="https://github.com/GaboInsane6489"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-[#E7E2D8] bg-[#FBF8F3] px-4 py-3 text-xs font-semibold text-stone-800 transition-colors hover:border-amber-600 dark:border-violet-400/20 dark:bg-[#0B0D1A] dark:text-violet-100 dark:hover:border-violet-400"
                >
                  <span>GitHub · @GaboInsane6489</span>
                  <ExternalLink size={13} className="text-stone-400" />
                </a>
              </div>
            </div>

            <p className="mt-6 font-mono text-[11px] text-stone-400 dark:text-slate-500">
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
