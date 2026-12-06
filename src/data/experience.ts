import type { TimelineEntry } from "@/types/portfolio";

export const EDUCATION_DATA: TimelineEntry[] = [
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
];

export const EXPERIENCE_DATA: TimelineEntry[] = [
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
];
