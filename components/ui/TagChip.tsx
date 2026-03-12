import { cn } from "@/lib/utils"

export function TagChip({ name }: { name: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full",
        "bg-muted px-2.5 py-0.5 text-xs",
        "font-mono text-muted-foreground"
      )}
    >
      {name}
    </span>
  )
}