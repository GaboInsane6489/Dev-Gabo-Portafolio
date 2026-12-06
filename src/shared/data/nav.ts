import type { Locale, NavItem } from "@/shared/types/portfolio";

export const NAV_ITEMS: Record<Locale, NavItem[]> = {
  es: [
    { id: "inicio", label: "Inicio", href: "/" },
    { id: "acerca", label: "Acerca", href: "/acerca" },
    { id: "experiencia", label: "Experiencia", href: "/experiencia" },
    { id: "ingenieria", label: "Ingeniería", href: "/ingenieria" },
    { id: "servicios", label: "Servicios", href: "/servicios" },
  ],
  en: [
    { id: "inicio", label: "Home", href: "/" },
    { id: "acerca", label: "About", href: "/acerca" },
    { id: "experiencia", label: "Experience", href: "/experiencia" },
    { id: "ingenieria", label: "Engineering", href: "/ingenieria" },
    { id: "servicios", label: "Services", href: "/servicios" },
  ],
};
