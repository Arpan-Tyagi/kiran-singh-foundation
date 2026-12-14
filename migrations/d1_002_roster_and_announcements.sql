-- Cloudflare D1 Schema Extension: Students, Dogs, Announcements & Ads
CREATE TABLE IF NOT EXISTS students_roster (
  id TEXT PRIMARY KEY,
  scholar_id TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  team_number INTEGER NOT NULL DEFAULT 1,
  team_name TEXT NOT NULL DEFAULT 'Team 1',
  team_role TEXT NOT NULL DEFAULT 'Member',
  team_rank INTEGER DEFAULT 1,
  photo_url TEXT,
  academic_discipline TEXT NOT NULL,
  institution TEXT NOT NULL,
  cohort_year INTEGER NOT NULL DEFAULT 2026,
  internship_status TEXT NOT NULL DEFAULT 'winter_intern',
  internship_term TEXT NOT NULL DEFAULT '2nd Winter Internship (2026-27)',
  internship_placement TEXT NOT NULL DEFAULT 'KSF Research Wing',
  attendance_rate REAL NOT NULL DEFAULT 100.0,
  emergency_contact_phone TEXT NOT NULL DEFAULT '+91 96709 70750',
  notes TEXT DEFAULT '',
  is_deleted INTEGER NOT NULL DEFAULT 0,
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS dogs_roster (
  id TEXT PRIMARY KEY,
  tag_number TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  breed_mix TEXT NOT NULL DEFAULT 'Indian Pariah Dog (Desi)',
  estimated_age TEXT NOT NULL DEFAULT '2 Years',
  gender TEXT NOT NULL DEFAULT 'Male',
  rescue_location TEXT NOT NULL DEFAULT 'Prayagraj',
  rescue_date TEXT NOT NULL DEFAULT '2026-01-01',
  zone_identifier TEXT NOT NULL DEFAULT 'Zone Beta - Main Pack Sanctuary',
  is_vaccinated_rabies INTEGER NOT NULL DEFAULT 1,
  rabies_vaccination_date TEXT NOT NULL DEFAULT '2026-01-15',
  booster_due_date TEXT NOT NULL DEFAULT '2027-01-15',
  is_sterilized INTEGER NOT NULL DEFAULT 1,
  dietary_needs TEXT NOT NULL DEFAULT 'Balanced kibble, boiled rice & protein',
  medical_notes TEXT DEFAULT '',
  photo_url TEXT NOT NULL DEFAULT '/images/dogs-wing.jpg',
  is_deleted INTEGER NOT NULL DEFAULT 0,
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS announcements_ads (
  id TEXT PRIMARY KEY,
  kind TEXT NOT NULL DEFAULT 'announcement',
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  image_url TEXT,
  cta_label TEXT,
  cta_href TEXT,
  is_published INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_announcements_published ON announcements_ads(is_published, created_at DESC);
