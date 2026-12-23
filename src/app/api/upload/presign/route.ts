import { NextResponse } from "next/server";
import { z } from "zod";
import { isAuthenticated } from "@/lib/auth";
import {
  classifyFileType,
  createObjectKey,
  createPresignedUpload,
} from "@/lib/storage";

const presignSchema = z.object({
  filename: z.string().min(1).max(200),
  contentType: z.string().min(1).max(120),
});

export async function POST(request: Request) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = presignSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "filename and contentType are required." },
        { status: 400 }
      );
    }

    const fileType = classifyFileType(parsed.data.contentType);
    const key = createObjectKey(fileType, parsed.data.filename);
    const { uploadUrl, publicUrl } = await createPresignedUpload({
      key,
      contentType: parsed.data.contentType,
    });

    return NextResponse.json({
      uploadUrl,
      publicUrl,
      key,
      fileType,
    });
  } catch (err) {
    console.error("POST /api/upload/presign error:", err);
    return NextResponse.json(
      { error: "Failed to prepare upload URL." },
      { status: 500 }
    );
  }
}
