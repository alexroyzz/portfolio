import type { Metadata } from "next"
import Contact from "@/components/Contact"

export const metadata: Metadata = {
  title: "Contact — Deepak",
  description: "Contact Deepak about freelance full-stack development work.",
  alternates: { canonical: "/contact" },
}

export default function ContactPage() {
  return <Contact />
}
