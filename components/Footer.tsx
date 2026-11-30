import { ArrowUp } from "lucide-react"
import Link from "next/link"
import { site } from "@/data/site"

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-line py-8">
      <div className="shell flex flex-col items-center justify-between gap-4 text-[13px] text-tx3 sm:flex-row">
        <p>
          &copy; {year} {site.name} &mdash; {site.title}
        </p>
        <p>{site.location}</p>
        <div className="flex items-center gap-5">
          <a href={site.github} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-tx">GitHub</a>
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-tx">LinkedIn</a>
          <Link href="/#top" className="inline-flex items-center gap-2 transition-colors hover:text-tx">
            Back to top <ArrowUp size={14} />
          </Link>
        </div>
      </div>
    </footer>
  )
}
