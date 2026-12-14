-- Cloudflare D1 Schema for Kiran Singh Foundation (ksf-production-db)
CREATE TABLE IF NOT EXISTS support_applications (
  id TEXT PRIMARY KEY,
  applicant_name TEXT NOT NULL,
  contact_email TEXT,
  contact_phone TEXT NOT NULL,
  category TEXT NOT NULL,
  priority TEXT NOT NULL DEFAULT 'standard',
  status TEXT NOT NULL DEFAULT 'pending',
  subject TEXT NOT NULL,
  message_details TEXT NOT NULL,
  location_data TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_support_apps_category ON support_applications(category, created_at DESC);

CREATE TABLE IF NOT EXISTS donation_invoices (
  id TEXT PRIMARY KEY,
  receipt_number TEXT UNIQUE NOT NULL,
  donor_name TEXT NOT NULL,
  donor_pan TEXT NOT NULL,
  donor_email TEXT NOT NULL,
  donor_phone TEXT NOT NULL,
  donor_address TEXT NOT NULL,
  amount INTEGER NOT NULL,
  transaction_id TEXT NOT NULL,
  wing_preference TEXT NOT NULL,
  financial_year TEXT NOT NULL,
  donation_date TEXT NOT NULL,
  verification_status TEXT NOT NULL DEFAULT 'pending_verification',
  verified_by TEXT,
  verified_at TEXT,
  admin_notes TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_donation_invoices_status ON donation_invoices(verification_status, created_at DESC);

CREATE TABLE IF NOT EXISTS blog_posts (
  id TEXT PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  summary TEXT NOT NULL,
  content_markdown TEXT NOT NULL,
  author_name TEXT NOT NULL,
  cover_image_url TEXT NOT NULL,
  is_ai_drafted INTEGER NOT NULL DEFAULT 0,
  is_published INTEGER NOT NULL DEFAULT 1,
  published_at TEXT NOT NULL,
  category TEXT DEFAULT 'editorial_dispatch',
  badge TEXT,
  read_time TEXT,
  seo_title TEXT,
  seo_description TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_blog_posts_published ON blog_posts(is_published, published_at DESC);
