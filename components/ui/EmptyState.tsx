import { LucideIcon } from "lucide-react"

export function EmptyState({
  icon: Icon,
  title,
  description,
}: {
  icon: LucideIcon
  title: string
  description: string
}) {
  return (
    <div className="text-center py-16">

      <Icon className="mx-auto h-10 w-10 text-muted-foreground mb-4" />

      <h3 className="text-lg font-semibold mb-1">
        {title}
      </h3>

      <p className="text-sm text-muted-foreground">
        {description}
      </p>

    </div>
  )
}