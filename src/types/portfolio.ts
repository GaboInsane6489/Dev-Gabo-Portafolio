export type Locale = "es" | "en";

export type SectionId = "inicio" | "acerca" | "experiencia" | "servicios";

export interface NavItem {
  id: SectionId;
  label: string;
  href: "/" | "/acerca" | "/experiencia" | "/servicios";
}

export interface SocialLink {
  id: "github" | "linkedin" | "email";
  label: string;
  href: string;
  external?: boolean;
}

export interface ProfileData {
  firstName: string;
  fullName: string;
  headline: string;
  roles: string[];
  heroBio: string;
  aboutBio: string;
  location: string;
  email: string;
  phone: string;
  availability: string;
  avatarSrc: string;
  avatarAlt: string;
  workspaceImageSrc: string;
  workspaceImageAlt: string;
  skills: string[];
  socials: SocialLink[];
}

export interface TimelineEntry {
  id: string;
  title: string;
  organization: string;
  period: string;
  location?: string;
  description: string;
  highlights?: string[];
}

export interface ArchitectureNode {
  label: string;
  detail: string;
}

export interface ProjectCaseStudy {
  challenge: string;
  architectureFlow?: ArchitectureNode[];
  architecture: string[];
  impact: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  imageSrc: string;
  imageAlt: string;
  tags: string[];
  badge: string;
  actionLabel: string;
  repoUrl?: string;
  liveUrl?: string;
  caseStudy: ProjectCaseStudy;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: "layers" | "cpu" | "code";
  highlights: string[];
}
