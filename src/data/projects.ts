import type { ProjectItem } from "@/types/portfolio";

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "pinax-platform",
    title: "PINAX Financial AI Platform",
    subtitle: "Obeltech C.A. · Arquitectura Empresarial",
    summary:
      "Plataforma de auditoría financiera VEN-NIF y SUDEASEG con BFF Next.js, Hasura GraphQL, pipelines SSE en tiempo real e integración de agentes IA con n8n.",
    imageSrc: "/images/project-pinax.jpg",
    imageAlt: "Diagrama minimalista de arquitectura financiera y pipeline de datos",
    tags: ["Next.js", "TypeScript", "Hasura", "SSE", "n8n"],
    badge: "Enterprise · Privado",
    actionLabel: "Ver Arquitectura",
    caseStudy: {
      challenge:
        "Procesar estados financieros complejos (PDFs multi-ejercicio) en tiempo real sin race conditions en UI, eliminando deuda técnica, consultas SQL directas desde cliente y fugas de estado entre documentos.",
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
    subtitle: "Producción Internacional · +20k DAU",
    summary:
      "Refactorización de economía virtual, SQL atómico contra condiciones de carrera, motor de gamificación por eventos y optimización UX asíncrona.",
    imageSrc: "/images/project-hph.jpg",
    imageAlt: "Ilustración minimalista de transacciones atómicas y gamificación",
    tags: ["PHP", "SQL Atómico", "JavaScript", "AJAX", "Git Flow"],
    badge: "Producción · +20k DAU",
    actionLabel: "Ver Caso Técnico",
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
];
