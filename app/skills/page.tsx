import type { Metadata } from "next"
import Services from "@/components/Services"

export const metadata: Metadata = {
  title: "Skills — Deepak",
  description: "Programming languages, frontend, backend, database and development tools used by Deepak.",
  alternates: { canonical: "/skills" },
}

export default function SkillsPage() {
  return <Services />
}
