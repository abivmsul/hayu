import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { isAuthenticated } from "@/lib/auth";

const publicLink = z.union([z.literal(""), z.string().max(2048).url().regex(/^https:\/\//i)]).optional();

const profilePatchSchema = z.object({
  name: z.string().min(1).max(120).optional(),
  role: z.string().min(1).max(160).optional(),
  tagline: z.string().min(1).max(240).optional(),
  location: z.string().min(1).max(120).optional(),
  phone: z.string().min(4).max(40).optional(),
  phoneDisplay: z.string().min(4).max(40).optional(),
  secondAddress: z.string().trim().max(160).optional(),
  contactEmail: z.union([z.literal(""),z.string().email().max(254)]).optional(),
  whatsappUrl: publicLink,
  linkedinUrl: publicLink,
  instagramUrl: publicLink,
  facebookUrl: publicLink,
  tiktokUrl: publicLink,
  youtubeUrl: publicLink,
  xUrl: publicLink,
  behanceUrl: publicLink,
  websiteUrl: publicLink,
  linkedinLabel: z.string().min(1).max(120).optional(),
  availability: z.string().min(1).max(120).optional(),
  heroLead: z.string().min(1).max(500).optional(),
  about: z.string().min(1).max(1500).optional(),
  targetRoles: z.array(z.string().min(1)).optional(),
});

export async function GET() {
  const profile = await prisma.profile.findUnique({ where: { id: "default" } });
  return NextResponse.json(profile);
}

export async function PATCH(request: Request) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await request.json();
    const parsed = profilePatchSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid profile data", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const updated = await prisma.profile.update({
      where: { id: "default" },
      data: parsed.data,
    });
    return NextResponse.json(updated);
  } catch (err) {
    console.error("PATCH /api/profile error:", err);
    return NextResponse.json(
      { error: "Failed to update profile." },
      { status: 500 }
    );
  }
}
