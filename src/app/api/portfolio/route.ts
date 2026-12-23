import { NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/auth";
import { getPortfolioData } from "@/lib/portfolio-db";

export const dynamic = "force-dynamic";

export async function GET() {
  const authed = await isAuthenticated();
  const data = await getPortfolioData({ includeUnpublished: authed });
  return NextResponse.json(data);
}
