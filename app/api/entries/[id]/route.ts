import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { entrySchema } from "@/lib/validations";
import { z } from "zod";

export async function GET(_: Request, { params }: { params: { id: string } }) {
  try {
    const entry = await prisma.entry.findUnique({
      where: { id: params.id },
      include: {
        tags: true,
        resources: true,
        project: true,
      },
    });

    if (!entry) {
      return NextResponse.json({ error: "Entry not found" }, { status: 404 });
    }

    return NextResponse.json(entry);
  } catch {
    return NextResponse.json({ error: "Failed to fetch entry" }, { status: 500 });
  }
}

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  try {
    const body = await req.json();
    const validated = entrySchema.parse(body);

    const entry = await prisma.entry.update({
      where: { id: params.id },
      data: {
        title: validated.title,
        body: validated.body,
        date: new Date(validated.date),

        tags: validated.tags
          ? {
              set: [],
              connectOrCreate: validated.tags.map((tag) => ({
                where: { name: tag },
                create: { name: tag },
              })),
            }
          : undefined,
      },
      include: {
        tags: true,
        resources: true,
        project: true,
      },
    });

    return NextResponse.json(entry);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.issues }, { status: 400 });
    }

    return NextResponse.json({ error: "Failed to update entry" }, { status: 500 });
  }
}

export async function DELETE(_: Request, { params }: { params: { id: string } }) {
  try {
    await prisma.entry.delete({
      where: { id: params.id },
    });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Failed to delete entry" }, { status: 500 });
  }
}