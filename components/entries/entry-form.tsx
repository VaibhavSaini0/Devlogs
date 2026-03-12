"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"

import { entrySchema } from "@/lib/validations"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

type EntryFormData = {
  title: string
  body: string
  date: string
}

interface EntryFormProps {
  onSubmit: (data: EntryFormData) => void
  isLoading?: boolean
}

export function EntryForm({ onSubmit, isLoading }: EntryFormProps) {

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<EntryFormData>({
    resolver: zodResolver(entrySchema),
    defaultValues: {
      date: new Date().toISOString().split("T")[0],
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
          placeholder="What did you learn today?"
        />

        {errors.title && (
          <p className="text-sm text-destructive">
            {errors.title.message}
          </p>
        )}
      </div>


      {/* Date */}
      <div className="space-y-1">
        <Label htmlFor="date">
          Date
        </Label>

        <Input
          id="date"
          type="date"
          {...register("date")}
        />

        {errors.date && (
          <p className="text-sm text-destructive">
            {errors.date.message}
          </p>
        )}
      </div>


      {/* Notes */}
      <div className="space-y-1">
        <Label htmlFor="body">
          Notes
        </Label>

        <Textarea
          id="body"
          rows={8}
          {...register("body")}
          placeholder="Write your notes here (markdown supported)..."
        />

        {errors.body && (
          <p className="text-sm text-destructive">
            {errors.body.message}
          </p>
        )}
      </div>


      {/* Submit */}
      <Button
        type="submit"
        disabled={isLoading}
        className="w-full"
      >
        {isLoading ? "Saving…" : "Save Entry"}
      </Button>

    </form>
  )
}