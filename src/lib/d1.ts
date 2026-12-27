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
  if (process.env.NEXT_PHASE === "phase-production-build") {
    return null;
  }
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

export async function d1UpdateBlogPost(
  slug: string,
  post: {
    title: string;
    summary: string;
    content_markdown: string;
    author_name: string;
    cover_image_url: string;
    category: string;
    badge: string | null;
    read_time: string | null;
    seo_title: string | null;
    seo_description: string | null;
  }
): Promise<boolean> {
  const db = await getCloudflareD1();
  if (!db) return false;
  await db
    .prepare(
      `UPDATE blog_posts
       SET title = ?, summary = ?, content_markdown = ?, author_name = ?, cover_image_url = ?,
           category = ?, badge = ?, read_time = ?, seo_title = ?, seo_description = ?
       WHERE slug = ?`
    )
    .bind(
      post.title,
      post.summary,
      post.content_markdown,
      post.author_name,
      post.cover_image_url,
      post.category,
      post.badge,
      post.read_time,
      post.seo_title,
      post.seo_description,
      slug
    )
    .run();
  return true;
}

export interface D1StudentRow {
  id: string;
  scholar_id: string;
  full_name: string;
  team_number: number;
  team_name: string;
  team_role: string;
  team_rank: number;
  photo_url?: string | null;
  academic_discipline: string;
  institution: string;
  cohort_year: number;
  internship_status: string;
  internship_term: string;
  internship_placement: string;
  attendance_rate: number;
  emergency_contact_phone: string;
  notes: string;
  is_deleted: number;
}

export async function d1FetchStudentsRoster(): Promise<D1StudentRow[] | null> {
  const db = await getCloudflareD1();
  if (!db) return null;
  const res = await db.prepare(`SELECT * FROM students_roster ORDER BY scholar_id ASC`).all<D1StudentRow>();
  return res.results ?? [];
}

export async function d1UpsertStudent(row: D1StudentRow): Promise<boolean> {
  const db = await getCloudflareD1();
  if (!db) return false;
  await db
    .prepare(
      `INSERT INTO students_roster
       (id, scholar_id, full_name, team_number, team_name, team_role, team_rank, photo_url, academic_discipline, institution, cohort_year, internship_status, internship_term, internship_placement, attendance_rate, emergency_contact_phone, notes, is_deleted, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))
       ON CONFLICT(scholar_id) DO UPDATE SET
         full_name=excluded.full_name,
         team_number=excluded.team_number,
         team_name=excluded.team_name,
         team_role=excluded.team_role,
         team_rank=excluded.team_rank,
         photo_url=excluded.photo_url,
         academic_discipline=excluded.academic_discipline,
         institution=excluded.institution,
         cohort_year=excluded.cohort_year,
         internship_status=excluded.internship_status,
         internship_term=excluded.internship_term,
         internship_placement=excluded.internship_placement,
         attendance_rate=excluded.attendance_rate,
         emergency_contact_phone=excluded.emergency_contact_phone,
         notes=excluded.notes,
         is_deleted=excluded.is_deleted,
         updated_at=datetime('now')`
    )
    .bind(
      row.id,
      row.scholar_id,
      row.full_name,
      row.team_number,
      row.team_name,
      row.team_role,
      row.team_rank,
      row.photo_url ?? null,
      row.academic_discipline,
      row.institution,
      row.cohort_year,
      row.internship_status,
      row.internship_term,
      row.internship_placement,
      row.attendance_rate,
      row.emergency_contact_phone,
      row.notes,
      row.is_deleted
    )
    .run();
  return true;
}

export interface D1DogRow {
  id: string;
  tag_number: string;
  name: string;
  breed_mix: string;
  estimated_age: string;
  gender: string;
  rescue_location: string;
  rescue_date: string;
  zone_identifier: string;
  is_vaccinated_rabies: number;
  rabies_vaccination_date: string;
  booster_due_date: string;
  is_sterilized: number;
  dietary_needs: string;
  medical_notes: string;
  photo_url: string;
  is_deleted: number;
}

export async function d1FetchDogsRoster(): Promise<D1DogRow[] | null> {
  const db = await getCloudflareD1();
  if (!db) return null;
  const res = await db.prepare(`SELECT * FROM dogs_roster ORDER BY tag_number ASC`).all<D1DogRow>();
  return res.results ?? [];
}

export async function d1UpsertDog(row: D1DogRow): Promise<boolean> {
  const db = await getCloudflareD1();
  if (!db) return false;
  await db
    .prepare(
      `INSERT INTO dogs_roster
       (id, tag_number, name, breed_mix, estimated_age, gender, rescue_location, rescue_date, zone_identifier, is_vaccinated_rabies, rabies_vaccination_date, booster_due_date, is_sterilized, dietary_needs, medical_notes, photo_url, is_deleted, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))
       ON CONFLICT(tag_number) DO UPDATE SET
         name=excluded.name,
         breed_mix=excluded.breed_mix,
         estimated_age=excluded.estimated_age,
         gender=excluded.gender,
         rescue_location=excluded.rescue_location,
         rescue_date=excluded.rescue_date,
         zone_identifier=excluded.zone_identifier,
         is_vaccinated_rabies=excluded.is_vaccinated_rabies,
         rabies_vaccination_date=excluded.rabies_vaccination_date,
         booster_due_date=excluded.booster_due_date,
         is_sterilized=excluded.is_sterilized,
         dietary_needs=excluded.dietary_needs,
         medical_notes=excluded.medical_notes,
         photo_url=excluded.photo_url,
         is_deleted=excluded.is_deleted,
         updated_at=datetime('now')`
    )
    .bind(
      row.id,
      row.tag_number,
      row.name,
      row.breed_mix,
      row.estimated_age,
      row.gender,
      row.rescue_location,
      row.rescue_date,
      row.zone_identifier,
      row.is_vaccinated_rabies,
      row.rabies_vaccination_date,
      row.booster_due_date,
      row.is_sterilized,
      row.dietary_needs,
      row.medical_notes,
      row.photo_url,
      row.is_deleted
    )
    .run();
  return true;
}

export interface AnnouncementAdRecord {
  id: string;
  kind: "announcement" | "ad";
  title: string;
  body: string;
  image_url?: string | null;
  cta_label?: string | null;
  cta_href?: string | null;
  is_published: boolean;
  created_at: string;
}

export async function d1FetchAnnouncementsAndAds(onlyPublished = false): Promise<AnnouncementAdRecord[] | null> {
  const db = await getCloudflareD1();
  if (!db) return null;
  const sql = onlyPublished
    ? `SELECT * FROM announcements_ads WHERE is_published = 1 ORDER BY created_at DESC`
    : `SELECT * FROM announcements_ads ORDER BY created_at DESC`;
  const res = await db
    .prepare(sql)
    .all<Omit<AnnouncementAdRecord, "is_published"> & { is_published: number }>();
  return (res.results ?? []).map((r) => ({ ...r, is_published: Boolean(r.is_published) }));
}

export async function d1InsertAnnouncementOrAd(item: AnnouncementAdRecord): Promise<boolean> {
  const db = await getCloudflareD1();
  if (!db) return false;
  await db
    .prepare(
      `INSERT INTO announcements_ads (id, kind, title, body, image_url, cta_label, cta_href, is_published, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .bind(
      item.id,
      item.kind,
      item.title,
      item.body,
      item.image_url ?? null,
      item.cta_label ?? null,
      item.cta_href ?? null,
      item.is_published ? 1 : 0,
      item.created_at
    )
    .run();
  return true;
}

export async function d1ToggleAnnouncementOrAd(id: string, isPublished: boolean): Promise<boolean> {
  const db = await getCloudflareD1();
  if (!db) return false;
  await db
    .prepare(`UPDATE announcements_ads SET is_published = ? WHERE id = ?`)
    .bind(isPublished ? 1 : 0, id)
    .run();
  return true;
}

export async function d1DeleteAnnouncementOrAd(id: string): Promise<boolean> {
  const db = await getCloudflareD1();
  if (!db) return false;
  await db.prepare(`DELETE FROM announcements_ads WHERE id = ?`).bind(id).run();
  return true;
}
