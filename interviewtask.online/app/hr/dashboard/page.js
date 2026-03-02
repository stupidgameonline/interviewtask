import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import HrDashboardClient from "@/components/HrDashboardClient";

export const dynamic = "force-dynamic";

export default async function HrDashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/hr/login");
  }

  if (session.user?.role === "intern") {
    redirect("/interview");
  }

  if (session.user?.role !== "hr") {
    redirect("/hr/login");
  }

  return <HrDashboardClient />;
}
