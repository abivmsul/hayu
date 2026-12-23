import { NextResponse } from "next/server";
import { isAdminPasswordConfigured, isAuthenticated } from "@/lib/auth";

export async function GET() {
  const [configured, authenticated] = await Promise.all([
    Promise.resolve(isAdminPasswordConfigured()),
    isAuthenticated(),
  ]);
  return NextResponse.json({ configured, authenticated });
}
