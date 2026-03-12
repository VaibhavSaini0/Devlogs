"use client"

import { useState } from "react"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"

import { fetchEntries, createEntry } from "@/lib/api"

import { EntryFeed } from "@/components/entries/entry-feed"
import { EntryForm } from "@/components/entries/entry-form"

import { Button } from "@/components/ui/button"

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

import { Plus } from "lucide-react"

export default function LogPage() {
  const [open, setOpen] = useState(false)

  const queryClient = useQueryClient()

  const { data: entries } = useQuery({
    queryKey: ["entries"],
    queryFn: fetchEntries,
  })

  const createMutation = useMutation({
    mutationFn: createEntry,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["entries"] })
      setOpen(false)
    },
  })

  return (
    <div>

      {/* Header */}
      <div className="flex items-center justify-between mb-6">

        <div>
          <h1 className="text-2xl font-bold">
            Learning Log
          </h1>

          <p className="text-sm text-muted-foreground">
            Document your developer journey
          </p>
        </div>

        {/* Create Entry Dialog */}
        <Dialog open={open} onOpenChange={setOpen}>

          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-1.5" />
              New Entry
            </Button>
          </DialogTrigger>

          <DialogContent className="sm:max-w-lg">

            <DialogHeader>
              <DialogTitle>
                New Log Entry
              </DialogTitle>
            </DialogHeader>

            <EntryForm
              onSubmit={(data) => createMutation.mutate(data)}
            />

          </DialogContent>

        </Dialog>

      </div>

      {/* Entries Feed */}
      <EntryFeed entries={entries || []} />

    </div>
  )
}