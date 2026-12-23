import { NextResponse } from "next/server";
import { z } from "zod";
import {
  createSessionToken,
  isAdminPasswordConfigured,
  SESSION_COOKIE_NAME,
  sessionCookieOptions,
  verifyAdminPassword,
} from "@/lib/auth";

const loginSchema = z.object({
  password: z.string().min(1),
});

export async function POST(request: Request) {
  if (!isAdminPasswordConfigured()) {
    return NextResponse.json(
      {
        error:
          "ADMIN_PASSWORD is not configured in .env.local (minimum 6 characters).",
      },
      { status: 503 }
    );
  }

  try {
    const body = await request.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Password is required." },
        { status: 400 }
      );
    }

    if (!verifyAdminPassword(parsed.data.password)) {
      return NextResponse.json(
        { error: "Incorrect studio password." },
        { status: 401 }
      );
    }

    const forwardedProto = request.headers.get("x-forwarded-proto");
    const isHttps =
      forwardedProto !== null
        ? forwardedProto.split(",")[0].trim() === "https"
        : request.url.startsWith("https://");

    const token = createSessionToken();
    const response = NextResponse.json({ authenticated: true });
    response.cookies.set(
      SESSION_COOKIE_NAME,
      token,
      sessionCookieOptions(isHttps)
    );
    return response;
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
