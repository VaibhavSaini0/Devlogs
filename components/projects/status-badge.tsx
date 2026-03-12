import { cn } from "@/lib/utils"

const statusColors: Record<string, string> = {
  IDEA: "bg-status-idea/15 text-status-idea border-status-idea/30",
  BUILDING: "bg-status-building/15 text-status-building border-status-building/30",
  SHIPPED: "bg-status-shipped/15 text-status-shipped border-status-shipped/30",
  PAUSED: "bg-status-paused/15 text-status-paused border-status-paused/30",
}

interface StatusBadgeProps {
  status: string
}

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5",
        "text-xs font-mono font-medium capitalize",
        statusColors[status] || "bg-muted text-muted-foreground border-muted"
      )}
    >
      {status.toLowerCase()}
    </span>
  )
}