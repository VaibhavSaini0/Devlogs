"use client"

import { useParams, useRouter } from "next/navigation"
import { useState } from "react"

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"

import { fetchEntry, updateEntry, deleteEntry } from "@/lib/api"

import { EntryForm } from "@/components/entries/entry-form"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

import { Badge } from "@/components/ui/badge"

import { ArrowLeft, Pencil, Trash2 } from "lucide-react"
import { format } from "date-fns"

export default function EntryDetailPage() {
  const params = useParams()
  const router = useRouter()

  const id = params.id as string

  const queryClient = useQueryClient()

  const [editing, setEditing] = useState(false)

  const { data: entry, isLoading } = useQuery({
    queryKey: ["entry", id],
    queryFn: () => fetchEntry(id),
  })

  const updateMutation = useMutation({
    mutationFn: (data: any) => updateEntry(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["entry", id] })
      queryClient.invalidateQueries({ queryKey: ["entries"] })
      setEditing(false)
    },
  })

  const deleteMutation = useMutation({
    mutationFn: () => deleteEntry(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["entries"] })
      router.push("/log")
    },
  })

  if (isLoading) {
    return <p className="text-muted-foreground">Loading...</p>
  }

  if (!entry) {
    return <p className="text-muted-foreground">Entry not found</p>
  }

  return (
    <div className="max-w-2xl mx-auto">

      <Button
        variant="ghost"
        size="sm"
        onClick={() => router.push("/log")}
        className="mb-4"
      >
        <ArrowLeft className="h-4 w-4 mr-1" />
        Back
      </Button>

      <div className="flex justify-between mb-4">

        <div>
          <h1 className="text-2xl font-bold">
            {entry.title}
          </h1>

          <p className="text-sm text-muted-foreground">
            {format(new Date(entry.date), "MMMM d, yyyy")}
          </p>
        </div>

        <div className="flex gap-2">

          <Dialog open={editing} onOpenChange={setEditing}>

            <DialogTrigger asChild>
              <Button size="sm" variant="outline">
                <Pencil className="h-4 w-4 mr-1" />
                Edit
              </Button>
            </DialogTrigger>

            <DialogContent>

              <DialogHeader>
                <DialogTitle>Edit Entry</DialogTitle>
              </DialogHeader>

              <EntryForm
                onSubmit={(data) => updateMutation.mutate(data)}
                isLoading={updateMutation.isPending}
              />

            </DialogContent>

          </Dialog>

          <Button
            size="sm"
            variant="outline"
            onClick={() => deleteMutation.mutate()}
          >
            <Trash2 className="h-4 w-4" />
          </Button>

        </div>

      </div>

      {entry.tags?.length > 0 && (
        <div className="flex gap-2 mb-4 flex-wrap">
          {entry.tags.map((tag: any) => (
            <Badge key={tag.id} variant="secondary">
              {tag.name}
            </Badge>
          ))}
        </div>
      )}

      <div className="border rounded-lg p-6 bg-card whitespace-pre-wrap">
        {entry.body}
      </div>

    </div>
  )
}