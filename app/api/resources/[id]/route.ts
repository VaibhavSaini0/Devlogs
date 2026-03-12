import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { resourceSchema } from "@/lib/validations";

export async function GET(
  _: Request,
  { params }: { params: { id: string } }
) {
  try {
    const resource = await prisma.resource.findUnique({
      where: { id: params.id },
      include: {
        tags: true,
        entry: true,
        project: true,
      },
    });

    if (!resource) {
      return NextResponse.json(
        { error: "Resource not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(resource);
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch resource" },
      { status: 500 }
    );
  }
}

export async function PUT(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const body = await req.json();
    const validated = resourceSchema.parse(body);

    const resource = await prisma.resource.update({
      where: { id: params.id },
      data: {
        title: validated.title,
        url: validated.url,
        category: validated.category,
        notes: validated.notes,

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
        entry: true,
        project: true,
      },
    });

    return NextResponse.json(resource);
  } catch {
    return NextResponse.json(
      { error: "Failed to update resource" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _: Request,
  { params }: { params: { id: string } }
) {
  try {
    await prisma.resource.delete({
      where: { id: params.id },
    });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Failed to delete resource" },
      { status: 500 }
    );
  }
}