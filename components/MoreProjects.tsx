import { ArrowUpRight, ExternalLink, Github } from "lucide-react"
import { moreProjects, site } from "@/data/site"
import { projects } from "@/data/projects"
import Reveal from "./Reveal"
import Magnetic from "./Magnetic"
import ProjectSection from "./ProjectSection"
import TechBadge from "./TechBadge"

export default function MoreProjects() {
  const employeeProject = projects.find((project) => project.id === "taskledger")

  return (
    <section id="more-projects" className="border-t border-line">
      <div className="shell pt-[clamp(72px,9vw,120px)]">
        <Reveal>
          <p className="eyebrow">Additional projects</p>
        </Reveal>
        <Reveal delay={0.06}>
          <h2 className="h1 gradient-text mt-6 max-w-[22ch]">More things I&apos;ve built.</h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="lead mt-5">Small applications and experiments, each with its own repository and verified demo links where available.</p>
        </Reveal>
      </div>

      {employeeProject ? <ProjectSection project={employeeProject} /> : null}

      <div className="shell">
        <div className="grid gap-4 pb-10 md:grid-cols-2 xl:grid-cols-3">
          {moreProjects.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.06}>
              <article className="flex h-full flex-col rounded-[18px] border border-line bg-surface p-6 transition-all duration-500 ease-smooth hover:-translate-y-[3px] hover:border-line2 hover:bg-raised">
                <span className="font-mono text-[11.5px] text-tx3">{p.n}</span>
                <h3 className="h3 mt-4">{p.title}</h3>
                <p className="mt-3 flex-1 text-[14.5px] leading-[1.6] text-tx2">{p.body}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {p.technologies.map((technology) => (
                    <TechBadge key={technology} name={technology} className="!px-[10px] !py-[5px] !text-[11px]" />
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-2">
                  {p.liveUrl ? (
                    <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary !px-4 !py-2 !text-[13px]">
                      Live demo <ExternalLink size={14} />
                    </a>
                  ) : null}
                  <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary !px-4 !py-2 !text-[13px]">
                    <Github size={14} /> Repository <ArrowUpRight size={14} />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-[20px] border border-line bg-surface p-8 md:flex-row md:items-center">
            <div>
              <h3 className="h3">Code, commits and everything in between.</h3>
              <p className="mt-3 max-w-[52ch] text-[14.5px] leading-[1.6] text-tx2">
                Project source, experiments and work in progress all live on my GitHub. Have a look at how I structure
                components, APIs and data models.
              </p>
            </div>
            <Magnetic>
              <a href={site.github} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                <Github size={16} /> {site.githubHandle}
              </a>
            </Magnetic>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
