"use client"

import { EntryCard } from "./entry-card"
import { Skeleton } from "@/components/ui/skeleton"

interface EntryFeedProps {
  entries: any[]
  isLoading?: boolean
}

export function EntryFeed({ entries = [], isLoading }: EntryFeedProps) {

  if (isLoading) {
    return (
      <div className="grid gap-4 md:grid-cols-2">

        <Skeleton className="h-[130px] rounded-lg" />
        <Skeleton className="h-[130px] rounded-lg" />
        <Skeleton className="h-[130px] rounded-lg" />
        <Skeleton className="h-[130px] rounded-lg" />

      </div>
    )
  }

  if (!entries.length) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">

        <p className="text-muted-foreground text-sm">
          No entries yet
        </p>

        <p className="text-muted-foreground text-xs mt-1">
          Start logging what you learn
        </p>

      </div>
    )
  }

  return (
    <div className="grid gap-4 md:grid-cols-2">

      {entries.map((entry) => (
        <EntryCard
          key={entry.id}
          id={entry.id}
          title={entry.title}
          body={entry.body}
          date={entry.date}
          tags={entry.tags ?? []}
        />
      ))}

    </div>
  )
}