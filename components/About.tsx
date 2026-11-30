"use client"

import { Code2, CreditCard, Gauge, ShieldCheck } from "lucide-react"
import Reveal from "./Reveal"

const highlights = [
  { Icon: Code2, title: "Full-stack products", text: "React and Next.js interfaces backed by Node.js, Express and MongoDB." },
  { Icon: CreditCard, title: "Real integrations", text: "JWT authentication, REST APIs, Razorpay payments and order workflows." },
  { Icon: Gauge, title: "Performance", text: "Redis caching, lazy loading and database-query optimization for faster products." },
  { Icon: ShieldCheck, title: "Production readiness", text: "Secure APIs, validation, rate limiting and tested deployment workflows." },
] as const

export default function About() {
  return (
    <section id="about" className="section border-t border-line">
      <div className="shell">
        <Reveal>
          <p className="eyebrow">About me</p>
        </Reveal>
        <Reveal delay={0.06}>
          <h1 className="h1 gradient-text mt-6 max-w-[20ch]">Who is Deepak?</h1>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="lead mt-7 max-w-[68ch]">
            I&apos;m Deepak, a Full Stack Developer who builds and launches real-world e-commerce and B2B platforms.
            I work across the product lifecycle: responsive React.js and Next.js interfaces, JavaScript and TypeScript
            applications, Node.js and Express.js services, scalable REST APIs, and data architectures using MongoDB,
            MySQL, PostgreSQL and Redis.
          </p>
        </Reveal>
        <Reveal delay={0.16}>
          <p className="mt-5 max-w-[68ch] text-[15px] leading-[1.7] text-tx2">
            For Alyona Bags and BagHaus B2B, I have built customer-facing storefronts, admin dashboards, authentication,
            payment integrations and backend workflows. I also build AI-powered applications and PDF-processing tools,
            including an assistant that turns uploaded documents into study materials. I value clean code, thoughtful
            Tailwind CSS interfaces, performance, security and systems that can scale with the product.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-px overflow-hidden rounded-[18px] border border-line bg-line sm:grid-cols-2">
          {highlights.map(({ Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 0.06} className="bg-surface p-7">
              <Icon size={18} className="text-accent" />
              <h3 className="h3 mt-5">{title}</h3>
              <p className="mt-3 text-[14.5px] leading-[1.62] text-tx2">{text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
