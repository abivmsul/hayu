import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { isAuthenticated } from "@/lib/auth";

export const dynamic = "force-dynamic";

const projectCreateSchema = z.object({
  title: z.string().min(2).max(160),
  client: z.string().min(1).max(120),
  year: z.string().min(1).max(40),
  category: z.string().min(1).max(60),
  featured: z.boolean().optional().default(false),
  published: z.boolean().optional().default(true),
  summary: z.string().min(4).max(600),
  challenge: z.string().optional().default(""),
  approach: z.string().optional().default(""),
  outcome: z.string().optional().default(""),
  metric: z.string().max(40).optional().default(""),
  metricLabel: z.string().max(120).optional().default(""),
  role: z.string().max(140).optional().default(""),
  impactPoints: z.array(z.string()).optional().default([]),
  platforms: z.array(z.string()).optional().default([]),
  deliverables: z.array(z.string()).optional().default([]),
  tools: z.array(z.string()).optional().default([]),
  image: z.string().min(1),
  imageAlt: z.string().optional().default(""),
  accent: z.string().optional().default("#E84D2E"),
});

function toSlug(title: string): string {
  const base = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 50);
  return `${base || "project"}-${Date.now().toString(36)}`;
}

export async function GET() {
  const authed = await isAuthenticated();
  const projects = await prisma.project.findMany({
    where: authed ? undefined : { published: true },
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
    include: { media: { orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }] } },
  });
  return NextResponse.json(projects);
}

export async function POST(request: Request) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await request.json();
    const parsed = projectCreateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid project payload", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const count = await prisma.project.count();
    const nextIndex = String(count + 1).padStart(2, "0");
    const created = await prisma.project.create({
      data: {
        slug: toSlug(parsed.data.title),
        index: nextIndex,
        title: parsed.data.title,
        client: parsed.data.client,
        year: parsed.data.year,
        category: parsed.data.category,
        featured: parsed.data.featured,
        published: parsed.data.published,
        summary: parsed.data.summary,
        challenge: parsed.data.challenge || parsed.data.summary,
        approach: parsed.data.approach || "Planned and executed with brand consistency.",
        outcome: parsed.data.outcome || "Delivered ready for multi-platform publishing.",
        metric: parsed.data.metric,
        metricLabel: parsed.data.metricLabel,
        role: parsed.data.role,
        impactPoints: parsed.data.impactPoints,
        platforms: parsed.data.platforms,
        deliverables: parsed.data.deliverables,
        tools: parsed.data.tools,
        image: parsed.data.image,
        imageAlt: parsed.data.imageAlt || parsed.data.title,
        accent: parsed.data.accent,
        sortOrder: count,
      },
    });
    return NextResponse.json(created, { status: 201 });
  } catch (err) {
    console.error("POST /api/projects error:", err);
    return NextResponse.json(
      { error: "Failed to create project." },
      { status: 500 }
    );
  }
}
