import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { isAuthenticated } from "@/lib/auth";

const expPatchSchema = z.object({
  domain: z.string().min(1).max(60).optional(),
  role: z.string().min(2).max(160).optional(),
  company: z.string().min(1).max(140).optional(),
  employmentType: z.string().min(1).max(80).optional(),
  mode: z.string().min(1).max(80).optional(),
  period: z.string().min(1).max(80).optional(),
  current: z.boolean().optional(),
  keyResult: z.string().max(300).optional(),
  summary: z.string().min(4).max(800).optional(),
  highlights: z.array(z.string()).optional(),
  tags: z.array(z.string()).optional(),
  sortOrder: z.number().int().optional(),
});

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
    const parsed = expPatchSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid experience update", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const updated = await prisma.experience.update({
      where: { id },
      data: parsed.data,
    });
    return NextResponse.json(updated);
  } catch (err) {
    console.error("PATCH /api/experience/[id] error:", err);
    return NextResponse.json(
      { error: "Failed to update experience item." },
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
    await prisma.experience.delete({ where: { id } });
    return NextResponse.json({ deleted: true });
  } catch (err) {
    console.error("DELETE /api/experience/[id] error:", err);
    return NextResponse.json(
      { error: "Failed to delete experience item." },
      { status: 500 }
    );
  }
}
