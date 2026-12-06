import type { ProfileData } from "@/shared/types/portfolio";

export const PROFILE_DATA: ProfileData = {
  firstName: "Gabriel",
  fullName: "Gabriel Alexander González García",
  headline: "Software Engineer & Full Stack Developer",
  roles: [
    "Software Engineer",
    "Full Stack Developer",
    "Next.js & TypeScript",
    "AI & n8n Integrator",
  ],
  heroBio:
    "Construyo plataformas web modulares, seguras y de alto rendimiento. Actualmente desarrollo arquitecturas empresariales con Next.js, TypeScript, Hasura GraphQL e integración de agentes de IA en Obeltech.",
  aboutBio:
    "Desarrollador Full Stack con experiencia en arquitecturas modernas en producción. En Obeltech diseño integraciones BFF con Next.js App Router, Hasura GraphQL, Auth0 y flujos con agentes de IA en n8n. Anteriormente participé en HarryPotterHead construyendo sistemas de economía en tiempo real sobre PostgreSQL y FastAPI.",
  location: "Caracas, Venezuela · Remoto / Híbrido",
  email: "gabrielgg2005ve@gmail.com",
  phone: "+58 412 000 0000",
  availability: "Disponible para roles remotos y proyectos estratégicos",
  avatarSrc: "/images/gabo-lofi-day-v3.jpg",
  avatarAlt: "Ilustración Lo-Fi de Gabriel González programando",
  workspaceImageSrc: "/images/about-workspace.jpg",
  workspaceImageAlt: "Espacio de trabajo y herramientas de ingeniería",
  skills: [
    "Next.js 16",
    "React 19",
    "TypeScript",
    "Node.js",
    "Hasura GraphQL",
    "PostgreSQL",
    "Python / FastAPI",
    "Tailwind CSS",
    "Auth0 & JWT",
    "n8n & Agentes IA",
    "Docker & Nginx",
    "Git & CI/CD",
  ],
  skillRatings: [
    { name: "Next.js & React 19", level: 5 },
    { name: "TypeScript & Node.js", level: 5 },
    { name: "Hasura & PostgreSQL", level: 4 },
    { name: "Tailwind CSS & UI", level: 5 },
    { name: "Python & FastAPI", level: 4 },
    { name: "n8n & Agentes IA", level: 4 },
    { name: "Auth0, JWT & Docker", level: 4 },
  ],
  languages: [
    { name: "Español", level: 5 },
    { name: "Inglés", level: 4 },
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
      href: "https://www.linkedin.com/in/gabriel-gonzález-020964329/",
      external: true,
    },
    {
      id: "email",
      label: "Email",
      href: "mailto:gabrielgg2005ve@gmail.com",
    },
  ],
};
