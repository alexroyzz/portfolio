"use client"

import { motion, useReducedMotion } from "framer-motion"
import Link from "next/link"
import { ArrowDownToLine, ArrowRight, Github, Linkedin } from "lucide-react"
import { site, stats } from "@/data/site"
import Magnetic from "./Magnetic"

export default function Hero() {
  const reduced = useReducedMotion()

  return (
    <section id="top" className="relative flex min-h-[calc(100svh-64px)] items-center overflow-hidden pb-[72px] pt-[116px]">
      <div
        aria-hidden
        className="animate-floaty pointer-events-none absolute -left-[8%] top-[8%] h-[520px] w-[520px] rounded-full blur-[110px]"
        style={{ background: "radial-gradient(circle, rgba(110,168,255,.14), transparent 65%)" }}
      />
      <div
        aria-hidden
        className="animate-floaty-slow pointer-events-none absolute -right-[6%] bottom-[6%] h-[440px] w-[440px] rounded-full blur-[110px]"
        style={{ background: "radial-gradient(circle, rgba(114,188,143,.10), transparent 65%)" }}
      />

      <div className="shell relative z-10">
        <h1 className="h-display max-w-[17ch]">
          <motion.span
            initial={reduced ? false : { opacity: 0, y: "0.5em", filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            Full-stack products, built for the real world.
          </motion.span>
        </h1>

        <motion.p
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.75 }}
          className="mt-5 font-mono text-[clamp(14px,1.5vw,18px)] uppercase tracking-[0.16em] text-accent"
        >
          Deepak · {site.title}
        </motion.p>

        <motion.p
          initial={reduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="lead mt-7"
        >
          I build and launch real-world products with React.js, Next.js, Node.js, Express.js and MongoDB. My client work
          spans scalable REST APIs, secure authentication, payment integrations, admin dashboards and performance
          optimization.
        </motion.p>

        <motion.ul
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.85 }}
          className="mt-6 flex flex-wrap gap-2"
          aria-label="Key technologies"
        >
          {["React.js", "Next.js", "TypeScript", "Node.js", "Express.js", "MongoDB"].map((technology) => (
            <li key={technology} className="tag">{technology}</li>
          ))}
        </motion.ul>

        <motion.ul
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.9 }}
          className="mt-7 grid max-w-[820px] grid-cols-2 gap-3 sm:grid-cols-4"
          aria-label="Selected achievements"
        >
          {stats.map((stat) => (
            <li key={stat.label} className="rounded-xl border border-line bg-surface/70 px-4 py-3">
              <span className="block font-display text-[22px] font-semibold tracking-tight text-tx">
                {stat.value}{"suffix" in stat ? stat.suffix : ""}
              </span>
              <span className="mt-1 block text-[11px] leading-[1.4] text-tx3">
                {"suffix" in stat
                  ? stat.suffix === "+"
                    ? stat.kicker === "Alyona Bags"
                      ? "units sold in month one"
                      : "wholesale leads in 6 weeks"
                    : "faster API responses"
                  : "Lighthouse desktop score"}
              </span>
            </li>
          ))}
        </motion.ul>

        <motion.div
          initial={reduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.95 }}
          className="mt-7 flex flex-wrap items-center gap-3"
        >
          <Magnetic>
            <a href="/deepak-fullstack-resume.pdf" download className="btn btn-primary">
              Download Resume <ArrowDownToLine size={16} />
            </a>
          </Magnetic>
          <Magnetic>
            <Link href="/projects" className="btn btn-secondary">
              Explore my projects <ArrowRight size={16} />
            </Link>
          </Magnetic>
          <Magnetic>
            <a href={site.gmailComposeUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
              Let&apos;s Work Together
            </a>
          </Magnetic>

          <div className="ml-1 flex items-center gap-2">
            {[
              { href: site.github, label: "GitHub", Icon: Github },
              { href: site.linkedin, label: "LinkedIn", Icon: Linkedin },
            ].map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-tx2 transition-all duration-300 hover:-translate-y-[2px] hover:border-line2 hover:text-tx"
              >
                <Icon size={17} />
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
