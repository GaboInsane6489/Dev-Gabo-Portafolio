import type { ServiceItem } from "@/types/portfolio";

export const SERVICES_DATA: ServiceItem[] = [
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
];
