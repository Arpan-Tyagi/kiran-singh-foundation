import React from "react";
import { fetchAllEventsAdmin } from "@/lib/supabase";
import EventsDeskClient from "@/components/admin/EventsDeskClient";

import { requireAdminServerSession } from "@/lib/admin-auth";

export const revalidate = 0;

export default async function AdminEventsPage() {
  await requireAdminServerSession();
  const events = await fetchAllEventsAdmin();

  return <EventsDeskClient initialEvents={events} />;
}
