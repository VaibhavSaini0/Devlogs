import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { resourceSchema } from "@/lib/validations";

export async function GET() {
  const resources = await prisma.resource.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      tags: true,
      entry: true,
      project: true,
    },
  });

  return NextResponse.json(resources);
}

export async function POST(req: Request) {
  const body = await req.json();
  const validated = resourceSchema.parse(body);

  const resource = await prisma.resource.create({
    data: {
      title: validated.title,
      url: validated.url,
      category: validated.category,
      notes: validated.notes,
      userId: "demo-user",
      tags: validated.tags
        ? {
            connectOrCreate: validated.tags.map((tag) => ({
              where: { name: tag },
              create: { name: tag },
            })),
          }
        : undefined,
    },
    include: {
      tags: true,
    },
  });

  return NextResponse.json(resource);
}