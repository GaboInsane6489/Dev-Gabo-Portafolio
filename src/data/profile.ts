import type { ProfileData } from "@/types/portfolio";

export const PROFILE_DATA: ProfileData = {
  firstName: "Gabriel",
  fullName: "Gabriel Alexander González García",
  headline: "Junior Software Engineer · Next.js, TypeScript, BFF & AI Systems",
  roles: [
    "Software Engineer",
    "Full Stack Developer",
    "Next.js & BFF Architect",
    "AI & n8n Automation",
  ],
  heroBio:
    "Construyo plataformas web modulares, seguras y de alto rendimiento. Actualmente desarrollo arquitecturas empresariales con Next.js, TypeScript, Hasura GraphQL e integración de agentes de IA en Obeltech.",
  aboutBio:
    "Ingeniero de Software Junior y estudiante de Ingeniería en Informática en el IUJO (Caracas). En mi día a día en Obeltech C.A. lidero la capa Frontend/BFF, migración hacia Stored Procedures en Hasura, pipelines en tiempo real con Server-Sent Events (SSE) y blindaje Zero-Trust, además de experiencia previa en entornos de alto tráfico (+20k usuarios diarios).",
  location: "Caracas, Venezuela · Remoto / Híbrido",
  email: "gabrielgg2005ve@gmail.com",
  phone: "+58 412 789 3937",
  availability: "Disponible para proyectos y roles Full Stack / Frontend",
  avatarSrc: "/images/gabo-lofi.jpg",
  avatarAlt: "Ilustración Lo-Fi de Gabriel González, Software Engineer",
  workspaceImageSrc: "/images/about-workspace.jpg",
  workspaceImageAlt: "Ilustración minimalista del entorno de desarrollo",
  skills: [
    "Next.js",
    "TypeScript",
    "React 19",
    "Tailwind CSS",
    "Node.js",
    "PostgreSQL",
    "Hasura GraphQL",
    "FastAPI",
    "Python",
    "n8n",
    "Gemini API",
    "Docker",
    "Git",
  ],
  socials: [
    {
      id: "github",
      label: "GitHub",
      href: "https://github.com/GaboInsane6489",
      external: true,
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/gabriel-gonzalez-fullstack/",
      external: true,
    },
    {
      id: "email",
      label: "Email",
      href: "mailto:gabrielgg2005ve@gmail.com",
      external: false,
    },
  ],
};
