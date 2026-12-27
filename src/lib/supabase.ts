// Kiran Singh Foundation - Supabase Client & Data Access Layer
// Configured with Row Level Security (RLS) support, snake_case <-> camelCase mappers, and robust local fallback.

import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import {
  d1DeleteAnnouncementOrAd,
  d1FetchAnnouncementsAndAds,
  d1FetchBlogPostBySlug,
  d1FetchBlogPosts,
  d1FetchDogsRoster,
  d1FetchDonationInvoices,
  d1FetchStudentsRoster,
  d1FetchSupportApplications,
  d1InsertAnnouncementOrAd,
  d1InsertBlogPost,
  d1UpdateBlogPost,
  d1InsertDonationInvoice,
  d1InsertSupportApplication,
  d1ToggleAnnouncementOrAd,
  d1UpdateApplicationStatus,
  d1UpdateDonationInvoiceStatus,
  d1UpsertDog,
  d1UpsertStudent,
  type AnnouncementAdRecord,
  type D1BlogRow,
  type D1DogRow,
  type D1StudentRow,
  type DonationInvoiceRecord,
} from "./d1";
import {
  SCHOLARS_COHORT,
  RESCUED_DOGS_ROSTER,
  MEMORIAL_RECORDS,
  FOUNDATION_EVENTS,
  FOUNDATION_BLOGS,
  type StudentScholar,
  type RescuedDog,
  type MemorialRecord,
  type FoundationEvent,
  type BlogPost,
} from "./data/foundation-data";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export interface SupportApplication {
  id: string;
  applicant_name: string;
  contact_email: string | null;
  contact_phone: string;
  category: "volunteer_onboarding" | "student_application" | "emergency_distress";
  priority: "standard" | "urgent" | "critical_emergency";
  subject: string;
  message_details: string;
  location_data?: string;
  status: "pending" | "triaged" | "in_progress" | "resolved";
  created_at: string;
}

// In-memory stores for fallback and local execution
let memoryApplications: SupportApplication[] = [
  {
    id: "app-init-01",
    applicant_name: "Ramesh Krishnan",
    contact_email: "ramesh.k@example.com",
    contact_phone: "+91 98401 99882",
    category: "emergency_distress",
    priority: "critical_emergency",
    subject: "Injured Street Canine near Allahpur Overbridge",
    message_details: "Canine struck by two-wheeler, limping severely, deep laceration on right flank. Safe on side path.",
    location_data: "Allahpur Overbridge Pillar 12, Prayagraj",
    status: "triaged",
    created_at: new Date(Date.now() - 3600000 * 2).toISOString(),
  },
  {
    id: "app-init-02",
    applicant_name: "Dr. Shalini V.",
    contact_email: "shalini.vet@example.com",
    contact_phone: "+91 94440 12837",
    category: "volunteer_onboarding",
    priority: "standard",
    subject: "Volunteer Veterinary Surgical Support",
    message_details: "Certified small animal surgeon offering weekend pro bono sterilization and wound debridement sessions.",
    location_data: "Civil Lines, Prayagraj",
    status: "pending",
    created_at: new Date(Date.now() - 3600000 * 24).toISOString(),
  },
  {
    id: "app-init-03",
    applicant_name: "S. Priya",
    contact_email: "priya.stu@example.com",
    contact_phone: "+91 97909 33211",
    category: "student_application",
    priority: "urgent",
    subject: "Scholarship & Pro Bono Internship Application",
    message_details: "Second-year B.Sc. Biotechnology student seeking sponsorship and soft skills placement under the 40 scholars cohort.",
    location_data: "George Town, Prayagraj",
    status: "pending",
    created_at: new Date(Date.now() - 3600000 * 8).toISOString(),
  },
];

let memoryBlogs: BlogPost[] = [...FOUNDATION_BLOGS];
let memoryEvents: FoundationEvent[] = [...FOUNDATION_EVENTS];

export function getSupabaseClient(): SupabaseClient | null {
  if (
    !supabaseUrl ||
    !supabaseAnonKey ||
    supabaseUrl.includes("placeholder") ||
    supabaseAnonKey.includes("placeholder")
  ) {
    return null;
  }
  try {
    return createClient(supabaseUrl, supabaseAnonKey);
  } catch (err) {
    console.warn("Failed to create Supabase client:", err);
    return null;
  }
}

export function getSupabaseAdminClient(): SupabaseClient | null {
  if (
    !supabaseUrl ||
    supabaseUrl.includes("placeholder")
  ) {
    return null;
  }
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY || supabaseAnonKey;
  if (!serviceRoleKey || serviceRoleKey.includes("placeholder")) {
    return null;
  }
  try {
    return createClient(supabaseUrl, serviceRoleKey);
  } catch (err) {
    console.warn("Failed to create Supabase admin client:", err);
    return null;
  }
}

/**
 * DB Row <-> TypeScript Model Mappers
 * Resolves impedance mismatch between PostgreSQL snake_case and application camelCase models.
 */

function mapDbStudentToStudent(row: any): StudentScholar {
  const scholarId = row.scholar_id || row.scholarId;
  const canonical = SCHOLARS_COHORT.find((s) => s.scholarId === scholarId);
  return {
    id: row.id || canonical?.id || scholarId,
    scholarId,
    fullName: canonical?.fullName || row.full_name || row.fullName,
    teamNumber: row.team_number || row.teamNumber || canonical?.teamNumber,
    teamName: row.team_name || row.teamName || canonical?.teamName,
    teamRole: row.team_role || row.teamRole || canonical?.teamRole,
    teamRank: row.team_rank || row.teamRank || canonical?.teamRank,
    isVacant: row.is_vacant ?? row.isVacant ?? canonical?.isVacant,
    photoUrl: row.photo_url || row.photoUrl || canonical?.photoUrl,
    academicDiscipline: canonical?.academicDiscipline || row.academic_discipline || row.academicDiscipline,
    institution: canonical?.institution || row.institution,
    cohortYear: canonical?.cohortYear || row.cohort_year || row.cohortYear || 2026,
    softSkillsTrack: canonical?.softSkillsTrack || row.soft_skills_track || row.softSkillsTrack || [],
    internshipStatus: canonical?.internshipStatus || row.internship_status || row.internshipStatus || "upcoming",
    internshipTerm: canonical?.internshipTerm || row.internship_term || row.internshipTerm || "",
    internshipPlacement: canonical?.internshipPlacement || row.internship_placement || row.internshipPlacement || "",
    expensesAndStipendCovered: row.expenses_and_stipend_covered ?? row.expensesAndStipendCovered ?? true,
    attendanceRate: Number(row.attendance_rate || row.attendanceRate || canonical?.attendanceRate || 100),
    emergencyContactPhone: row.emergency_contact_phone || row.emergencyContactPhone || canonical?.emergencyContactPhone || "",
    notes: canonical?.notes || row.notes || "",
  };
}

function mapDbDogToDog(row: any): RescuedDog {
  const tagNumber = row.tag_number || row.tagNumber;
  const canonical = RESCUED_DOGS_ROSTER.find((d) => d.tagNumber === tagNumber);
  return {
    id: row.id || canonical?.id || tagNumber,
    tagNumber,
    name: canonical?.name || row.name,
    breedMix: canonical?.breedMix || row.breed_mix || row.breedMix || "Indian Pariah Dog (Desi)",
    estimatedAge: canonical?.estimatedAge || row.estimated_age || row.estimatedAge,
    gender: canonical?.gender || row.gender || "Male",
    rescueLocation: canonical?.rescueLocation || row.rescue_location || row.rescueLocation,
    rescueDate: canonical?.rescueDate || row.rescue_date || row.rescueDate,
    zoneIdentifier: canonical?.zoneIdentifier || row.zone_identifier || row.zoneIdentifier,
    isVaccinatedRabies: row.is_vaccinated_rabies ?? row.isVaccinatedRabies ?? canonical?.isVaccinatedRabies ?? true,
    rabiesVaccinationDate: canonical?.rabiesVaccinationDate || row.rabies_vaccination_date || row.rabiesVaccinationDate,
    boosterDueDate: canonical?.boosterDueDate || row.booster_due_date || row.boosterDueDate,
    isSterilized: row.is_sterilized ?? row.isSterilized ?? canonical?.isSterilized ?? true,
    dietaryNeeds: canonical?.dietaryNeeds || row.dietary_needs || row.dietaryNeeds,
    medicalNotes: canonical?.medicalNotes || row.medical_notes || row.medicalNotes || "",
    photoUrl: row.photo_url || row.photoUrl || canonical?.photoUrl || "/images/dogs/branto.jpg",
  };
}

function mapDbMemorialToMemorial(row: any): MemorialRecord {
  return {
    id: row.id,
    title: row.title,
    period: row.period,
    institution: row.institution,
    researchDiscipline: row.research_discipline || row.researchDiscipline,
    detailedNarrative: row.detailed_narrative || row.detailedNarrative,
    advisoryAlignment: row.advisory_alignment || row.advisoryAlignment,
    citations: row.citations || [],
    archivalDocumentRef: row.archival_document_ref || row.archivalDocumentRef,
    displayOrder: row.display_order ?? row.displayOrder ?? 1,
  };
}

function mapDbEventToEvent(row: any): FoundationEvent {
  const canonical = FOUNDATION_EVENTS.find((e) => e.slug === row.slug || e.id === row.id);
  return {
    id: row.id || canonical?.id,
    slug: row.slug || canonical?.slug,
    title: row.title || canonical?.title,
    category: row.category || canonical?.category || "personality_workshop",
    description: row.description || canonical?.description,
    location: row.location || canonical?.location,
    scheduledAt: row.scheduled_at || row.scheduledAt || canonical?.scheduledAt,
    capacity: row.capacity || canonical?.capacity || 100,
    isPublished: row.is_published ?? row.isPublished ?? canonical?.isPublished ?? true,
    whatsappRsvpLink: row.whatsapp_rsvp_link || row.whatsappRsvpLink || canonical?.whatsappRsvpLink || "",
    status: row.status || canonical?.status || (new Date(row.scheduled_at || row.scheduledAt || canonical?.scheduledAt) < new Date() ? "concluded" : "upcoming"),
    edition: row.edition || canonical?.edition,
    monthYear: row.month_year || canonical?.monthYear,
    syllabusCovered: row.syllabus_covered || canonical?.syllabusCovered || [],
    highlights: row.highlights || canonical?.highlights || [],
    keyAttendees: row.key_attendees || canonical?.keyAttendees || [],
    galleryImages: row.gallery_images || canonical?.galleryImages || [],
    certificateType: row.certificate_type || canonical?.certificateType,
    researchThemes: row.research_themes || canonical?.researchThemes || [],
    stipendDistributed: row.stipend_distributed ?? canonical?.stipendDistributed ?? true,
  };
}

function mapDbBlogPostToBlogPost(row: any): BlogPost {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    summary: row.summary,
    contentMarkdown: row.content_markdown || row.contentMarkdown,
    authorName: row.author_name || row.authorName || "Kiran Singh Foundation Directorate",
    coverImageUrl: row.cover_image_url || row.coverImageUrl || "/images/dispatches/felid-ethology-archive.jpg",
    isAiDrafted: row.is_ai_drafted ?? row.isAiDrafted ?? false,
    publishedAt: row.published_at || row.publishedAt || new Date().toISOString(),
    isPublished: row.is_published ?? row.isPublished ?? true,
    category: row.category,
    badge: row.badge,
    readTime: row.read_time || row.readTime,
    documentRef: row.document_ref || row.documentRef,
  };
}

/**
 * Data Access Functions with seamless Live DB + local fallback architecture.
 */

export async function fetchMemorialRecords(): Promise<MemorialRecord[]> {
  const client = getSupabaseClient();
  if (client) {
    try {
      const { data, error } = await client
        .from("memorial_records")
        .select("*")
        .order("display_order", { ascending: true });
      if (!error && data && data.length > 0) {
        return data.map(mapDbMemorialToMemorial);
      }
    } catch (e) {
      console.warn("fetchMemorialRecords db error:", e);
    }
  }
  return MEMORIAL_RECORDS;
}

let memoryStudentOverrides: D1StudentRow[] = [];
let memoryDogOverrides: D1DogRow[] = [];
let memoryAnnouncementsAds: AnnouncementAdRecord[] = [];

function mapD1Student(row: D1StudentRow): StudentScholar {
  return {
    id: row.id,
    scholarId: row.scholar_id,
    fullName: row.full_name,
    teamNumber: (row.team_number as 1 | 2 | 3 | 4) || 1,
    teamName: row.team_name,
    teamRole: (row.team_role as StudentScholar["teamRole"]) || "Member",
    teamRank: row.team_rank || 1,
    photoUrl: row.photo_url || undefined,
    academicDiscipline: row.academic_discipline,
    institution: row.institution,
    cohortYear: row.cohort_year,
    softSkillsTrack: ["Executive Communication", "Public Discourse", "Analytical Reasoning"],
    internshipStatus: (row.internship_status as StudentScholar["internshipStatus"]) || "winter_intern",
    internshipTerm: row.internship_term,
    internshipPlacement: row.internship_placement,
    expensesAndStipendCovered: true,
    attendanceRate: row.attendance_rate,
    emergencyContactPhone: row.emergency_contact_phone,
    notes: row.notes,
    isVacant: false,
  };
}

function mergeStudentsWithOverrides(base: StudentScholar[], overrides: D1StudentRow[]): StudentScholar[] {
  const byId = new Map<string, StudentScholar>();
  for (const s of base) byId.set(s.scholarId, s);
  for (const row of overrides) {
    if (row.is_deleted) {
      byId.delete(row.scholar_id);
    } else {
      byId.set(row.scholar_id, mapD1Student(row));
    }
  }
  return Array.from(byId.values());
}

function sanitizePublicStudent(s: StudentScholar): StudentScholar {
  return {
    ...s,
    emergencyContactPhone: "",
    notes: "",
  };
}

export async function fetchStudents(): Promise<StudentScholar[]> {
  let base = SCHOLARS_COHORT;
  const client = getSupabaseClient();
  if (client) {
    try {
      const { data, error } = await client
        .from("public_students")
        .select("*")
        .order("scholar_id", { ascending: true });
      if (!error && data && data.length > 0) {
        base = data.map(mapDbStudentToStudent);
      }
    } catch (e) {
      console.warn("fetchStudents db error:", e);
    }
  }
  try {
    const d1Rows = await d1FetchStudentsRoster();
    if (d1Rows !== null) {
      return mergeStudentsWithOverrides(base, d1Rows).map(sanitizePublicStudent);
    }
  } catch (e) {
    console.warn("D1 fetchStudents notice:", e);
  }
  return mergeStudentsWithOverrides(base, memoryStudentOverrides).map(sanitizePublicStudent);
}

export async function fetchStudentsAdmin(): Promise<StudentScholar[]> {
  let base = SCHOLARS_COHORT;
  const client = getSupabaseAdminClient() || getSupabaseClient();
  if (client) {
    try {
      const { data, error } = await client
        .from("students")
        .select("*")
        .order("scholar_id", { ascending: true });
      if (!error && data && data.length > 0) {
        base = data.map(mapDbStudentToStudent);
      }
    } catch (e) {
      console.warn("fetchStudentsAdmin db error:", e);
    }
  }
  try {
    const d1Rows = await d1FetchStudentsRoster();
    if (d1Rows !== null) {
      return mergeStudentsWithOverrides(base, d1Rows);
    }
  } catch (e) {
    console.warn("D1 fetchStudentsAdmin notice:", e);
  }
  return mergeStudentsWithOverrides(base, memoryStudentOverrides);
}

function mapD1Dog(row: D1DogRow): RescuedDog {
  return {
    id: row.id,
    tagNumber: row.tag_number,
    name: row.name,
    breedMix: row.breed_mix,
    estimatedAge: row.estimated_age,
    gender: (row.gender as "Male" | "Female") || "Male",
    rescueLocation: row.rescue_location,
    rescueDate: row.rescue_date,
    zoneIdentifier: row.zone_identifier as RescuedDog["zoneIdentifier"],
    isVaccinatedRabies: Boolean(row.is_vaccinated_rabies),
    rabiesVaccinationDate: row.rabies_vaccination_date,
    boosterDueDate: row.booster_due_date,
    isSterilized: Boolean(row.is_sterilized),
    dietaryNeeds: row.dietary_needs,
    medicalNotes: row.medical_notes,
    photoUrl: row.photo_url || "/images/dogs-wing.jpg",
  };
}

function mergeDogsWithOverrides(base: RescuedDog[], overrides: D1DogRow[]): RescuedDog[] {
  const byTag = new Map<string, RescuedDog>();
  for (const d of base) byTag.set(d.tagNumber, d);
  for (const row of overrides) {
    if (row.is_deleted) {
      byTag.delete(row.tag_number);
    } else {
      byTag.set(row.tag_number, mapD1Dog(row));
    }
  }
  return Array.from(byTag.values());
}

export async function fetchDogs(): Promise<RescuedDog[]> {
  let base = RESCUED_DOGS_ROSTER;
  const client = getSupabaseClient();
  if (client) {
    try {
      const { data, error } = await client
        .from("dogs")
        .select("*")
        .order("tag_number", { ascending: true });
      if (!error && data && data.length > 0) {
        base = data.map(mapDbDogToDog);
      }
    } catch (e) {
      console.warn("fetchDogs db error:", e);
    }
  }
  try {
    const d1Rows = await d1FetchDogsRoster();
    if (d1Rows !== null) {
      return mergeDogsWithOverrides(base, d1Rows);
    }
  } catch (e) {
    console.warn("D1 fetchDogs notice:", e);
  }
  return mergeDogsWithOverrides(base, memoryDogOverrides);
}

export async function upsertStudentRosterRecord(student: StudentScholar): Promise<StudentScholar> {
  const row: D1StudentRow = {
    id: student.id || `stu-${crypto.randomUUID()}`,
    scholar_id: student.scholarId,
    full_name: student.fullName,
    team_number: student.teamNumber || 1,
    team_name: student.teamName || `Team ${student.teamNumber || 1}`,
    team_role: student.teamRole || "Member",
    team_rank: student.teamRank || 1,
    photo_url: student.photoUrl || null,
    academic_discipline: student.academicDiscipline,
    institution: student.institution,
    cohort_year: student.cohortYear || 2026,
    internship_status: student.internshipStatus || "winter_intern",
    internship_term: student.internshipTerm || "2nd Winter Internship (2026-27)",
    internship_placement: student.internshipPlacement || "KSF Research Wing",
    attendance_rate: student.attendanceRate ?? 100,
    emergency_contact_phone: student.emergencyContactPhone || "+91 96709 70750",
    notes: student.notes || "",
    is_deleted: 0,
  };
  await d1UpsertStudent(row).catch((e) => console.warn("D1 upsertStudent notice:", e));
  const idx = memoryStudentOverrides.findIndex((s) => s.scholar_id === row.scholar_id);
  if (idx >= 0) memoryStudentOverrides[idx] = row;
  else memoryStudentOverrides.unshift(row);
  return mapD1Student(row);
}

export async function removeStudentRosterRecord(scholarId: string): Promise<boolean> {
  const row: D1StudentRow = {
    id: `stu-del-${scholarId}`,
    scholar_id: scholarId,
    full_name: "Removed",
    team_number: 1,
    team_name: "Team 1",
    team_role: "Member",
    team_rank: 1,
    photo_url: null,
    academic_discipline: "",
    institution: "",
    cohort_year: 2026,
    internship_status: "completed",
    internship_term: "",
    internship_placement: "",
    attendance_rate: 0,
    emergency_contact_phone: "",
    notes: "",
    is_deleted: 1,
  };
  await d1UpsertStudent(row).catch((e) => console.warn("D1 removeStudent notice:", e));
  const idx = memoryStudentOverrides.findIndex((s) => s.scholar_id === scholarId);
  if (idx >= 0) memoryStudentOverrides[idx] = row;
  else memoryStudentOverrides.unshift(row);
  return true;
}

export async function upsertDogRosterRecord(dog: RescuedDog): Promise<RescuedDog> {
  const row: D1DogRow = {
    id: dog.id || `dog-${crypto.randomUUID()}`,
    tag_number: dog.tagNumber,
    name: dog.name,
    breed_mix: dog.breedMix || "Indian Pariah Dog (Desi)",
    estimated_age: dog.estimatedAge || "2 Years",
    gender: dog.gender || "Male",
    rescue_location: dog.rescueLocation || "Prayagraj",
    rescue_date: dog.rescueDate || "2026-01-01",
    zone_identifier: dog.zoneIdentifier || "Zone Beta - Main Pack Sanctuary",
    is_vaccinated_rabies: dog.isVaccinatedRabies ? 1 : 0,
    rabies_vaccination_date: dog.rabiesVaccinationDate || "2026-01-15",
    booster_due_date: dog.boosterDueDate || "2027-01-15",
    is_sterilized: dog.isSterilized ? 1 : 0,
    dietary_needs: dog.dietaryNeeds || "Balanced kibble & protein",
    medical_notes: dog.medicalNotes || "",
    photo_url: dog.photoUrl || "/images/dogs-wing.jpg",
    is_deleted: 0,
  };
  await d1UpsertDog(row).catch((e) => console.warn("D1 upsertDog notice:", e));
  const idx = memoryDogOverrides.findIndex((d) => d.tag_number === row.tag_number);
  if (idx >= 0) memoryDogOverrides[idx] = row;
  else memoryDogOverrides.unshift(row);
  return mapD1Dog(row);
}

export async function removeDogRosterRecord(tagNumber: string): Promise<boolean> {
  const row: D1DogRow = {
    id: `dog-del-${tagNumber}`,
    tag_number: tagNumber,
    name: "Removed",
    breed_mix: "",
    estimated_age: "",
    gender: "Male",
    rescue_location: "",
    rescue_date: "",
    zone_identifier: "Zone Beta - Main Pack Sanctuary",
    is_vaccinated_rabies: 0,
    rabies_vaccination_date: "",
    booster_due_date: "",
    is_sterilized: 0,
    dietary_needs: "",
    medical_notes: "",
    photo_url: "/images/dogs-wing.jpg",
    is_deleted: 1,
  };
  await d1UpsertDog(row).catch((e) => console.warn("D1 removeDog notice:", e));
  const idx = memoryDogOverrides.findIndex((d) => d.tag_number === tagNumber);
  if (idx >= 0) memoryDogOverrides[idx] = row;
  else memoryDogOverrides.unshift(row);
  return true;
}

export async function fetchAnnouncementsAndAds(onlyPublished = false): Promise<AnnouncementAdRecord[]> {
  try {
    const rows = await d1FetchAnnouncementsAndAds(onlyPublished);
    if (rows !== null) return rows;
  } catch (e) {
    console.warn("D1 fetchAnnouncementsAndAds notice:", e);
  }
  return onlyPublished ? memoryAnnouncementsAds.filter((a) => a.is_published) : memoryAnnouncementsAds;
}

export async function createAnnouncementOrAdRecord(
  input: Omit<AnnouncementAdRecord, "id" | "created_at">
): Promise<AnnouncementAdRecord> {
  const item: AnnouncementAdRecord = {
    ...input,
    id: `ann-${crypto.randomUUID()}`,
    created_at: new Date().toISOString(),
  };
  await d1InsertAnnouncementOrAd(item).catch((e) => console.warn("D1 insertAnnouncement notice:", e));
  memoryAnnouncementsAds.unshift(item);
  return item;
}

export async function toggleAnnouncementOrAdRecord(id: string, isPublished: boolean): Promise<boolean> {
  await d1ToggleAnnouncementOrAd(id, isPublished).catch((e) => console.warn("D1 toggleAnnouncement notice:", e));
  const found = memoryAnnouncementsAds.find((a) => a.id === id);
  if (found) found.is_published = isPublished;
  return true;
}

export async function deleteAnnouncementOrAdRecord(id: string): Promise<boolean> {
  await d1DeleteAnnouncementOrAd(id).catch((e) => console.warn("D1 deleteAnnouncement notice:", e));
  memoryAnnouncementsAds = memoryAnnouncementsAds.filter((a) => a.id !== id);
  return true;
}

export async function fetchEvents(): Promise<FoundationEvent[]> {
  const client = getSupabaseClient();
  if (client) {
    try {
      const { data, error } = await client
        .from("events")
        .select("*")
        .eq("is_published", true)
        .order("scheduled_at", { ascending: true });
      if (!error && data && data.length > 0) {
        return data.map(mapDbEventToEvent);
      }
    } catch (e) {
      console.warn("fetchEvents db error:", e);
    }
  }
  return memoryEvents;
}

export async function fetchEventBySlug(slug: string): Promise<FoundationEvent | null> {
  const client = getSupabaseClient();
  if (client) {
    try {
      const { data, error } = await client
        .from("events")
        .select("*")
        .eq("slug", slug)
        .eq("is_published", true)
        .single();
      if (!error && data) {
        return mapDbEventToEvent(data);
      }
    } catch (e) {
      console.warn("fetchEventBySlug db error:", e);
    }
  }
  const matched = FOUNDATION_EVENTS.find(
    (e) =>
      (e.slug === slug ||
        (slug === "2nd-winter-internship-program-2026-27" &&
          e.slug === "upcoming-winter-internship-program-2026-27")) &&
      e.isPublished
  );
  return matched || null;
}

export async function fetchAllEventsAdmin(): Promise<FoundationEvent[]> {
  const client = getSupabaseAdminClient() || getSupabaseClient();
  if (client) {
    try {
      const { data, error } = await client
        .from("events")
        .select("*")
        .order("scheduled_at", { ascending: false });
      if (!error && data && data.length > 0) {
        return data.map(mapDbEventToEvent);
      }
    } catch (e) {
      console.warn("fetchAllEventsAdmin db error:", e);
    }
  }
  return memoryEvents;
}

export async function createEventRecord(event: Omit<FoundationEvent, "id">): Promise<FoundationEvent> {
  const newEvent: FoundationEvent = {
    ...event,
    id: `evt-${Date.now()}`,
  };

  const client = getSupabaseAdminClient() || getSupabaseClient();
  if (client) {
    try {
      const dbPayload = {
        slug: event.slug,
        title: event.title,
        category: event.category,
        description: event.description,
        location: event.location,
        scheduled_at: event.scheduledAt,
        capacity: event.capacity,
        is_published: event.isPublished,
        whatsapp_rsvp_link: event.whatsappRsvpLink,
      };

      const { data, error } = await client
        .from("events")
        .insert([dbPayload])
        .select()
        .single();

      if (!error && data) {
        const mapped = mapDbEventToEvent(data);
        memoryEvents.unshift(mapped);
        return mapped;
      }
    } catch (e) {
      console.warn("createEventRecord db insert error, using local memory:", e);
    }
  }

  memoryEvents.unshift(newEvent);
  return newEvent;
}

let memoryDonationInvoices: DonationInvoiceRecord[] = [];

function mapD1BlogToBlogPost(row: D1BlogRow): BlogPost {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    summary: row.summary,
    contentMarkdown: row.content_markdown,
    authorName: row.author_name,
    coverImageUrl: row.cover_image_url,
    isAiDrafted: Boolean(row.is_ai_drafted),
    publishedAt: row.published_at,
    isPublished: Boolean(row.is_published),
    category: (row.category as BlogPost["category"]) || "editorial_dispatch",
    badge: row.badge || undefined,
    readTime: row.read_time || undefined,
    seoTitle: row.seo_title || undefined,
    seoDescription: row.seo_description || undefined,
  };
}

export function mergeBlogsBySlug(primary: BlogPost[], fallback: BlogPost[]): BlogPost[] {
  const seen = new Set<string>();
  const merged: BlogPost[] = [];
  for (const post of [...primary, ...fallback]) {
    if (!seen.has(post.slug)) {
      seen.add(post.slug);
      merged.push(post);
    }
  }
  return merged.sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

export async function fetchBlogPosts(): Promise<BlogPost[]> {
  let dbPosts: BlogPost[] = [];

  try {
    const d1Rows = await d1FetchBlogPosts(false);
    if (d1Rows && d1Rows.length > 0) {
      dbPosts = d1Rows.map(mapD1BlogToBlogPost);
    }
  } catch (e) {
    console.warn("D1 fetchBlogPosts notice:", e);
  }

  const client = getSupabaseClient();
  if (client && dbPosts.length === 0) {
    try {
      const { data, error } = await client
        .from("blog_posts")
        .select("*")
        .eq("is_published", true)
        .order("published_at", { ascending: false });
      if (!error && data && data.length > 0) {
        dbPosts = data.map(mapDbBlogPostToBlogPost);
      }
    } catch (e) {
      console.warn("fetchBlogPosts db error:", e);
    }
  }

  return mergeBlogsBySlug(dbPosts, memoryBlogs);
}

export async function fetchAllBlogPostsAdmin(): Promise<BlogPost[]> {
  let dbPosts: BlogPost[] = [];

  try {
    const d1Rows = await d1FetchBlogPosts(true);
    if (d1Rows && d1Rows.length > 0) {
      dbPosts = d1Rows.map(mapD1BlogToBlogPost);
    }
  } catch (e) {
    console.warn("D1 fetchAllBlogPostsAdmin notice:", e);
  }

  const client = getSupabaseAdminClient() || getSupabaseClient();
  if (client && dbPosts.length === 0) {
    try {
      const { data, error } = await client
        .from("blog_posts")
        .select("*")
        .order("created_at", { ascending: false });
      if (!error && data && data.length > 0) {
        dbPosts = data.map(mapDbBlogPostToBlogPost);
      }
    } catch (e) {
      console.warn("fetchAllBlogPostsAdmin db error:", e);
    }
  }

  return mergeBlogsBySlug(dbPosts, memoryBlogs);
}

export async function fetchBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  try {
    const d1Row = await d1FetchBlogPostBySlug(slug);
    if (d1Row) {
      return mapD1BlogToBlogPost(d1Row);
    }
  } catch (e) {
    console.warn("D1 fetchBlogPostBySlug notice:", e);
  }

  const client = getSupabaseClient();
  if (client) {
    try {
      const { data, error } = await client
        .from("blog_posts")
        .select("*")
        .eq("slug", slug)
        .eq("is_published", true)
        .single();
      if (!error && data) {
        return mapDbBlogPostToBlogPost(data);
      }
    } catch (e) {
      console.warn("fetchBlogPostBySlug db error:", e);
    }
  }

  const posts = await fetchBlogPosts();
  return posts.find((p) => p.slug === slug) || null;
}

export async function createBlogPostRecord(post: Omit<BlogPost, "id">): Promise<BlogPost> {
  const newPost: BlogPost = {
    ...post,
    id: `blog-${crypto.randomUUID()}`,
  };

  try {
    const insertedD1 = await d1InsertBlogPost({
      id: newPost.id,
      slug: newPost.slug,
      title: newPost.title,
      summary: newPost.summary,
      content_markdown: newPost.contentMarkdown,
      author_name: newPost.authorName,
      cover_image_url: newPost.coverImageUrl,
      is_ai_drafted: newPost.isAiDrafted ? 1 : 0,
      is_published: newPost.isPublished ? 1 : 0,
      published_at: newPost.publishedAt,
      category: newPost.category || "editorial_dispatch",
      badge: newPost.badge || null,
      read_time: newPost.readTime || null,
      seo_title: newPost.seoTitle || null,
      seo_description: newPost.seoDescription || null,
    });
    if (insertedD1) {
      memoryBlogs.unshift(newPost);
      return newPost;
    }
  } catch (e) {
    console.warn("D1 createBlogPostRecord notice:", e);
  }

  const client = getSupabaseAdminClient() || getSupabaseClient();
  if (client) {
    try {
      const dbPayload = {
        slug: post.slug,
        title: post.title,
        summary: post.summary,
        content_markdown: post.contentMarkdown,
        author_name: post.authorName,
        cover_image_url: post.coverImageUrl,
        is_ai_drafted: post.isAiDrafted,
        is_published: post.isPublished,
        published_at: post.publishedAt,
      };

      const { data, error } = await client
        .from("blog_posts")
        .insert([dbPayload])
        .select()
        .single();

      if (!error && data) {
        const mapped = mapDbBlogPostToBlogPost(data);
        memoryBlogs.unshift(mapped);
        return mapped;
      }
    } catch (e) {
      console.warn("createBlogPostRecord db insert error, using local memory:", e);
    }
  }

  memoryBlogs.unshift(newPost);
  return newPost;
}

export async function updateBlogPostRecord(
  slug: string,
  updates: {
    title: string;
    summary: string;
    contentMarkdown: string;
    authorName: string;
    coverImageUrl: string;
    category: NonNullable<BlogPost["category"]>;
    badge?: string;
    readTime?: string;
    seoTitle?: string;
    seoDescription?: string;
  }
): Promise<BlogPost | null> {
  try {
    await d1UpdateBlogPost(slug, {
      title: updates.title,
      summary: updates.summary,
      content_markdown: updates.contentMarkdown,
      author_name: updates.authorName,
      cover_image_url: updates.coverImageUrl,
      category: updates.category,
      badge: updates.badge || null,
      read_time: updates.readTime || null,
      seo_title: updates.seoTitle || null,
      seo_description: updates.seoDescription || null,
    });
  } catch (e) {
    console.warn("D1 updateBlogPostRecord notice:", e);
  }

  const idx = memoryBlogs.findIndex((b) => b.slug === slug);
  if (idx !== -1) {
    memoryBlogs[idx] = {
      ...memoryBlogs[idx],
      ...updates,
    };
    return memoryBlogs[idx];
  }

  return await fetchBlogPostBySlug(slug);
}

export async function submitSupportApplication(
  application: Omit<SupportApplication, "id" | "status" | "created_at">
): Promise<SupportApplication> {
  const client = getSupabaseClient();
  const generatedId = crypto.randomUUID();
  const newEntry: SupportApplication = {
    ...application,
    id: generatedId,
    status: "pending",
    created_at: new Date().toISOString(),
  };

  try {
    const insertedD1 = await d1InsertSupportApplication(newEntry);
    if (insertedD1) {
      memoryApplications.unshift(newEntry);
      return newEntry;
    }
  } catch (e) {
    console.warn("D1 submitSupportApplication notice:", e);
  }

  if (client) {
    try {
      const { error } = await client
        .from("support_applications")
        .insert([newEntry]);
      if (!error) {
        memoryApplications.unshift(newEntry);
        return newEntry;
      }
      console.warn("Supabase insert error, falling back to local memory store:", error);
    } catch (e) {
      console.warn("Supabase insert error, falling back to local memory store:", e);
    }
  }

  memoryApplications.unshift(newEntry);
  return newEntry;
}

export async function fetchSupportApplications(): Promise<SupportApplication[]> {
  try {
    const d1Rows = await d1FetchSupportApplications<SupportApplication>();
    if (d1Rows !== null) {
      return d1Rows.length > 0 ? d1Rows : memoryApplications;
    }
  } catch (e) {
    console.warn("D1 fetchSupportApplications notice:", e);
  }

  const client = getSupabaseAdminClient() || getSupabaseClient();
  if (client) {
    try {
      const { data, error } = await client
        .from("support_applications")
        .select("*")
        .order("created_at", { ascending: false });
      if (!error && data && data.length > 0) {
        return data as SupportApplication[];
      }
    } catch (e) {
      console.warn("Supabase select error:", e);
    }
  }
  return memoryApplications;
}

export async function updateApplicationStatus(
  id: string,
  newStatus: SupportApplication["status"]
): Promise<boolean> {
  let dbSuccess = false;
  try {
    const updatedD1 = await d1UpdateApplicationStatus(id, newStatus);
    if (updatedD1) dbSuccess = true;
  } catch (e) {
    console.warn("D1 updateApplicationStatus notice:", e);
  }

  const client = getSupabaseAdminClient() || getSupabaseClient();
  if (client && !dbSuccess) {
    try {
      const { error } = await client
        .from("support_applications")
        .update({ status: newStatus })
        .eq("id", id);
      if (!error) {
        dbSuccess = true;
      } else {
        console.warn("Supabase updateApplicationStatus error:", error);
      }
    } catch (e) {
      console.warn("Supabase updateApplicationStatus error:", e);
    }
  }

  const found = memoryApplications.find((a) => a.id === id);
  if (found) {
    found.status = newStatus;
    return true;
  }
  return dbSuccess;
}

export async function createDonationInvoiceRecord(
  invoice: Omit<DonationInvoiceRecord, "id" | "verification_status" | "created_at">
): Promise<DonationInvoiceRecord> {
  const newInvoice: DonationInvoiceRecord = {
    ...invoice,
    id: `inv-${crypto.randomUUID()}`,
    verification_status: "pending_verification",
    verified_by: null,
    verified_at: null,
    admin_notes: null,
    created_at: new Date().toISOString(),
  };

  try {
    const insertedD1 = await d1InsertDonationInvoice(newInvoice);
    if (insertedD1) {
      memoryDonationInvoices.unshift(newInvoice);
      return newInvoice;
    }
  } catch (e) {
    console.warn("D1 createDonationInvoiceRecord notice:", e);
  }

  memoryDonationInvoices.unshift(newInvoice);
  return newInvoice;
}

export async function fetchDonationInvoicesAdmin(): Promise<DonationInvoiceRecord[]> {
  try {
    const d1Rows = await d1FetchDonationInvoices();
    if (d1Rows !== null) {
      return d1Rows.length > 0 ? d1Rows : memoryDonationInvoices;
    }
  } catch (e) {
    console.warn("D1 fetchDonationInvoicesAdmin notice:", e);
  }
  return memoryDonationInvoices;
}

export async function updateDonationInvoiceStatusRecord(
  id: string,
  status: DonationInvoiceRecord["verification_status"],
  verifiedBy: string,
  adminNotes?: string
): Promise<boolean> {
  let dbSuccess = false;
  try {
    const updatedD1 = await d1UpdateDonationInvoiceStatus(id, status, verifiedBy, adminNotes);
    if (updatedD1) dbSuccess = true;
  } catch (e) {
    console.warn("D1 updateDonationInvoiceStatus notice:", e);
  }

  const found = memoryDonationInvoices.find((inv) => inv.id === id);
  if (found) {
    found.verification_status = status;
    found.verified_by = verifiedBy;
    found.verified_at = status === "verified" ? new Date().toISOString() : null;
    found.admin_notes = adminNotes || null;
    return true;
  }
  return dbSuccess;
}
