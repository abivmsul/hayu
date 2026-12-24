import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { isAuthenticated } from "@/lib/auth";

export const dynamic = "force-dynamic";

const mediaCreateSchema = z.object({
  title: z.string().min(1).max(160),
  caption: z.string().max(600).optional().default(""),
  fileType: z.enum(["IMAGE", "VIDEO", "DOCUMENT"]),
  category: z.string().min(1).max(60),
  bucketKey: z.string().nullable().optional(),
  url: z.string().min(1).refine(value => /^(https?:\/\/|\/[^/\\])/i.test(value)),
  mimeType: z.string().min(1).max(120),
  sizeBytes: z.number().int().min(0).optional().default(0),
  featured: z.boolean().optional().default(false),
  projectId: z.string().nullable().optional(),
});

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const fileType = searchParams.get("fileType") || undefined;
  const category = searchParams.get("category") || undefined;

  const media = await prisma.mediaAsset.findMany({
    where: {
      ...(fileType && fileType !== "ALL" ? { fileType } : {}),
      ...(category && category !== "All" ? { category } : {}),
    },
    orderBy: [{ featured: "desc" }, { sortOrder: "asc" }, { createdAt: "desc" }],
    include: { project: { select: { title: true } } },
  });
  return NextResponse.json(media);
}

export async function POST(request: Request) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await request.json();
    const parsed = mediaCreateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid media payload", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const asset = await prisma.mediaAsset.create({
      data: {
        title: parsed.data.title,
        caption: parsed.data.caption,
        fileType: parsed.data.fileType,
        category: parsed.data.category,
        bucketKey: parsed.data.bucketKey ?? null,
        url: parsed.data.url,
        mimeType: parsed.data.mimeType,
        sizeBytes: parsed.data.sizeBytes,
        featured: parsed.data.featured,
        projectId: parsed.data.projectId || null,
      },
      include: { project: { select: { title: true } } },
    });
    return NextResponse.json(asset, { status: 201 });
  } catch (err) {
    console.error("POST /api/media error:", err);
    return NextResponse.json(
      { error: "Failed to save media record." },
      { status: 500 }
    );
  }
}
