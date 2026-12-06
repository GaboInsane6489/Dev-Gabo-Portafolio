import type {
  Locale,
  NavItem,
  ProjectItem,
  ServiceItem,
  TimelineEntry,
} from "@/types/portfolio";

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
  projects: {
    title: string;
    subtitle: string;
    items: ProjectItem[];
    modalLabels: {
      challenge: string;
      flow: string;
      architecture: string;
      impact: string;
      close: string;
    };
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
    projects: {
      title: "Experiencia en Sistemas",
      subtitle:
        "Sistemas en producción donde he participado como parte del equipo de ingeniería",
      modalLabels: {
        challenge: "Desafío Técnico",
        flow: "Flujo de Arquitectura",
        architecture: "Mis Aportes en el Equipo",
        impact: "Impacto Verificable",
        close: "Cerrar detalles",
      },
      items: [
        {
          id: "pinax-platform",
          title: "PINAX Financial AI Platform",
          subtitle: "Equipo Obeltech C.A. · Empleo Actual",
          summary:
            "Plataforma empresarial privada de Obeltech donde formo parte del equipo desarrollando la capa BFF en Next.js, Hasura GraphQL, pipelines SSE e integración con n8n.",
          imageSrc: "/images/project-pinax.jpg",
          imageAlt:
            "Diagrama minimalista de arquitectura financiera y pipeline de datos",
          tags: ["Next.js", "TypeScript", "Hasura", "SSE", "n8n"],
          badge: "Empleo actual · Privado",
          actionLabel: "Ver Aportes",
          caseStudy: {
            challenge:
              "Procesar estados financieros complejos (PDFs multi-ejercicio) en tiempo real sin race conditions en UI, eliminando deuda técnica, consultas SQL directas desde cliente y fugas de estado entre documentos.",
            architectureFlow: [
              { label: "Next.js BFF", detail: "HttpOnly + RBAC" },
              { label: "Hasura :8085", detail: "15 SPs + M2M RS256" },
              { label: "PostgreSQL 18", detail: "Auditoría & Balances" },
              { label: "n8n + Gemini AI", detail: "OCR & SSE Stream" },
            ],
            architecture: [
              "Capa BFF Zero-Trust en Next.js con sesiones HttpOnly, verificación HMAC (crypto.timingSafeEqual) y guardia RBAC.",
              "Migración Hasura-First hacia 15/15 Stored Procedures certificados en PostgreSQL 18.",
              "Motor de Server-Sent Events (SSE) con fan-out multi-suscriptor y cola serializada para hidratación sin recargas (0 F5).",
              "Descomposición de God Files (DocumentViewer 1,784L → 692L), adaptadores multi-sector y exportador Excel con fórmulas dinámicas.",
            ],
            impact: [
              "683 errores de ESLint reducidos a 0 con build estricto de 58/58 rutas.",
              "Aislamiento determinista de subdocumentos contables con cuadre exacto al centavo.",
              "Operación en entorno productivo bancario con Nginx Gateway y contenedores Docker.",
            ],
          },
        },
        {
          id: "harrypotterhead-core",
          title: "HarryPotterHead Core Systems",
          subtitle: "Equipo HarryPotterHead · Empleo Anterior",
          summary:
            "Plataforma internacional (+20k usuarios diarios) donde trabajé como desarrollador Full Stack en economía virtual, SQL atómico, logros por eventos y UX con AJAX.",
          imageSrc: "/images/project-hph.jpg",
          imageAlt:
            "Ilustración minimalista de transacciones atómicas y gamificación",
          tags: ["PHP", "SQL Atómico", "JavaScript", "AJAX", "Git Flow"],
          badge: "Empleo anterior · +20k DAU",
          actionLabel: "Ver Aportes",
          caseStudy: {
            challenge:
              "Mantener la integridad de saldos y coleccionables bajo alta concurrencia diaria, evitando duplicidad de canjes y reduciendo la latencia de consultas repetitivas.",
            architecture: [
              "Refactorización del sistema de canje dinámico (Smart Reroll) con transacciones SQL atómicas para eliminar race conditions.",
              "Optimización de consultas de O(n) a O(1) mediante Bulk Inserts.",
              "Motor de logros y alertas disparado por eventos de mensajería y actividad.",
              "Tooltips dinámicos y vistas previas de perfil cargadas vía AJAX para reducir carga en servidor.",
            ],
            impact: [
              "Cero inconsistencias de saldo en operaciones concurrentes.",
              "Reducción significativa de carga de servidor y mejora directa en fluidez de navegación.",
            ],
          },
        },
        {
          id: "instalaciones-garcias",
          title: "Instalaciones Garcia's",
          subtitle: "Web Corporativa & Identidad Digital",
          summary:
            "Landing page moderna orientada a conversión, diseño limpio de servicios técnicos, arquitectura responsiva y rendimiento optimizado.",
          imageSrc: "/images/project-web.jpg",
          imageAlt: "Wireframe minimalista de interfaz web responsiva",
          tags: ["Next.js", "Tailwind CSS", "TypeScript", "UI/UX"],
          badge: "Cliente · Web",
          actionLabel: "Ver Detalles",
          caseStudy: {
            challenge:
              "Comunicar de forma clara y confiable los servicios de la empresa con una presencia digital rápida, directa y adaptada a dispositivos móviles.",
            architecture: [
              "Diseño modular orientado a jerarquía visual y espacio negativo.",
              "Componentes responsivos optimizados para carga instantánea y SEO técnico.",
              "Flujo de contacto directo para captación de clientes potenciales.",
            ],
            impact: [
              "Identidad digital sólida con navegación intuitiva en desktop y móvil.",
              "Estructura lista para escalar nuevas secciones de servicios sin fricción.",
            ],
          },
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
    projects: {
      title: "Systems Experience",
      subtitle:
        "Production systems I have contributed to as part of engineering teams",
      modalLabels: {
        challenge: "Engineering Challenge",
        flow: "Architecture Flow",
        architecture: "My Team Contributions",
        impact: "Measurable Impact",
        close: "Close details",
      },
      items: [
        {
          id: "pinax-platform",
          title: "PINAX Financial AI Platform",
          subtitle: "Obeltech C.A. Team · Current Employment",
          summary:
            "Private enterprise platform at Obeltech where I contribute as part of the engineering team on the Next.js BFF, Hasura GraphQL, SSE pipelines, and n8n integration.",
          imageSrc: "/images/project-pinax.jpg",
          imageAlt:
            "Minimalist diagram of financial AI architecture and data pipeline",
          tags: ["Next.js", "TypeScript", "Hasura", "SSE", "n8n"],
          badge: "Current job · Private",
          actionLabel: "View Contributions",
          caseStudy: {
            challenge:
              "Process multi-year financial statements (PDFs) in real time without UI race conditions, eliminating legacy technical debt, client-side SQL exposure, and cross-document state bleed.",
            architectureFlow: [
              { label: "Next.js BFF", detail: "HttpOnly + RBAC" },
              { label: "Hasura :8085", detail: "15 SPs + M2M RS256" },
              { label: "PostgreSQL 18", detail: "Audit & Ledgers" },
              { label: "n8n + Gemini AI", detail: "OCR & SSE Stream" },
            ],
            architecture: [
              "Zero-Trust Next.js BFF with HttpOnly session cookies, HMAC verification (crypto.timingSafeEqual), and RBAC guards.",
              "Hasura-First migration to 15/15 certified PostgreSQL 18 Stored Procedures.",
              "Multi-subscriber SSE engine with serialized tab hydration queue (zero manual reloads).",
              "Refactored God Files (DocumentViewer 1,784L → 692L), multi-sector adapters, and formula-driven Excel exports.",
            ],
            impact: [
              "683 ESLint errors reduced to 0 with strict 58/58 route production builds.",
              "Deterministic subdocument isolation with cent-accurate balance reconciliation.",
              "Production banking deployment behind Nginx Gateway and Docker Compose.",
            ],
          },
        },
        {
          id: "harrypotterhead-core",
          title: "HarryPotterHead Core Systems",
          subtitle: "HarryPotterHead Team · Past Employment",
          summary:
            "International platform (20k+ DAU) where I worked as a Full Stack Developer on virtual economy, atomic SQL, event achievements, and async AJAX UX.",
          imageSrc: "/images/project-hph.jpg",
          imageAlt:
            "Minimalist illustration of atomic database transactions and achievements",
          tags: ["PHP", "Atomic SQL", "JavaScript", "AJAX", "Git Flow"],
          badge: "Past job · 20k+ DAU",
          actionLabel: "View Contributions",
          caseStudy: {
            challenge:
              "Guarantee balance and collectible integrity under high daily concurrency while eliminating duplicate redemptions and heavy page loads.",
            architecture: [
              "Refactored Smart Reroll redemption with atomic SQL transactions to prevent race conditions.",
              "Optimized queries from O(n) to O(1) via Bulk Inserts.",
              "Event-driven achievement and real-time alert engine.",
              "Dynamic AJAX tooltips and profile previews reducing server load.",
            ],
            impact: [
              "Zero balance inconsistencies under concurrent user actions.",
              "Lower server load and noticeably smoother navigation.",
            ],
          },
        },
        {
          id: "instalaciones-garcias",
          title: "Instalaciones Garcia's",
          subtitle: "Corporate Web & Digital Identity",
          summary:
            "Conversion-focused modern landing page with clean technical service presentation, responsive layout, and fast load performance.",
          imageSrc: "/images/project-web.jpg",
          imageAlt: "Minimalist responsive web interface wireframe",
          tags: ["Next.js", "Tailwind CSS", "TypeScript", "UI/UX"],
          badge: "Client · Web",
          actionLabel: "View Details",
          caseStudy: {
            challenge:
              "Communicate technical services clearly and credibly through a fast, mobile-first digital presence.",
            architecture: [
              "Modular component layout built around visual hierarchy and whitespace.",
              "Responsive UI tuned for instant first paint and technical SEO.",
              "Direct lead-capture contact flow.",
            ],
            impact: [
              "Cohesive brand identity across desktop and mobile viewports.",
              "Extensible structure ready for new service lines.",
            ],
          },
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
