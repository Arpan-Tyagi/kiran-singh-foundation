import React from "react";
import { fetchAnnouncementsAndAds } from "@/lib/supabase";
import AnnouncementsDeskClient from "@/components/admin/AnnouncementsDeskClient";

export const revalidate = 0;

export default async function AdminAnnouncementsPage() {
  const items = await fetchAnnouncementsAndAds(false);

  return <AnnouncementsDeskClient initialItems={items} />;
}
