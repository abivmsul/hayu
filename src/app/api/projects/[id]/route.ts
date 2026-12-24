import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { isAuthenticated } from "@/lib/auth";

const projectPatchSchema = z.object({
  title: z.string().min(2).max(160).optional(),
  client: z.string().min(1).max(120).optional(),
  year: z.string().min(1).max(40).optional(),
  category: z.string().min(1).max(60).optional(),
  featured: z.boolean().optional(),
  published: z.boolean().optional(),
  summary: z.string().min(4).max(600).optional(),
  challenge: z.string().max(2000).optional(),
  approach: z.string().max(2000).optional(),
  outcome: z.string().max(2000).optional(),
  metric: z.string().max(40).optional(),
  metricLabel: z.string().max(120).optional(),
  role: z.string().max(140).optional(),
  impactPoints: z.array(z.string()).optional(),
  platforms: z.array(z.string()).optional(),
  deliverables: z.array(z.string()).optional(),
  tools: z.array(z.string()).optional(),
  image: z.string().min(1).optional(),
  imageAlt: z.string().max(240).optional(),
  accent: z.string().max(20).optional(),
  sortOrder: z.number().int().optional(),
});

export async function GET(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const project = await prisma.project.findUnique({
    where: { id },
    include: { media: true },
  });
  if (!project) {
    return NextResponse.json({ error: "Project not found" }, { status: 404 });
  }
  return NextResponse.json(project);
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { id } = await context.params;
  try {
    const body = await request.json();
    const parsed = projectPatchSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid update payload", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const updated = await prisma.project.update({
      where: { id },
      data: parsed.data,
      include: {
        media: {
          orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
        },
      },
    });
    return NextResponse.json(updated);
  } catch (err) {
    console.error("PATCH /api/projects/[id] error:", err);
    return NextResponse.json(
      { error: "Failed to update project." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { id } = await context.params;
  try {
    await prisma.project.delete({ where: { id } });
    return NextResponse.json({ deleted: true });
  } catch (err) {
    console.error("DELETE /api/projects/[id] error:", err);
    return NextResponse.json(
      { error: "Failed to delete project." },
      { status: 500 }
    );
  }
}
