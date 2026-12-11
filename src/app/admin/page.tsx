import { Suspense } from "react";
import { redirect } from "next/navigation";
import AdminDashboard from "@/components/admin/AdminDashboard";
import { hasAdminSession } from "@/lib/auth";

export const metadata = {
  title: "Admin dashboard | Yash Digital",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F5F6F8]" />}>
      <AdminPageContent />
    </Suspense>
  );
}

async function AdminPageContent() {
  if (!(await hasAdminSession())) redirect("/admin/login");
  return <AdminDashboard />;
}
