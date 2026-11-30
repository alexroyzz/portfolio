import type { Metadata } from "next"
import Education from "@/components/Education"
import Certifications from "@/components/Certifications"

export const metadata: Metadata = {
  title: "Education — Deepak",
  description: "Deepak's Bachelor of Computer Applications degree, final year project and certifications.",
  alternates: { canonical: "/education" },
}

export default function EducationPage() {
  return (
    <>
      <Education />
      <Certifications />
    </>
  )
}
