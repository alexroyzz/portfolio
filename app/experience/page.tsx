import type { Metadata } from "next"
import Experience from "@/components/Experience"

export const metadata: Metadata = {
  title: "Experience — Deepak",
  description: "Freelance full-stack development experience with Alyona Bags and BagHaus B2B.",
  alternates: { canonical: "/experience" },
}

export default function ExperiencePage() {
  return <Experience />
}
