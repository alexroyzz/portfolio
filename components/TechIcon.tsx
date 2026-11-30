import { Code2 } from "lucide-react"
import {
  siBootstrap,
  siBrevo,
  siCloudinary,
  siDocker,
  siExpress,
  siFramer,
  siGit,
  siGithub,
  siGithubactions,
  siHtml5,
  siJavascript,
  siJsonwebtokens,
  siMongodb,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siAxios,
  siPrisma,
  siPostgresql,
  siPostman,
  siReact,
  siReactrouter,
  siRazorpay,
  siRedis,
  siRender,
  siTailwindcss,
  siTypescript,
  siVercel,
  type SimpleIcon,
} from "simple-icons"

const icons: Record<string, SimpleIcon> = {
  "JavaScript": siJavascript,
  "TypeScript": siTypescript,
  "React": siReact,
  "React.js": siReact,
  "Next.js": siNextdotjs,
  "HTML5": siHtml5,
  "Tailwind CSS": siTailwindcss,
  "Bootstrap": siBootstrap,
  "Framer Motion": siFramer,
  "Node.js": siNodedotjs,
  "Express.js": siExpress,
  "JWT": siJsonwebtokens,
  "JWT Auth": siJsonwebtokens,
  "Redis": siRedis,
  "MongoDB": siMongodb,
  "MySQL": siMysql,
  "PostgreSQL": siPostgresql,
  "Git": siGit,
  "GitHub": siGithub,
  "Postman": siPostman,
  "Docker": siDocker,
  "CI/CD": siGithubactions,
  "Razorpay": siRazorpay,
  "Cloudinary": siCloudinary,
  "Brevo": siBrevo,
  "Vercel": siVercel,
  "Render": siRender,
  "Prisma": siPrisma,
  "Axios": siAxios,
  "React Router": siReactrouter,
}

export default function TechIcon({ name }: { name: string }) {
  const icon = icons[name]
  const className = "h-[14px] w-[14px] shrink-0 transition-transform duration-300 group-hover:scale-110"

  if (!icon) {
    return <Code2 aria-hidden="true" className={`${className} text-accent`} />
  }

  return (
    <svg
      aria-hidden="true"
      className={className}
      fill={`#${icon.hex}`}
      viewBox="0 0 24 24"
    >
      <path d={icon.path} />
    </svg>
  )
}
