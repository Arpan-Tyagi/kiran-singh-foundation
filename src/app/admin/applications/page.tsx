import React from "react";
import { fetchSupportApplications } from "@/lib/supabase";
import ApplicationsDeskClient from "@/components/admin/ApplicationsDeskClient";

import { requireAdminServerSession } from "@/lib/admin-auth";

export const revalidate = 0;

export default async function AdminApplicationsPage() {
  await requireAdminServerSession();
  const applications = await fetchSupportApplications();

  return <ApplicationsDeskClient initialApplications={applications} />;
}
