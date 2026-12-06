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
        "Software Engineer",
        "Full Stack Developer",
        "Next.js & BFF Architect",
        "AI & n8n Automation",
      ],
      bio: "Construyo plataformas web modulares, seguras y de alto rendimiento. Actualmente desarrollo arquitecturas empresariales con Next.js, TypeScript, Hasura GraphQL e integración de agentes de IA en Obeltech.",
      hireCta: "Contratar",
      cvCta: "Descargar CV",
      cvPreviewCta: "Ver CV",
      followLabel: "Sígueme",
      avatarAlt: "Ilustración Lo-Fi de Gabriel González, Software Engineer",
    },
    about: {
      title: "Acerca de Mí",
      bio: "Ingeniero de Software Junior y estudiante de Ingeniería en Informática en el IUJO (Caracas). En mi día a día en Obeltech C.A. lidero la capa Frontend/BFF, migración hacia Stored Procedures en Hasura, pipelines en tiempo real con Server-Sent Events (SSE) y blindaje Zero-Trust, además de experiencia previa en entornos de alto tráfico (+20k usuarios diarios).",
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
            "Responsable de la capa Frontend/BFF (Next.js, TypeScript, Tailwind) e integración end-to-end del ecosistema financiero PINAX con Hasura, FastAPI y n8n.",
          highlights: [
            "Migración Hasura-First con 15/15 Stored Procedures certificados y eliminación de fallbacks legacy.",
            "Reducción de 683 errores de ESLint a 0 y descomposición modular de componentes críticos (1,784 → 692 líneas).",
            "Seguridad Zero-Trust en BFF (cookies HttpOnly, validación HMAC timingSafeEqual y control RBAC).",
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
        "Software Engineer",
        "Full Stack Developer",
        "Next.js & BFF Architect",
        "AI & n8n Automation",
      ],
      bio: "I build modular, secure, high-performance web platforms. Currently engineering enterprise architectures with Next.js, TypeScript, Hasura GraphQL, and AI agent pipelines at Obeltech.",
      hireCta: "Hire Me",
      cvCta: "Download CV",
      cvPreviewCta: "View CV",
      followLabel: "Follow Me",
      avatarAlt: "Lo-Fi character portrait of Gabriel González, Software Engineer",
    },
    about: {
      title: "About Me",
      bio: "Junior Software Engineer and Computer Engineering student at IUJO (Caracas). Day-to-day at Obeltech C.A. I own the Frontend/BFF layer, Hasura Stored Procedure migrations, real-time Server-Sent Events (SSE) pipelines, and Zero-Trust hardening—backed by production experience on high-traffic platforms (+20k daily users).",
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
            "Leading the Frontend/BFF layer (Next.js, TypeScript, Tailwind) and end-to-end integration of the PINAX financial ecosystem with Hasura, FastAPI, and n8n.",
          highlights: [
            "Hasura-First migration across 15/15 certified Stored Procedures, removing legacy direct DB fallbacks.",
            "Reduced 683 ESLint errors to 0 and modularized core God Files (1,784 → 692 lines).",
            "Zero-Trust BFF hardening with HttpOnly sessions, timingSafeEqual HMAC webhooks, and RBAC.",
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
