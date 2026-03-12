"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"

import { projectSchema } from "@/lib/validations"

import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"

type ProjectFormData = z.infer<typeof projectSchema>

export function ProjectForm({
  onSubmit,
}: {
  onSubmit: (data: ProjectFormData) => void
}) {

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProjectFormData>({
    resolver: zodResolver(projectSchema),
    defaultValues: {
      status: "IDEA",
      tags: [],
    },
  })

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4"
    >

      {/* Name */}
      <div>
        <Label>Name</Label>

        <Input
          {...register("name")}
          placeholder="Project name"
        />

        {errors.name && (
          <p className="text-sm text-destructive mt-1">
            {errors.name.message}
          </p>
        )}
      </div>

      {/* Description */}
      <div>
        <Label>Description</Label>

        <Textarea
          {...register("description")}
          rows={4}
          placeholder="What is this project about?"
        />

        {errors.description && (
          <p className="text-sm text-destructive mt-1">
            {errors.description.message}
          </p>
        )}
      </div>

      {/* Live + Repo URLs */}
      <div className="grid gap-4 sm:grid-cols-2">

        <div>
          <Label>Live URL</Label>

          <Input
            {...register("liveUrl")}
            placeholder="https://..."
          />

          {errors.liveUrl && (
            <p className="text-sm text-destructive mt-1">
              {errors.liveUrl.message}
            </p>
          )}
        </div>

        <div>
          <Label>Repo URL</Label>

          <Input
            {...register("repoUrl")}
            placeholder="https://github.com/..."
          />

          {errors.repoUrl && (
            <p className="text-sm text-destructive mt-1">
              {errors.repoUrl.message}
            </p>
          )}
        </div>

      </div>

      <Button type="submit">
        Save Project
      </Button>

    </form>
  )
}