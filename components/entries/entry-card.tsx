import Link from "next/link"
import { TagChip } from "@/components/ui/TagChip"
import { format } from "date-fns"

interface EntryCardProps {
  id: string
  title: string
  body: string
  date: string
  tags?: { id: string; name: string }[]
}

export function EntryCard({
  id,
  title,
  body,
  date,
  tags = [],
}: EntryCardProps) {

  const preview =
    body.length > 120 ? body.slice(0, 120) + "…" : body

  return (
    <Link
      href={`/log/${id}`}
      className="group block rounded-lg border bg-card p-5 hover:border-primary/40 transition-colors"
    >
      <div className="flex items-start justify-between gap-2 mb-2">

        <h3 className="font-mono font-semibold text-card-foreground group-hover:text-primary transition-colors line-clamp-1">
          {title}
        </h3>

        <time className="text-xs text-muted-foreground font-mono whitespace-nowrap">
          {format(new Date(date), "MMM d")}
        </time>

      </div>

      {preview && (
        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
          {preview}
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