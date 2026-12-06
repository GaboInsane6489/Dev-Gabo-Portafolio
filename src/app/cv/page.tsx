import type { Metadata } from "next";
import { CvDocument } from "@/features/cv/CvDocument";

export const metadata: Metadata = {
  title: "CV | Gabriel González — Software Engineer & Full Stack Developer",
  description:
    "Currículum Vitae de Gabriel González. Experiencia en Obeltech (PINAX), HarryPotterHead, Next.js, TypeScript, Hasura GraphQL, PostgreSQL y n8n.",
};

export default function CvPage() {
  return <CvDocument />;
}
