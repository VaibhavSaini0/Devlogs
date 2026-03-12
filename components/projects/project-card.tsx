import Link from "next/link"
import { StatusBadge } from "./status-badge"
import { TagChip } from "@/components/ui/TagChip"

interface ProjectCardProps {
  id: string
  name: string
  description?: string
  status: string
  tags?: { id: string; name: string }[]
}

export function ProjectCard({
  id,
  name,
  description,
  status,
  tags = [],
}: ProjectCardProps) {
  return (
    <Link
      href={`/projects/${id}`}
      className="group block rounded-lg border bg-card p-5 hover:border-primary/40 transition-colors"
    >

      <div className="flex items-start justify-between gap-2 mb-2">

        <h3 className="font-mono font-semibold text-card-foreground group-hover:text-primary transition-colors line-clamp-1">
          {name}
        </h3>

        <StatusBadge status={status} />

      </div>

      {description && (
        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
          {description}
        </p>
      )}

      {tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {tags.map((t) => (
            <TagChip key={t.id} name={t.name} />
          ))}
        </div>
      )}

    </Link>
  )
}