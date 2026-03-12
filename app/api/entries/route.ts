import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { entrySchema } from "@/lib/validations";
import { z } from "zod";

export async function GET() {
  try {
    const entries = await prisma.entry.findMany({
      orderBy: { date: "desc" },
      include: {
        tags: true,
        resources: true,
        project: true,
      },
    });

    return NextResponse.json(entries);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to fetch entries" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const validated = entrySchema.parse(body);

    const entry = await prisma.entry.create({
      data: {
        title: validated.title,
        body: validated.body,
        date: new Date(validated.date),

        tags: validated.tags
          ? {
              connectOrCreate: validated.tags.map((tag) => ({
                where: { name: tag },
                create: { name: tag },
              })),
            }
          : undefined,

        resources: validated.resourceIds
          ? {
              connect: validated.resourceIds.map((id) => ({ id })),
            }
          : undefined,
      },
      include: {
        tags: true,
        resources: true,
        project: true,
      },
    });

    return NextResponse.json(entry, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.issues }, { status: 400 });
    }

    return NextResponse.json({ error: "Failed to create entry" }, { status: 500 });
  }
}