import type {
  Locale,
  NavItem,
  ServiceItem,
  TimelineEntry,
} from "@/shared/types/portfolio";

interface LocalizedContent {
  nav: NavItem[];
  hero: {
    greeting: string;
    location: string;
    statusBadge: string;
    roles: string[];
    bio: string;
    hireCta: string;
    cvCta: string;
    cvPreviewCta: string;
    followLabel: string;
    avatarAlt: string;
  };
  about: {
    title: string;
    bio: string;
    experienceHeading: string;
    educationHeading: string;
    skillsHeading: string;
    experience: TimelineEntry[];
    education: TimelineEntry[];
  };
  services: {
    title: string;
    subtitle: string;
    cta: string;
    items: ServiceItem[];
  };
  contactModal: {
    availability: string;
    title: string;
    copy: string;
    copied: string;
    sendEmail: string;
    call: string;
    close: string;
  };
  footer: {
    summary: string;
    quickLinks: string;
    cvLink: string;
    follow: string;
    rights: string;
  };
}

export const TRANSLATIONS: Record<Locale, LocalizedContent> = {
  es: {
    nav: [
      { id: "inicio", label: "Inicio", href: "/" },
      { id: "acerca", label: "Acerca", href: "/acerca" },
      { id: "experiencia", label: "Experiencia", href: "/experiencia" },
      { id: "servicios", label: "Servicios", href: "/servicios" },
    ],
    hero: {
      greeting: "Hola, soy",
      location: "Caracas, Venezuela · Remoto / Híbrido",
      statusBadge: "En línea · Caracas",
      roles: [
        "Frontend & BFF Systems Engineer",
        "Next.js & TypeScript Specialist",
        "Real-Time & Zero-Trust UI",
        "AI & n8n Workflows",
      ],
      bio: "Transformo flujos complejos y sistemas críticos (IA, finanzas, alto tráfico) en aplicaciones Next.js rápidas, seguras y en tiempo real — sin recargas ni fugas de estado. Hoy lidero la capa Frontend/BFF en Obeltech.",
      hireCta: "Contratar",
      cvCta: "Descargar CV",
      cvPreviewCta: "Ver CV",
      followLabel: "Sígueme",
      avatarAlt: "Ilustración Lo-Fi de Gabriel González, Software Engineer",
    },
    about: {
      title: "Acerca de Mí",
      bio: "Ingeniero de Software y estudiante de Ingeniería en Informática en el IUJO (Caracas). En Obeltech C.A. lidero la capa Frontend/BFF en Next.js sobre una arquitectura de 4 capas (n8n/IA, Hasura, PostgreSQL y UI), habiendo resuelto 42+ incidencias críticas en producción: seguridad Zero-Trust, migración a 15/15 Stored Procedures, streaming SSE resiliente a HTTP/3 y optimización algorítmica de datos. Previamente desarrollé sistemas de economía en tiempo real para +20k usuarios diarios.",
      experienceHeading: "Experiencia",
      educationHeading: "Educación",
      skillsHeading: "Habilidades Técnicas",
      experience: [
        {
          id: "obeltech",
          title: "Software Engineer · Frontend & BFF",
          organization: "Obeltech C.A.",
          period: "Ago. 2026 – Actualidad",
          location: "Caracas · Híbrido",
          description:
            "Responsable de la capa Frontend/BFF (Next.js, TypeScript, Tailwind) en coordinación directa con Backend, BD e IA/n8n, resolviendo 42+ incidencias críticas en producción.",
          highlights: [
            "Seguridad Zero-Trust BFF (cookies HttpOnly, HMAC timingSafeEqual, RBAC) y migración Hasura-First de 15/15 Stored Procedures.",
            "Streaming SSE dual resiliente a Cloudflare HTTP/3 (Keep-Alive 15s, cola serializada) eliminando race conditions y recargas (0 F5).",
            "Aislamiento determinista (FNV-1a, O(N²) → Map), descomposición de monolito (1,784 → 692L), Nginx Gateway y build estricto 58/58.",
          ],
        },
        {
          id: "harrypotterhead",
          title: "Desarrollador Full Stack",
          organization: "HarryPotterHead",
          period: "Nov. 2025 – Mar. 2026",
          location: "Suiza · Remoto",
          description:
            "Desarrollo y optimización de sistemas críticos en producción para una comunidad internacional de más de 20,000 usuarios activos diarios.",
          highlights: [
            "Blindaje de economía virtual con SQL atómico anti race-conditions y optimización O(n) → O(1) con Bulk Inserts.",
            "Motor de gamificación por eventos y carga asíncrona con AJAX bajo flujo estricto de Code Reviews.",
          ],
        },
      ],
      education: [
        {
          id: "iujo",
          title: "Ingeniería en Informática",
          organization: "Instituto Universitario Jesús Obrero (IUJO)",
          period: "2026 – 2028 (En curso)",
          location: "Caracas, Venezuela",
          description:
            "Formación en arquitectura de software, estructuras de datos, algoritmos y sistemas de bases de datos relacionales.",
        },
        {
          id: "edtecnica",
          title: "Certificación Programador Full Stack (240h)",
          organization: "EDTecnica — Escuela de Tecnología",
          period: "Dic. 2025 · Calificación final 19/20",
          location: "Caracas, Venezuela",
          description:
            "Programa intensivo de 8 meses en desarrollo Frontend, Backend con Node.js, bases de datos y arquitectura web moderna.",
        },
      ],
    },
    services: {
      title: "Mis Servicios",
      subtitle: "Lo que puedo construir para tu equipo o producto",
      cta: "Contrátame",
      items: [
        {
          id: "web-bff",
          title: "Arquitectura Web & BFF",
          description:
            "Aplicaciones Next.js y TypeScript rápidas, seguras y mantenibles, con capa BFF, RBAC y código limpio sin deuda técnica.",
          iconName: "layers",
          highlights: ["Next.js App Router", "Zero-Trust BFF", "Performance & SEO"],
        },
        {
          id: "ai-n8n",
          title: "Integración IA & n8n",
          description:
            "Automatización de flujos empresariales con n8n, Gemini API, extracción documental y pipelines en tiempo real con SSE.",
          iconName: "cpu",
          highlights: ["Agentes IA", "Workflows n8n", "Streaming SSE"],
        },
        {
          id: "fullstack-systems",
          title: "Desarrollo Full Stack",
          description:
            "Soluciones completas desde PostgreSQL, Hasura y FastAPI hasta interfaces reactivas con foco en estabilidad en producción.",
          iconName: "code",
          highlights: ["PostgreSQL & Hasura", "FastAPI / Node.js", "Docker Deploy"],
        },
      ],
    },
    contactModal: {
      availability: "Disponible para proyectos y roles Full Stack / Frontend",
      title: "Hablemos de tu proyecto",
      copy: "Copiar",
      copied: "Copiado",
      sendEmail: "Enviar correo directo",
      call: "Llamar",
      close: "Cerrar contacto",
    },
    footer: {
      summary:
        "Junior Software Engineer · Next.js, TypeScript, BFF & AI Systems. Construyendo sistemas web modulares, seguros y de alto rendimiento.",
      quickLinks: "Enlaces Rápidos",
      cvLink: "Currículum (Web / PDF)",
      follow: "Sígueme",
      rights: "Todos los derechos reservados.",
    },
  },
  en: {
    nav: [
      { id: "inicio", label: "Home", href: "/" },
      { id: "acerca", label: "About", href: "/acerca" },
      { id: "experiencia", label: "Experience", href: "/experiencia" },
      { id: "servicios", label: "Services", href: "/servicios" },
    ],
    hero: {
      greeting: "Hi, I'm",
      location: "Caracas, Venezuela · Remote / Hybrid",
      statusBadge: "Online · Caracas",
      roles: [
        "Frontend & BFF Systems Engineer",
        "Next.js & TypeScript Specialist",
        "Real-Time & Zero-Trust UI",
        "AI & n8n Workflows",
      ],
      bio: "I turn complex workflows and mission-critical systems (AI, finance, high-traffic) into fast, secure, real-time Next.js apps—with zero reloads and zero state leaks. Currently owning the Frontend/BFF layer at Obeltech.",
      hireCta: "Hire Me",
      cvCta: "Download CV",
      cvPreviewCta: "View CV",
      followLabel: "Follow Me",
      avatarAlt: "Lo-Fi character portrait of Gabriel González, Software Engineer",
    },
    about: {
      title: "About Me",
      bio: "Software Engineer and Computer Engineering student at IUJO (Caracas). At Obeltech C.A. I own the Next.js Frontend/BFF layer within a 4-tier architecture (AI/n8n, Hasura, PostgreSQL, UI), resolving 42+ production issues across Zero-Trust security, 15/15 Stored Procedures migration, HTTP/3-resilient SSE streaming, and algorithmic data isolation—backed by prior high-traffic experience (20k+ DAU).",
      experienceHeading: "Experience",
      educationHeading: "Education",
      skillsHeading: "Technical Skills",
      experience: [
        {
          id: "obeltech",
          title: "Software Engineer · Frontend & BFF",
          organization: "Obeltech C.A.",
          period: "Aug 2026 – Present",
          location: "Caracas · Hybrid",
          description:
            "Owning the Frontend/BFF layer (Next.js, TypeScript, Tailwind) in tight 4-layer coordination with Backend, DB, and AI/n8n engineers—resolving 42+ production issues.",
          highlights: [
            "Zero-Trust BFF hardening (HttpOnly sessions, timingSafeEqual HMAC, RBAC) and Hasura-First migration across 15/15 Stored Procedures.",
            "HTTP/3-resilient dual SSE tunnel (15s Keep-Alive, serialized queue) eliminating race conditions and manual reloads (0 F5).",
            "Deterministic data isolation (FNV-1a cache, O(N²) → Map), monolith decomposition (1,784 → 692L), Nginx Gateway, and strict 58/58 builds.",
          ],
        },
        {
          id: "harrypotterhead",
          title: "Full Stack Developer",
          organization: "HarryPotterHead",
          period: "Nov 2025 – Mar 2026",
          location: "Switzerland · Remote",
          description:
            "Built and optimized mission-critical production features for an international community of 20,000+ daily active users.",
          highlights: [
            "Hardened virtual economy with atomic SQL against race conditions and O(n) → O(1) Bulk Inserts.",
            "Event-driven achievement engine and async AJAX UX under strict PR Code Reviews.",
          ],
        },
      ],
      education: [
        {
          id: "iujo",
          title: "B.S. in Computer Engineering",
          organization: "Instituto Universitario Jesús Obrero (IUJO)",
          period: "2026 – 2028 (In progress)",
          location: "Caracas, Venezuela",
          description:
            "Coursework in software architecture, data structures, algorithms, and relational database systems.",
        },
        {
          id: "edtecnica",
          title: "Full Stack Programming Certification (240h)",
          organization: "EDTecnica — School of Technology",
          period: "Dec 2025 · Final Grade 19/20",
          location: "Caracas, Venezuela",
          description:
            "Intensive 8-month program covering Frontend, Node.js Backend, databases, and modern web architecture.",
        },
      ],
    },
    services: {
      title: "Services",
      subtitle: "What I can build for your team or product",
      cta: "Work With Me",
      items: [
        {
          id: "web-bff",
          title: "Web & BFF Architecture",
          description:
            "Fast, secure, maintainable Next.js & TypeScript applications with Zero-Trust BFF, RBAC, and clean modular code.",
          iconName: "layers",
          highlights: ["Next.js App Router", "Zero-Trust BFF", "Performance & SEO"],
        },
        {
          id: "ai-n8n",
          title: "AI & n8n Integration",
          description:
            "Enterprise workflow automation with n8n, Gemini API, document extraction, and real-time SSE streaming pipelines.",
          iconName: "cpu",
          highlights: ["AI Agents", "n8n Workflows", "SSE Streaming"],
        },
        {
          id: "fullstack-systems",
          title: "Full Stack Engineering",
          description:
            "End-to-end delivery from PostgreSQL, Hasura, and FastAPI to reactive UIs built for production stability.",
          iconName: "code",
          highlights: ["PostgreSQL & Hasura", "FastAPI / Node.js", "Docker Deploy"],
        },
      ],
    },
    contactModal: {
      availability: "Available for Full Stack / Frontend roles & projects",
      title: "Let's talk about your project",
      copy: "Copy",
      copied: "Copied",
      sendEmail: "Send direct email",
      call: "Call",
      close: "Close contact",
    },
    footer: {
      summary:
        "Junior Software Engineer · Next.js, TypeScript, BFF & AI Systems. Building modular, secure, high-performance web systems.",
      quickLinks: "Quick Links",
      cvLink: "Resume (Web / PDF)",
      follow: "Follow Me",
      rights: "All rights reserved.",
    },
  },
};
