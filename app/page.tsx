import type { Metadata } from "next"
import Hero from "@/components/Hero"

export const metadata: Metadata = {
  title: "Deepak — Full Stack Developer",
  description: "Deepak is a full stack developer building real-world web products with React, Next.js, Node.js, Express and MongoDB.",
  alternates: { canonical: "/" },
}

export default function Home() {
  return <Hero />
}
