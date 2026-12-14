import React from "react";
import { fetchAllBlogPostsAdmin } from "@/lib/supabase";
import BlogsDeskClient from "@/components/admin/BlogsDeskClient";

import { requireAdminServerSession } from "@/lib/admin-auth";

export const revalidate = 0;

export default async function AdminBlogsPage() {
  await requireAdminServerSession();
  const blogs = await fetchAllBlogPostsAdmin();

  return <BlogsDeskClient initialBlogs={blogs} />;
}
