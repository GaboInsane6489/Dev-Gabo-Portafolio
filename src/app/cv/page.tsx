import type { Metadata } from "next";
import { CvDocument } from "@/components/cv/CvDocument";
import { PROFILE_DATA } from "@/data/profile";

export const metadata: Metadata = {
  title: `CV · ${PROFILE_DATA.fullName}`,
  description: PROFILE_DATA.headline,
};

export default function CvPage() {
  return <CvDocument />;
}
