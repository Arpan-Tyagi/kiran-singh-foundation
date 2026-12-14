import React from "react";
import { fetchStudentsAdmin } from "@/lib/supabase";
import StudentsDeskClient from "@/components/admin/StudentsDeskClient";

import { requireAdminServerSession } from "@/lib/admin-auth";

export const revalidate = 0;

export default async function AdminStudentsPage() {
  await requireAdminServerSession();
  const scholars = await fetchStudentsAdmin();

  return <StudentsDeskClient scholars={scholars} />;
}
