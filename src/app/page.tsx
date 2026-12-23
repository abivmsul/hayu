import { PortfolioShell } from "@/components/PortfolioShell";
import { getPortfolioData } from "@/lib/portfolio-db";

export const dynamic = "force-dynamic";

export default async function Home() {
  const data = await getPortfolioData();
  return <PortfolioShell data={data} />;
}
