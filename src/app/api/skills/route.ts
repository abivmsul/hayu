import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { isAuthenticated } from "@/lib/auth";

export const dynamic = "force-dynamic";

const skillCreateSchema = z.object({
  name: z.string().min(1).max(80),
  category: z.string().min(1).max(60),
});

export async function GET() {
  const skills = await prisma.skill.findMany({
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
  });
  return NextResponse.json(skills);
}

export async function POST(request: Request) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await request.json();
    const parsed = skillCreateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Name and category are required." },
        { status: 400 }
      );
    }

    const count = await prisma.skill.count();
    const skill = await prisma.skill.create({
      data: {
        name: parsed.data.name.trim(),
        category: parsed.data.category,
        sortOrder: count,
      },
    });
    return NextResponse.json(skill, { status: 201 });
  } catch (err) {
    console.error("POST /api/skills error:", err);
    return NextResponse.json(
      { error: "Skill already exists or could not be saved." },
      { status: 409 }
    );
  }
}
