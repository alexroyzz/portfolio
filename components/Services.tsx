import { Braces, Database, PanelsTopLeft, Server, Wrench } from "lucide-react"
import { skillGroups } from "@/data/site"
import TechBadge from "./TechBadge"
import Reveal from "./Reveal"

const ICONS = [Braces, PanelsTopLeft, Server, Database, Wrench] as const

export default function Services() {
  return (
    <section id="skills" className="section">
      <div className="shell">
        <Reveal>
          <p className="eyebrow">Technical skills</p>
        </Reveal>
        <Reveal delay={0.06}>
          <h1 className="h1 gradient-text mt-6 max-w-[20ch]">Full-stack, from the schema to the deploy.</h1>
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {skillGroups.map((group, i) => {
            const Icon = ICONS[i]
            return (
              <Reveal key={group.title} delay={i * 0.06}>
                <div className="group h-full rounded-[20px] border border-line bg-surface p-6 transition-all duration-500 ease-smooth hover:-translate-y-[3px] hover:border-line2 hover:bg-raised">
                  <span className="flex h-11 w-11 items-center justify-center rounded-[14px] border border-line bg-white/[.03] text-accent transition-colors duration-500 group-hover:border-accent/40">
                    <Icon size={20} />
                  </span>
                  <h2 className="h3 mt-5">{group.title}</h2>
                  <p className="mt-3 text-[14px] leading-[1.6] text-tx2">{group.body}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <TechBadge key={skill} name={skill} className="!rounded-lg !px-[10px] !py-[6px] !text-[11.5px] text-tx3" />
                    ))}
                  </ul>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
