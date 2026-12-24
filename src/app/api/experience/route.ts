import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { isAuthenticated } from "@/lib/auth";

export const dynamic = "force-dynamic";

const expCreateSchema = z.object({
  domain: z.string().min(1).max(60),
  role: z.string().min(2).max(160),
  company: z.string().min(1).max(140),
  employmentType: z.string().min(1).max(80),
  mode: z.string().min(1).max(80),
  period: z.string().min(1).max(80),
  current: z.boolean().optional().default(false),
  keyResult: z.string().max(300).optional().default(""),
  summary: z.string().min(4).max(800),
  highlights: z.array(z.string()).optional().default([]),
  tags: z.array(z.string()).optional().default([]),
});

export async function GET() {
  const rows = await prisma.experience.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
  });
  return NextResponse.json(rows);
}

export async function POST(request: Request) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await request.json();
    const parsed = expCreateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid experience payload", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const count = await prisma.experience.count();
    const slug = `${parsed.data.role
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 40)}-${Date.now().toString(36)}`;

    const created = await prisma.experience.create({
      data: {
        slug,
        index: String(count + 1).padStart(2, "0"),
        domain: parsed.data.domain,
        role: parsed.data.role,
        company: parsed.data.company,
        employmentType: parsed.data.employmentType,
        mode: parsed.data.mode,
        period: parsed.data.period,
        current: parsed.data.current,
        keyResult: parsed.data.keyResult,
        summary: parsed.data.summary,
        highlights: parsed.data.highlights,
        tags: parsed.data.tags,
        sortOrder: count,
      },
    });
    return NextResponse.json(created, { status: 201 });
  } catch (err) {
    console.error("POST /api/experience error:", err);
    return NextResponse.json(
      { error: "Failed to create experience item." },
      { status: 500 }
    );
  }
}
