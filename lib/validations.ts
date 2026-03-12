import { z } from "zod";

/* Entry Validation */

export const entrySchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  body: z.string().min(5, "Body must be at least 5 characters"),
  date: z.string(),
  tags: z.array(z.string()).optional(),
  resourceIds: z.array(z.string()).optional(),
});

/* Project Validation */

export const projectSchema = z.object({
  name: z.string().min(2),
  description: z.string(),
  status: z.enum(["IDEA", "BUILDING", "SHIPPED", "PAUSED"]),
  liveUrl: z.string().url().optional(),
  repoUrl: z.string().url().optional(),
  tags: z.array(z.string()).optional(),
});

/* Resource Validation */

export const resourceSchema = z.object({
  title: z.string(),
  url: z.string().url(),
  category: z.enum([
    "ARTICLE",
    "VIDEO",
    "DOCS",
    "COURSE",
    "OTHER",
  ]),
  notes: z.string().optional(),
  tags: z.array(z.string()).optional(),
});