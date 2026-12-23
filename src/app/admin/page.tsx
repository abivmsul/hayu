import { AdminStudio } from "@/components/AdminStudio";
import { isAdminPasswordConfigured, isAuthenticated } from "@/lib/auth";
import { getPortfolioData } from "@/lib/portfolio-db";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const configured = isAdminPasswordConfigured();
  const authenticated = await isAuthenticated();

  if (!authenticated) {
    return (
      <AdminStudio
        initialAuthenticated={false}
        passwordConfigured={configured}
        initialData={null}
        initialInquiries={[]}
      />
    );
  }

  const [data, inquiries] = await Promise.all([
    getPortfolioData({ includeUnpublished: true }),
    prisma.inquiry.findMany({ orderBy: { createdAt: "desc" } }),
  ]);

  return (
    <AdminStudio
      initialAuthenticated={true}
      passwordConfigured={configured}
      initialData={data}
      initialInquiries={inquiries.map((inq) => ({
        id: inq.id,
        name: inq.name,
        email: inq.email,
        projectType: inq.projectType,
        message: inq.message,
        status: inq.status,
        createdAt: inq.createdAt.toISOString(),
      }))}
    />
  );
}
