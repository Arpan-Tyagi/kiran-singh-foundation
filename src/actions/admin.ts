"use server";

import { cookies } from "next/headers";
import {
  createAnnouncementOrAdRecord,
  createBlogPostRecord,
  createEventRecord,
  deleteAnnouncementOrAdRecord,
  removeDogRosterRecord,
  removeStudentRosterRecord,
  toggleAnnouncementOrAdRecord,
  updateApplicationStatus,
  updateBlogPostRecord,
  updateDonationInvoiceStatusRecord,
  upsertDogRosterRecord,
  upsertStudentRosterRecord,
} from "@/lib/supabase";
import { BlogPost, RescuedDog, StudentScholar } from "@/lib/data/foundation-data";
import {
  ADMIN_SESSION_COOKIE,
  createSignedAdminToken,
  verifySignedAdminToken,
} from "@/lib/admin-auth";
import { revalidatePath } from "next/cache";

async function getAuthorizedAdminSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get("ksf-admin-session")?.value;
  return verifySignedAdminToken(token);
}

export async function createBlogPostAction(formData: {
  title: string;
  summary: string;
  contentMarkdown: string;
  authorName?: string;
  coverImageUrl?: string;
  isAiDrafted?: boolean;
  category?: BlogPost["category"];
  badge?: string;
  readTime?: string;
  seoTitle?: string;
  seoDescription?: string;
}) {
  const session = await getAuthorizedAdminSession();
  if (!session) {
    return { success: false, error: "Unauthorized" };
  }

  if (!formData.title?.trim() || !formData.contentMarkdown?.trim()) {
    return { success: false, error: "Title and Markdown body are required." };
  }

  const baseSlug =
    formData.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "dispatch";
  const slug = `${baseSlug}-${Date.now().toString().slice(-4)}`;

  const created = await createBlogPostRecord({
    slug,
    title: formData.title.trim(),
    summary: (formData.summary || formData.title).trim(),
    contentMarkdown: formData.contentMarkdown.trim(),
    authorName: formData.authorName?.trim() || "Foundation Directorate",
    coverImageUrl:
      formData.coverImageUrl?.trim() || "/images/dispatches/felid-ethology-archive.jpg",
    isAiDrafted: !!formData.isAiDrafted,
    publishedAt: new Date().toISOString(),
    isPublished: true,
    category: formData.category || "editorial_dispatch",
    badge: formData.badge?.trim() || undefined,
    readTime: formData.readTime?.trim() || "4 min read",
    seoTitle: formData.seoTitle?.trim() || undefined,
    seoDescription: formData.seoDescription?.trim() || undefined,
  });

  revalidatePath("/dispatches");
  revalidatePath("/blogs");
  revalidatePath(`/blogs/${created.slug}`);
  revalidatePath("/research");
  revalidatePath("/admin/blogs");
  revalidatePath("/");
  revalidatePath("/sitemap.xml");
  return { success: true, post: created };
}

export async function updateBlogPostAction(
  slug: string,
  formData: {
    title: string;
    summary: string;
    contentMarkdown: string;
    authorName?: string;
    coverImageUrl?: string;
    category?: BlogPost["category"];
    badge?: string;
    readTime?: string;
    seoTitle?: string;
    seoDescription?: string;
  }
) {
  const session = await getAuthorizedAdminSession();
  if (!session) {
    return { success: false, error: "Unauthorized" };
  }
  if (!slug?.trim() || !formData.title?.trim() || !formData.contentMarkdown?.trim()) {
    return { success: false, error: "Slug, title, and Markdown body are required." };
  }

  const updated = await updateBlogPostRecord(slug.trim(), {
    title: formData.title.trim(),
    summary: (formData.summary || formData.title).trim(),
    contentMarkdown: formData.contentMarkdown.trim(),
    authorName: formData.authorName?.trim() || "Foundation Directorate",
    coverImageUrl:
      formData.coverImageUrl?.trim() || "/images/dispatches/felid-ethology-archive.jpg",
    category: formData.category || "editorial_dispatch",
    badge: formData.badge?.trim() || undefined,
    readTime: formData.readTime?.trim() || "4 min read",
    seoTitle: formData.seoTitle?.trim() || undefined,
    seoDescription: formData.seoDescription?.trim() || undefined,
  });

  revalidatePath("/dispatches");
  revalidatePath("/blogs");
  revalidatePath(`/blogs/${slug.trim()}`);
  revalidatePath("/research");
  revalidatePath("/admin/blogs");
  revalidatePath("/");
  revalidatePath("/sitemap.xml");
  return { success: true, post: updated };
}

export async function createEventAction(formData: {
  title: string;
  category: "medical_camp" | "personality_workshop" | "community_drive" | "memorial_gathering";
  description: string;
  location: string;
  scheduledAt: string;
  capacity?: number;
}) {
  const session = await getAuthorizedAdminSession();
  if (!session) {
    return { success: false, error: "Unauthorized" };
  }

  const baseSlug =
    formData.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "event";
  const slug = `${baseSlug}-${Date.now().toString().slice(-4)}`;

  const whatsappRsvpLink = `https://wa.me/919670970750?text=${encodeURIComponent(
    `RSVP for ${formData.title}`
  )}`;

  const created = await createEventRecord({
    slug,
    title: formData.title,
    category: formData.category,
    description: formData.description,
    location: formData.location,
    scheduledAt: formData.scheduledAt,
    capacity: formData.capacity || 100,
    isPublished: true,
    whatsappRsvpLink,
  });

  revalidatePath("/events");
  revalidatePath("/admin/events");
  return { success: true, event: created };
}

export async function updateApplicationStatusAction(
  id: string,
  status: "pending" | "triaged" | "in_progress" | "resolved"
) {
  const session = await getAuthorizedAdminSession();
  if (!session) {
    return { success: false, error: "Unauthorized" };
  }

  const success = await updateApplicationStatus(id, status);
  revalidatePath("/admin/applications");
  return { success };
}

export async function verifyDonationInvoiceAction(
  id: string,
  status: "pending_verification" | "verified" | "flagged",
  adminNotes?: string
) {
  const session = await getAuthorizedAdminSession();
  if (!session) {
    return { success: false, error: "Unauthorized" };
  }

  const success = await updateDonationInvoiceStatusRecord(
    id,
    status,
    session.role,
    adminNotes?.trim()
  );
  revalidatePath("/admin/donations");
  return { success };
}

export async function upsertStudentAction(student: StudentScholar) {
  const session = await getAuthorizedAdminSession();
  if (!session) return { success: false, error: "Unauthorized" };
  if (!student.fullName?.trim() || !student.scholarId?.trim()) {
    return { success: false, error: "Scholar ID and Full Name are required." };
  }
  const saved = await upsertStudentRosterRecord(student);
  revalidatePath("/admin/students");
  revalidatePath("/wings/students");
  revalidatePath("/");
  return { success: true, student: saved };
}

export async function removeStudentAction(scholarId: string) {
  const session = await getAuthorizedAdminSession();
  if (!session) return { success: false, error: "Unauthorized" };
  await removeStudentRosterRecord(scholarId);
  revalidatePath("/admin/students");
  revalidatePath("/wings/students");
  revalidatePath("/");
  return { success: true };
}

export async function upsertDogAction(dog: RescuedDog) {
  const session = await getAuthorizedAdminSession();
  if (!session) return { success: false, error: "Unauthorized" };
  if (!dog.name?.trim() || !dog.tagNumber?.trim()) {
    return { success: false, error: "Tag Number and Dog Name are required." };
  }
  const saved = await upsertDogRosterRecord(dog);
  revalidatePath("/admin/dogs");
  revalidatePath("/wings/dogs");
  revalidatePath("/");
  return { success: true, dog: saved };
}

export async function removeDogAction(tagNumber: string) {
  const session = await getAuthorizedAdminSession();
  if (!session) return { success: false, error: "Unauthorized" };
  await removeDogRosterRecord(tagNumber);
  revalidatePath("/admin/dogs");
  revalidatePath("/wings/dogs");
  revalidatePath("/");
  return { success: true };
}

export async function createAnnouncementOrAdAction(input: {
  kind: "announcement" | "ad";
  title: string;
  body: string;
  image_url?: string | null;
  cta_label?: string | null;
  cta_href?: string | null;
  is_published: boolean;
}) {
  const session = await getAuthorizedAdminSession();
  if (!session) return { success: false, error: "Unauthorized" };
  if (!input.title?.trim() || !input.body?.trim()) {
    return { success: false, error: "Title and message body are required." };
  }
  const created = await createAnnouncementOrAdRecord({
    kind: input.kind,
    title: input.title.trim(),
    body: input.body.trim(),
    image_url: input.image_url?.trim() || null,
    cta_label: input.cta_label?.trim() || null,
    cta_href: input.cta_href?.trim() || null,
    is_published: input.is_published,
  });
  revalidatePath("/admin/announcements");
  revalidatePath("/");
  return { success: true, item: created };
}

export async function toggleAnnouncementOrAdAction(id: string, isPublished: boolean) {
  const session = await getAuthorizedAdminSession();
  if (!session) return { success: false, error: "Unauthorized" };
  await toggleAnnouncementOrAdRecord(id, isPublished);
  revalidatePath("/admin/announcements");
  revalidatePath("/");
  return { success: true };
}

export async function deleteAnnouncementOrAdAction(id: string) {
  const session = await getAuthorizedAdminSession();
  if (!session) return { success: false, error: "Unauthorized" };
  await deleteAnnouncementOrAdRecord(id);
  revalidatePath("/admin/announcements");
  revalidatePath("/");
  return { success: true };
}

function timingSafeStringEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let mismatch = 0;
  for (let i = 0; i < a.length; i++) {
    mismatch |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return mismatch === 0;
}

export async function authenticateDirectorateSession(
  secretOrPassphrase?: string,
  role: string = "super_admin",
  emailInput?: string
): Promise<{ success: boolean; error?: string }> {
  try {
    const validEmail = process.env.ADMIN_LOGIN_EMAIL?.trim().toLowerCase();
    const validSecret = process.env.ADMIN_PORTAL_SECRET?.trim();
    if (!validSecret || !validEmail) {
      return { success: false, error: "Directorate login credentials are not configured on this server." };
    }

    const providedEmail = (emailInput || "").trim().toLowerCase();
    const providedSecret = (secretOrPassphrase || "").trim();
    if (!providedEmail || !providedSecret) {
      return { success: false, error: "Email ID and authorization password are required." };
    }

    const emailOk = timingSafeStringEqual(providedEmail, validEmail);
    const secretOk = timingSafeStringEqual(providedSecret, validSecret);
    if (!emailOk || !secretOk) {
      return { success: false, error: "Invalid directorate email ID or authorization password." };
    }

    const signedToken = await createSignedAdminToken(role);
    const cookieStore = await cookies();
    cookieStore.set({
      name: ADMIN_SESSION_COOKIE,
      value: signedToken,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 86400,
    });
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error?.message || "Failed to establish directorate session." };
  }
}

export async function signOutDirectorateSession(): Promise<{ success: boolean }> {
  try {
    const cookieStore = await cookies();
    cookieStore.set({
      name: ADMIN_SESSION_COOKIE,
      value: "",
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 0,
    });
    return { success: true };
  } catch {
    return { success: false };
  }
}
