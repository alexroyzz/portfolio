import type { Metadata } from "next"
import About from "@/components/About"

export const metadata: Metadata = {
  title: "About — Deepak",
  description: "Learn about Deepak's full-stack development background and freelance work.",
  alternates: { canonical: "/about" },
}

export default function AboutPage() {
  return <About />
}
