import React from "react";
import { fetchAnnouncementsAndAds } from "@/lib/supabase";
import AnnouncementsDeskClient from "@/components/admin/AnnouncementsDeskClient";

import { requireAdminServerSession } from "@/lib/admin-auth";

export const revalidate = 0;

export default async function AdminAnnouncementsPage() {
  await requireAdminServerSession();
  const items = await fetchAnnouncementsAndAds(false);

  return <AnnouncementsDeskClient initialItems={items} />;
}
