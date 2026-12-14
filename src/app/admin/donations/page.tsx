import React from "react";
import { fetchDonationInvoicesAdmin } from "@/lib/supabase";
import DonationsDeskClient from "@/components/admin/DonationsDeskClient";

export const revalidate = 0;

export default async function AdminDonationsPage() {
  const invoices = await fetchDonationInvoicesAdmin();

  return <DonationsDeskClient initialInvoices={invoices} />;
}
