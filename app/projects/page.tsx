import type { Metadata } from "next"
import Reveal from "@/components/Reveal"
import ProjectSection from "@/components/ProjectSection"
import MoreProjects from "@/components/MoreProjects"
import { projects } from "@/data/projects"

export const metadata: Metadata = {
  title: "Projects — Deepak",
  description: "Featured client platforms, AI products, web tools and additional projects built by Deepak.",
  alternates: { canonical: "/projects" },
}

export default function ProjectsPage() {
  const featuredProjects = projects.filter((project) => project.id !== "taskledger")

  return (
    <>
      <section className="shell pt-[clamp(112px,14vw,164px)]">
        <Reveal>
          <p className="eyebrow">Featured projects</p>
        </Reveal>
        <Reveal delay={0.06}>
          <h1 className="h1 gradient-text mt-6 max-w-[18ch]">Products I designed, built and deployed.</h1>
        </Reveal>
      </section>
      <div className="mt-10">
        {featuredProjects.map((project, index) => (
          <ProjectSection key={project.id} project={project} priority={index === 0} />
        ))}
      </div>
      <MoreProjects />
    </>
  )
}
