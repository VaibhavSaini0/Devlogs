"use client"

import { useState } from "react"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"

import { fetchProjects, createProject } from "@/lib/api"

import { ProjectCard } from "@/components/projects/project-card"
import { ProjectForm } from "@/components/projects/project-form"

import { Button } from "@/components/ui/button"

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

import { Plus } from "lucide-react"

export default function ProjectsPage() {
  const [open, setOpen] = useState(false)

  const queryClient = useQueryClient()

  const { data: projects } = useQuery({
    queryKey: ["projects"],
    queryFn: fetchProjects,
  })

  const createMutation = useMutation({
    mutationFn: createProject,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["projects"] })
      setOpen(false)
    },
  })

  return (
    <div>

      {/* Header */}
      <div className="flex items-center justify-between mb-6">

        <div>
          <h1 className="text-2xl font-bold">
            Projects
          </h1>

          <p className="text-sm text-muted-foreground">
            Track your side projects and ideas
          </p>
        </div>

        {/* Create Project Dialog */}
        <Dialog open={open} onOpenChange={setOpen}>

          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-1.5" />
              New Project
            </Button>
          </DialogTrigger>

          <DialogContent className="sm:max-w-lg">

            <DialogHeader>
              <DialogTitle>
                New Project
              </DialogTitle>
            </DialogHeader>

            <ProjectForm
              onSubmit={(data) => createMutation.mutate(data)}
            />

          </DialogContent>

        </Dialog>

      </div>

      {/* Empty State */}
      {!projects?.length ? (
        <p className="text-center text-muted-foreground py-12">
          No projects yet
        </p>
      ) : (

        /* Projects Grid */
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">

          {projects.map((project: any) => (
            <ProjectCard
              key={project.id}
              id={project.id}
              name={project.name}
              description={project.description}
              status={project.status}
              tags={project.tags ?? []}
            />
          ))}

        </div>

      )}

    </div>
  )
}