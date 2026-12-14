// Cloudflare D1 Edge Database Adapter for Kiran Singh Foundation
// Uses @opennextjs/cloudflare getCloudflareContext when running on Cloudflare Workers.

export interface D1PreparedStatementLike {
  bind(...values: unknown[]): D1PreparedStatementLike;
  all<T = Record<string, unknown>>(): Promise<{ results?: T[]; success: boolean }>;
  first<T = Record<string, unknown>>(): Promise<T | null>;
  run(): Promise<{ success: boolean }>;
}

export interface D1DatabaseLike {
  prepare(query: string): D1PreparedStatementLike;
}

export async function getCloudflareD1(): Promise<D1DatabaseLike | null> {
  try {
    const mod = await import("@opennextjs/cloudflare");
    if (typeof mod.getCloudflareContext === "function") {
      const ctx = await mod.getCloudflareContext({ async: true });
      const db = (ctx?.env as Record<string, unknown> | undefined)?.DB as D1DatabaseLike | undefined;
      if (db && typeof db.prepare === "function") {
        return db;
      }
    }
  } catch {
    // Outside Cloudflare Workers runtime (e.g., local next dev / node --test)
  }
  return null;
}

export interface DonationInvoiceRecord {
  id: string;
  receipt_number: string;
  donor_name: string;
  donor_pan: string;
  donor_email: string;
  donor_phone: string;
  donor_address: string;
  amount: number;
  transaction_id: string;
  wing_preference: string;
  financial_year: string;
  donation_date: string;
  verification_status: "pending_verification" | "verified" | "flagged";
  verified_by?: string | null;
  verified_at?: string | null;
  admin_notes?: string | null;
  created_at: string;
}

export async function d1InsertSupportApplication(app: {
  id: string;
  applicant_name: string;
  contact_email?: string | null;
  contact_phone: string;
  category: string;
  priority: string;
  status: string;
  subject: string;
  message_details: string;
  location_data?: string | null;
  created_at: string;
}): Promise<boolean> {
  const db = await getCloudflareD1();
  if (!db) return false;
  await db
    .prepare(
      `INSERT INTO support_applications
       (id, applicant_name, contact_email, contact_phone, category, priority, status, subject, message_details, location_data, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .bind(
      app.id,
      app.applicant_name,
      app.contact_email ?? null,
      app.contact_phone,
      app.category,
      app.priority,
      app.status,
      app.subject,
      app.message_details,
      app.location_data ?? null,
      app.created_at
    )
    .run();
  return true;
}

export async function d1FetchSupportApplications<T = Record<string, unknown>>(): Promise<T[] | null> {
  const db = await getCloudflareD1();
  if (!db) return null;
  const res = await db
    .prepare(`SELECT * FROM support_applications ORDER BY created_at DESC LIMIT 250`)
    .all<T>();
  return res.results ?? [];
}

export async function d1UpdateApplicationStatus(id: string, status: string): Promise<boolean> {
  const db = await getCloudflareD1();
  if (!db) return false;
  await db
    .prepare(`UPDATE support_applications SET status = ? WHERE id = ?`)
    .bind(status, id)
    .run();
  return true;
}

export async function d1InsertDonationInvoice(inv: DonationInvoiceRecord): Promise<boolean> {
  const db = await getCloudflareD1();
  if (!db) return false;
  await db
    .prepare(
      `INSERT INTO donation_invoices
       (id, receipt_number, donor_name, donor_pan, donor_email, donor_phone, donor_address, amount, transaction_id, wing_preference, financial_year, donation_date, verification_status, verified_by, verified_at, admin_notes, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .bind(
      inv.id,
      inv.receipt_number,
      inv.donor_name,
      inv.donor_pan,
      inv.donor_email,
      inv.donor_phone,
      inv.donor_address,
      inv.amount,
      inv.transaction_id,
      inv.wing_preference,
      inv.financial_year,
      inv.donation_date,
      inv.verification_status,
      inv.verified_by ?? null,
      inv.verified_at ?? null,
      inv.admin_notes ?? null,
      inv.created_at
    )
    .run();
  return true;
}

export async function d1FetchDonationInvoices(): Promise<DonationInvoiceRecord[] | null> {
  const db = await getCloudflareD1();
  if (!db) return null;
  const res = await db
    .prepare(`SELECT * FROM donation_invoices ORDER BY created_at DESC LIMIT 250`)
    .all<DonationInvoiceRecord>();
  return res.results ?? [];
}

export async function d1UpdateDonationInvoiceStatus(
  id: string,
  status: "pending_verification" | "verified" | "flagged",
  verifiedBy: string,
  adminNotes?: string
): Promise<boolean> {
  const db = await getCloudflareD1();
  if (!db) return false;
  const verifiedAt = status === "verified" ? new Date().toISOString() : null;
  await db
    .prepare(
      `UPDATE donation_invoices
       SET verification_status = ?, verified_by = ?, verified_at = ?, admin_notes = ?
       WHERE id = ?`
    )
    .bind(status, verifiedBy, verifiedAt, adminNotes ?? null, id)
    .run();
  return true;
}

export interface D1BlogRow {
  id: string;
  slug: string;
  title: string;
  summary: string;
  content_markdown: string;
  author_name: string;
  cover_image_url: string;
  is_ai_drafted: number;
  is_published: number;
  published_at: string;
  category?: string | null;
  badge?: string | null;
  read_time?: string | null;
  seo_title?: string | null;
  seo_description?: string | null;
}

export async function d1InsertBlogPost(post: D1BlogRow): Promise<boolean> {
  const db = await getCloudflareD1();
  if (!db) return false;
  await db
    .prepare(
      `INSERT INTO blog_posts
       (id, slug, title, summary, content_markdown, author_name, cover_image_url, is_ai_drafted, is_published, published_at, category, badge, read_time, seo_title, seo_description)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .bind(
      post.id,
      post.slug,
      post.title,
      post.summary,
      post.content_markdown,
      post.author_name,
      post.cover_image_url,
      post.is_ai_drafted ? 1 : 0,
      post.is_published ? 1 : 0,
      post.published_at,
      post.category ?? "editorial_dispatch",
      post.badge ?? null,
      post.read_time ?? null,
      post.seo_title ?? null,
      post.seo_description ?? null
    )
    .run();
  return true;
}

export async function d1FetchBlogPosts(includeUnpublished = false): Promise<D1BlogRow[] | null> {
  const db = await getCloudflareD1();
  if (!db) return null;
  const sql = includeUnpublished
    ? `SELECT * FROM blog_posts ORDER BY published_at DESC`
    : `SELECT * FROM blog_posts WHERE is_published = 1 ORDER BY published_at DESC`;
  const res = await db.prepare(sql).all<D1BlogRow>();
  return res.results ?? [];
}

export async function d1FetchBlogPostBySlug(slug: string): Promise<D1BlogRow | null> {
  const db = await getCloudflareD1();
  if (!db) return null;
  return await db
    .prepare(`SELECT * FROM blog_posts WHERE slug = ? AND is_published = 1 LIMIT 1`)
    .bind(slug)
    .first<D1BlogRow>();
}
