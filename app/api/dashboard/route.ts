import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET() {
  try {
    const totalEntries = await prisma.entry.count();
    const totalProjects = await prisma.project.count();
    const totalResources = await prisma.resource.count();

    const topTags = await prisma.tag.findMany({
      take: 5,
      orderBy: {
        entries: {
          _count: "desc",
        },
      },
      include: {
        _count: {
          select: { entries: true },
        },
      },
    });

    return NextResponse.json({
      totalEntries,
      totalProjects,
      totalResources,
      topTags,
    });
  } catch {
    return NextResponse.json({ error: "Failed to load dashboard" }, { status: 500 });
  }
}