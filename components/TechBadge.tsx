import TechIcon from "./TechIcon"

export default function TechBadge({ name, className = "" }: { name: string; className?: string }) {
  return (
    <li className={`tag group inline-flex items-center gap-2 ${className}`}>
      <TechIcon name={name} />
      <span>{name}</span>
    </li>
  )
}
