import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isAuthenticated } from "@/lib/auth";
import {
  classifyFileType,
  createObjectKey,
  uploadObjectBuffer,
} from "@/lib/storage";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_UPLOAD_BYTES = 50 * 1024 * 1024; // 50 MB server upload limit

export async function POST(request: Request) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");
    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "Please attach a file to upload." },
        { status: 400 }
      );
    }

    if (file.size === 0) {
      return NextResponse.json(
        { error: "Uploaded file is empty." },
        { status: 400 }
      );
    }

    if (file.size > MAX_UPLOAD_BYTES) {
      return NextResponse.json(
        {
          error:
            "File exceeds 50 MB server upload limit. Use direct presigned upload for large videos.",
        },
        { status: 413 }
      );
    }

    const mimeType = file.type || "application/octet-stream";
    const fileType = classifyFileType(mimeType);
    const titleRaw = String(formData.get("title") || "").trim();
    const defaultTitle = file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ");
    const title = titleRaw || defaultTitle || "Untitled Asset";
    const caption = String(formData.get("caption") || "").trim();
    const category =
      String(formData.get("category") || "").trim() ||
      (fileType === "VIDEO" ? "Video" : fileType === "IMAGE" ? "Graphics" : "Print");
    const projectIdRaw = String(formData.get("projectId") || "").trim();
    const projectId = projectIdRaw || null;
    const featured = String(formData.get("featured") || "") === "true";

    const buffer = Buffer.from(await file.arrayBuffer());
    const key = createObjectKey(fileType, file.name);
    const publicUrl = await uploadObjectBuffer({
      key,
      body: buffer,
      contentType: mimeType,
    });

    const asset = await prisma.mediaAsset.create({
      data: {
        title,
        caption,
        fileType,
        category,
        bucketKey: key,
        url: publicUrl,
        mimeType,
        sizeBytes: file.size,
        featured,
        projectId,
      },
      include: { project: { select: { title: true } } },
    });

    return NextResponse.json(asset, { status: 201 });
  } catch (err) {
    console.error("POST /api/upload error:", err);
    return NextResponse.json(
      { error: "Failed to upload file to Neon Object Storage." },
      { status: 500 }
    );
  }
}
