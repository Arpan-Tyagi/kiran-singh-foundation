import React from "react";
import { fetchDogs } from "@/lib/supabase";
import DogsDeskClient from "@/components/admin/DogsDeskClient";

import { requireAdminServerSession } from "@/lib/admin-auth";

export const revalidate = 0;

export default async function AdminDogsPage() {
  await requireAdminServerSession();
  const dogs = await fetchDogs();

  return <DogsDeskClient dogs={dogs} />;
}
