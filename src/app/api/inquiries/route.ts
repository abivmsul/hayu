import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { isAuthenticated } from "@/lib/auth";

export const dynamic = "force-dynamic";

const inquiryCreateSchema = z.object({
  name: z.string().min(1, "Name is required.").max(120),
  email: z.string().max(160).optional().default(""),
  projectType: z.string().min(1).max(120),
  message: z.string().min(3, "Please share a brief note.").max(3000),
});

export async function GET() {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const inquiries = await prisma.inquiry.findMany({
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(inquiries);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = inquiryCreateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please enter your name and a brief message." },
        { status: 400 }
      );
    }

    const inquiry = await prisma.inquiry.create({
      data: {
        name: parsed.data.name.trim(),
        email: parsed.data.email.trim(),
        projectType: parsed.data.projectType.trim(),
        message: parsed.data.message.trim(),
      },
    });
    return NextResponse.json({ id: inquiry.id, saved: true }, { status: 201 });
  } catch (err) {
    console.error("POST /api/inquiries error:", err);
    return NextResponse.json(
      { error: "Could not save inquiry right now." },
      { status: 500 }
    );
  }
}
