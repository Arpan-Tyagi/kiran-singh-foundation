import React from "react";
import { fetchDonationInvoicesAdmin } from "@/lib/supabase";
import DonationsDeskClient from "@/components/admin/DonationsDeskClient";

import { requireAdminServerSession } from "@/lib/admin-auth";

export const revalidate = 0;

export default async function AdminDonationsPage() {
  await requireAdminServerSession();
  const invoices = await fetchDonationInvoicesAdmin();

  return <DonationsDeskClient initialInvoices={invoices} />;
}
