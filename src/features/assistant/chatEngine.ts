import type { Locale } from "@/shared/types/portfolio";

export interface ChatActionLink {
  label: string;
  href: string;
}

export interface ChatMessage {
  id: string;
  sender: "bot" | "user";
  text: string;
  links?: ChatActionLink[];
  suggestions?: string[];
}

export interface QuickPrompt {
  id: string;
  audience: "company" | "client" | "general";
  label: string;
  query: string;
}

export const QUICK_PROMPTS: Record<Locale, QuickPrompt[]> = {
  es: [
    {
      id: "exp",
      audience: "company",
      label: "Experiencia en producción",
      query: "¿Qué experiencia tienes en producción?",
    },
    {
      id: "stack",
      audience: "company",
      label: "Stack: Next.js, Hasura & IA",
      query: "¿Cómo trabajas con Next.js, Hasura e IA?",
    },
    {
      id: "hire",
      audience: "company",
      label: "Disponibilidad para contratar",
      query: "¿Estás disponible para roles remotos o proyectos?",
    },
    {
      id: "cv",
      audience: "general",
      label: "Ver CV y contacto directo",
      query: "¿Cómo puedo ver tu CV o contactarte?",
    },
  ],
  en: [
    {
      id: "exp",
      audience: "company",
      label: "Production experience",
      query: "What production experience do you have?",
    },
    {
      id: "stack",
      audience: "company",
      label: "Stack: Next.js, Hasura & AI",
      query: "How do you work with Next.js, Hasura, and AI?",
    },
    {
      id: "hire",
      audience: "company",
      label: "Availability to hire",
      query: "Are you available for remote roles or projects?",
    },
    {
      id: "cv",
      audience: "general",
      label: "View CV & direct contact",
      query: "How can I view your CV or contact you?",
    },
  ],
};

function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export function generateAssistantReply(
  rawQuery: string,
  locale: Locale,
  lastTopic: string | null
): {
  text: string;
  topic: string;
  links?: ChatActionLink[];
  suggestions: string[];
} {
  const q = normalize(rawQuery);
  const isEn = locale === "en";

  if (
    q.includes("obeltech") ||
    q.includes("pinax") ||
    q.includes("actual") ||
    q.includes("current") ||
    q.includes("42") ||
    q.includes("45") ||
    q.includes("issue") ||
    q.includes("equipo") ||
    q.includes("team") ||
    (lastTopic === "experience" && (q.includes("mas") || q.includes("more") || q.includes("detalle")))
  ) {
    return {
      topic: "obeltech",
      text: isEn
        ? "At Obeltech C.A. (current role), I own the Next.js Frontend/BFF layer inside a 4-tier engineering team, resolving 42+ production issues: Zero-Trust HttpOnly/HMAC/RBAC hardening, 15/15 Hasura Stored Procedures migration, HTTP/3-resilient dual SSE streaming (0 F5), deterministic FNV-1a/O(N²)→Map isolation, 1,784→692L refactoring, and Nginx Gateway deployment."
        : "En Obeltech C.A. (empleo actual) lidero la capa Frontend/BFF en Next.js dentro de un equipo de 4 capas (Backend, BD, IA/n8n y UI), resolviendo 42+ incidencias en producción: seguridad Zero-Trust (HttpOnly/HMAC/RBAC), migración de 15/15 Stored Procedures en Hasura, streaming SSE resiliente a HTTP/3 (0 F5), caché FNV-1a / O(N²)→Map, refactor de 1,784→692L y montaje de Nginx Gateway.",
      links: [
        {
          label: isEn ? "Explore Obeltech Case & Issues" : "Ver Logros & Issues (Obeltech)",
          href: "/experiencia/pinax-platform",
        },
        {
          label: isEn ? "Experience" : "Experiencia",
          href: "/experiencia",
        },
      ],
      suggestions: isEn
        ? ["Tell me about HarryPotterHead", "What about security & RBAC?", "View CV"]
        : ["Cuéntame de HarryPotterHead", "¿Cómo manejas seguridad BFF?", "Ver CV"],
    };
  }

  if (
    q.includes("harry") ||
    q.includes("hph") ||
    q.includes("20k") ||
    q.includes("suiza") ||
    q.includes("switzerland") ||
    q.includes("sql")
  ) {
    return {
      topic: "hph",
      text: isEn
        ? "At HarryPotterHead (20,000+ daily active users), I worked remotely on their virtual economy: eliminated race conditions in Smart Reroll with atomic SQL transactions, optimized O(n) queries to O(1) Bulk Inserts, and built async AJAX UX + event-driven achievements."
        : "En HarryPotterHead (+20,000 usuarios diarios) trabajé en remoto en su economía virtual: eliminé race conditions en Smart Reroll con SQL atómico, optimicé queries de O(n) a O(1) con Bulk Inserts y construí UX asíncrona con AJAX y logros por eventos.",
      links: [
        {
          label: isEn ? "Explore HPH Issues Solved" : "Ver Issues Resueltas en HPH",
          href: "/experiencia/harrypotterhead-core",
        },
      ],
      suggestions: isEn
        ? ["What do you do at Obeltech?", "Are you available?", "View Tech Stack"]
        : ["¿Qué haces en Obeltech?", "¿Estás disponible?", "Ver Tech Stack"],
    };
  }

  if (
    q.includes("produccion") ||
    q.includes("production") ||
    q.includes("experiencia") ||
    q.includes("experience") ||
    q.includes("trabajo") ||
    q.includes("work")
  ) {
    return {
      topic: "experience",
      text: isEn
        ? "I have production engineering experience across two main teams: currently at Obeltech C.A. (enterprise Next.js BFF, Hasura, SSE & n8n AI) and previously at HarryPotterHead (20k+ DAU virtual economy with atomic SQL), plus client web projects."
        : "Tengo experiencia en producción en dos equipos principales: actualmente en Obeltech C.A. (Next.js BFF, Hasura, SSE y agentes IA en n8n) y anteriormente en HarryPotterHead (+20k usuarios diarios con SQL atómico), además de proyectos web para clientes.",
      links: [
        {
          label: isEn ? "Go to Experience" : "Ir a Experiencia",
          href: "/experiencia",
        },
      ],
      suggestions: isEn
        ? ["Tell me more about Obeltech", "Tell me about HarryPotterHead", "View CV"]
        : ["Cuéntame más de Obeltech", "Cuéntame de HarryPotterHead", "Ver CV"],
    };
  }

  if (
    q.includes("stack") ||
    q.includes("hasura") ||
    q.includes("next") ||
    q.includes("n8n") ||
    q.includes("ia") ||
    q.includes("ai") ||
    q.includes("docker") ||
    q.includes("python") ||
    q.includes("seguridad") ||
    q.includes("security") ||
    q.includes("rbac")
  ) {
    return {
      topic: "stack",
      text: isEn
        ? "My core stack is Next.js 16 (App Router + BFF), React 19, TypeScript, Tailwind CSS, Hasura GraphQL, PostgreSQL, Python/FastAPI, n8n AI workflows, and Docker/Nginx. I prioritize Zero-Trust HttpOnly sessions, strict typing, and 60fps UI."
        : "Mi stack principal es Next.js 16 (App Router + BFF), React 19, TypeScript, Tailwind CSS, Hasura GraphQL, PostgreSQL, Python/FastAPI, workflows IA con n8n y Docker/Nginx. Priorizo sesiones HttpOnly Zero-Trust, tipado estricto y UI a 60fps.",
      links: [
        {
          label: isEn ? "PINAX Case Study" : "Caso PINAX",
          href: "/experiencia/pinax-platform",
        },
        {
          label: "Tech Stack",
          href: "/experiencia",
        },
      ],
      suggestions: isEn
        ? ["What did you build at Obeltech?", "Are you available to hire?"]
        : ["¿Qué construiste en Obeltech?", "¿Estás disponible para contratar?"],
    };
  }

  if (
    q.includes("certificad") ||
    q.includes("diploma") ||
    q.includes("educacion") ||
    q.includes("universidad") ||
    q.includes("iujo") ||
    q.includes("edtecnica") ||
    q.includes("study") ||
    q.includes("education")
  ) {
    return {
      topic: "education",
      text: isEn
        ? "I'm studying Computer Engineering at IUJO (2026–2028) and hold both the Full Stack Programming Certificate (Dec 2025) and Official Diploma (Mar 2026, 240h, final grade 19/20) from EDTecnica. You can inspect both documents in the Certifications tab."
        : "Estudio Ingeniería en Informática en el IUJO (2026–2028) y cuento con el Certificado (Dic 2025) y Diploma Oficial (Mar 2026, 240h, nota 19/20) de Programador Full Stack en EDTecnica. Puedes ver ambos documentos en la pestaña Certificaciones.",
      links: [
        {
          label: isEn ? "View Certifications" : "Ver Certificaciones",
          href: "/experiencia",
        },
      ],
      suggestions: isEn
        ? ["View CV", "Production experience"]
        : ["Ver CV", "Experiencia en producción"],
    };
  }

  if (
    q.includes("disponible") ||
    q.includes("contratar") ||
    q.includes("available") ||
    q.includes("hire") ||
    q.includes("remoto") ||
    q.includes("remote") ||
    q.includes("servicio") ||
    q.includes("service") ||
    q.includes("freelance") ||
    q.includes("precio")
  ) {
    return {
      topic: "hiring",
      text: isEn
        ? "Yes! I'm based in Caracas and open to remote Full Stack / Frontend roles as well as strategic freelance projects (Next.js BFF, AI/n8n workflows, or full-stack web apps)."
        : "¡Sí! Estoy en Caracas y abierto a oportunidades remotas Full Stack / Frontend, así como a proyectos estratégicos freelance (arquitectura Next.js/BFF, automatización IA con n8n o sistemas Full Stack).",
      links: [
        {
          label: isEn ? "Services & Direct Contact" : "Servicios y Contacto Directo",
          href: "/servicios",
        },
        {
          label: isEn ? "View Web / PDF CV" : "Ver CV Web / PDF",
          href: "/cv",
        },
      ],
      suggestions: isEn
        ? ["View CV", "Production experience"]
        : ["Ver CV", "Experiencia en producción"],
    };
  }

  if (
    q.includes("cv") ||
    q.includes("resume") ||
    q.includes("pdf") ||
    q.includes("contact") ||
    q.includes("correo") ||
    q.includes("email") ||
    q.includes("linkedin") ||
    q.includes("github")
  ) {
    return {
      topic: "contact",
      text: isEn
        ? "You can view or export my 1-page PDF resume directly at /cv, or message me via gabrielgg2005ve@gmail.com, LinkedIn, or the contact form in Services."
        : "Puedes ver o exportar mi CV en PDF de 1 página directamente en /cv, o escribirme a gabrielgg2005ve@gmail.com, LinkedIn o desde el formulario en Servicios.",
      links: [
        { label: isEn ? "Open CV (Web / PDF)" : "Abrir CV (Web / PDF)", href: "/cv" },
        { label: isEn ? "Contact Form" : "Formulario de Contacto", href: "/servicios" },
      ],
      suggestions: isEn
        ? ["Production experience", "Stack: Next.js, Hasura & AI"]
        : ["Experiencia en producción", "Stack: Next.js, Hasura & IA"],
    };
  }

  return {
    topic: "fallback",
    text: isEn
      ? "I can help you explore Gabriel's production experience (Obeltech PINAX & HarryPotterHead), technical standards (BFF, Hasura, n8n/SSE), verified diplomas, or CV/contact details. What would you like to know?"
      : "Puedo contarte sobre la experiencia de Gabriel en producción (Obeltech PINAX y HarryPotterHead), sus estándares técnicos (BFF, Hasura, n8n/SSE), certificados o cómo contactarlo. ¿Qué te gustaría revisar?",
    links: [
      { label: isEn ? "Experience" : "Experiencia", href: "/experiencia" },
      { label: isEn ? "PINAX Case Study" : "Caso PINAX", href: "/experiencia/pinax-platform" },
      { label: "CV", href: "/cv" },
    ],
    suggestions: isEn
      ? ["Production experience", "Stack: Next.js, Hasura & AI", "Availability to hire"]
      : ["Experiencia en producción", "Stack: Next.js, Hasura & IA", "Disponibilidad para contratar"],
  };
}
