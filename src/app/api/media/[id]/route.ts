import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { isAuthenticated } from "@/lib/auth";
import { deleteObjectByKey } from "@/lib/storage";

const mediaPatchSchema = z.object({
  title: z.string().min(1).max(160).optional(),
  caption: z.string().max(600).optional(),
  category: z.string().min(1).max(60).optional(),
  featured: z.boolean().optional(),
  projectId: z.string().nullable().optional(),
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
    const parsed = mediaPatchSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid update payload", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const updated = await prisma.mediaAsset.update({
      where: { id },
      data: parsed.data,
      include: { project: { select: { title: true } } },
    });
    return NextResponse.json(updated);
  } catch (err) {
    console.error("PATCH /api/media/[id] error:", err);
    return NextResponse.json(
      { error: "Failed to update media asset." },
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
    const existing = await prisma.mediaAsset.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json({ error: "Asset not found." }, { status: 404 });
    }

    if (existing.bucketKey) {
      try {
        await deleteObjectByKey(existing.bucketKey);
      } catch (storageErr) {
        console.warn("Storage delete warning (continuing DB delete):", storageErr);
      }
    }

    await prisma.mediaAsset.delete({ where: { id } });
    return NextResponse.json({ deleted: true });
  } catch (err) {
    console.error("DELETE /api/media/[id] error:", err);
    return NextResponse.json(
      { error: "Failed to delete media asset." },
      { status: 500 }
    );
  }
}
