"use client"

import { GraduationCap } from "lucide-react"
import Reveal from "./Reveal"

export default function Education() {
  return (
    <section id="education" className="section border-t border-line">
      <div className="shell">
        <Reveal>
          <p className="eyebrow">Education</p>
          <h1 className="h1 gradient-text mt-6 max-w-[18ch]">Learning and foundations.</h1>
        </Reveal>
        <Reveal delay={0.06}>
          <div className="mt-8 grid gap-6 rounded-[20px] border border-line bg-surface p-8 md:grid-cols-[80px_1fr]">
            <span className="flex h-14 w-14 items-center justify-center rounded-[14px] border border-line bg-white/[.03] text-accent">
              <GraduationCap size={22} />
            </span>
            <div>
              <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-accent">2023 - 2026</p>
              <h2 className="h2 mt-3">Bachelor of Computer Applications (BCA)</h2>
              <p className="mt-3 text-[15px] text-tx2">Maharishi Dayanand University</p>
              <p className="mt-5 max-w-[68ch] text-[15px] leading-[1.62] text-tx2">
                Final Year Project: AI Study Assistant, an AI-powered platform that converts PDFs into study notes,
                quizzes and Chat with PDF.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
