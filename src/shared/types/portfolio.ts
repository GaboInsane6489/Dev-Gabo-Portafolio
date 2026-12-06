export type Locale = "es" | "en";

export type SectionId =
  | "inicio"
  | "acerca"
  | "experiencia"
  | "ingenieria"
  | "servicios";

export interface NavItem {
  id: SectionId;
  label: string;
  href: "/" | "/acerca" | "/experiencia" | "/ingenieria" | "/servicios";
}

export interface SocialLink {
  id: "github" | "linkedin" | "email";
  label: string;
  href: string;
  external?: boolean;
}

export interface SkillRating {
  name: string;
  level: 1 | 2 | 3 | 4 | 5;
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
  skillRatings: SkillRating[];
  languages: SkillRating[];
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
  credentialImageSrc?: string;
  credentialLabel?: string;
}

export interface ArchitectureNode {
  label: string;
  detail: string;
  layerTag?: string;
}

export interface ExperienceMetric {
  value: string;
  label: string;
}

export type IssueCategory =
  | "sse"
  | "security"
  | "hasura"
  | "algorithms"
  | "ui-infra";

export interface IssueResolution {
  id: string;
  title: string;
  tag: string;
  category?: IssueCategory;
  symptom: string;
  rootCause: string;
  fix: string;
  outcome: string;
}

export interface ProjectCaseStudy {
  challenge: string;
  metrics: ExperienceMetric[];
  resolutions: IssueResolution[];
  architectureFlow: ArchitectureNode[];
  architecture: string[];
  impact: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  imageSrc: string;
  imageNightSrc?: string;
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
