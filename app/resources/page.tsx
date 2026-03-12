"use client"

import { useState } from "react"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"

import { fetchResources, createResource } from "@/lib/api"

import { ResourceCard } from "@/components/resources/resource-card"
import { ResourceForm } from "@/components/resources/resource-form"

import { Button } from "@/components/ui/button"

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

import { Plus } from "lucide-react"

export default function ResourcesPage() {
  const [open, setOpen] = useState(false)

  const queryClient = useQueryClient()

  const { data: resources } = useQuery({
    queryKey: ["resources"],
    queryFn: fetchResources,
  })

  const createMutation = useMutation({
    mutationFn: createResource,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["resources"] })
      setOpen(false)
    },
  })

  return (
    <div>

      {/* Header */}
      <div className="flex items-center justify-between mb-6">

        <div>
          <h1 className="text-2xl font-bold">
            Resources
          </h1>

          <p className="text-sm text-muted-foreground">
            Bookmark articles, videos, docs & courses
          </p>
        </div>

        {/* Create Resource Dialog */}
        <Dialog open={open} onOpenChange={setOpen}>

          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-1.5" />
              Add Resource
            </Button>
          </DialogTrigger>

          <DialogContent className="sm:max-w-lg">

            <DialogHeader>
              <DialogTitle>
                Add Resource
              </DialogTitle>
            </DialogHeader>

            <ResourceForm
              onSubmit={(data) => createMutation.mutate(data)}
            />

          </DialogContent>

        </Dialog>

      </div>

      {/* Empty State */}
      {!resources?.length ? (
        <p className="text-center text-muted-foreground py-12">
          No resources yet
        </p>
      ) : (

        /* Resources Grid */
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">

          {resources.map((resource: any) => (
            <ResourceCard
              key={resource.id}
              title={resource.title}
              url={resource.url}
              category={resource.category}
              tags={resource.tags ?? []}
            />
          ))}

        </div>

      )}

    </div>
  )
}