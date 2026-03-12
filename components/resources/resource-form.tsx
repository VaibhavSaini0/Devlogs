"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"

import { resourceSchema } from "@/lib/validations"

import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"

type ResourceFormData = z.infer<typeof resourceSchema>

export function ResourceForm({
  onSubmit,
  isLoading,
}: {
  onSubmit: (data: ResourceFormData) => void
  isLoading?: boolean
}) {

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResourceFormData>({
    resolver: zodResolver(resourceSchema),
    defaultValues: {
      category: "ARTICLE",
      tags: [],
    },
  })

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4"
    >

      {/* Title */}
      <div className="space-y-1">
        <Label htmlFor="title">
          Title
        </Label>

        <Input
          id="title"
          {...register("title")}
          placeholder="Resource title"
        />

        {errors.title && (
          <p className="text-sm text-destructive">
            {errors.title.message}
          </p>
        )}
      </div>


      {/* URL */}
      <div className="space-y-1">
        <Label htmlFor="url">
          URL
        </Label>

        <Input
          id="url"
          {...register("url")}
          placeholder="https://..."
        />

        {errors.url && (
          <p className="text-sm text-destructive">
            {errors.url.message}
          </p>
        )}
      </div>


      {/* Notes */}
      <div className="space-y-1">
        <Label htmlFor="notes">
          Notes (optional)
        </Label>

        <Textarea
          id="notes"
          rows={3}
          {...register("notes")}
          placeholder="Why is this resource useful?"
        />
      </div>


      {/* Submit */}
      <Button
        type="submit"
        disabled={isLoading}
        className="w-full"
      >
        {isLoading ? "Saving…" : "Add Resource"}
      </Button>

    </form>
  )
}