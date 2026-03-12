import { TagChip } from "@/components/ui/TagChip"
import { ExternalLink } from "lucide-react"

interface ResourceCardProps {
  title: string
  url: string
  category: string
  tags?: { id: string; name: string }[]
}

export function ResourceCard({
  title,
  url,
  category,
  tags = [],
}: ResourceCardProps) {
  return (
    <div className="rounded-lg border bg-card p-4 transition-colors hover:border-primary/40">

      <div className="flex items-start justify-between gap-2 mb-2">

        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono font-semibold text-sm text-card-foreground hover:text-primary transition-colors inline-flex items-center gap-1.5 line-clamp-1"
        >
          {title}

          <ExternalLink className="h-3 w-3 flex-shrink-0" />
        </a>

        <span className="text-xs font-mono px-2 py-0.5 rounded-full border capitalize bg-muted text-muted-foreground">
          {category}
        </span>

      </div>

      {tags.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {tags.map((t) => (
            <TagChip key={t.id} name={t.name} />
          ))}
        </div>
      )}

    </div>
  )
}