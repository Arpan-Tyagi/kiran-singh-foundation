import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import {
  Calendar,
  MapPin,
  Users,
  ArrowLeft,
  ArrowUpRight,
  Phone,
  CheckCircle2,
  Award,
  BookOpen,
  FileCheck2,
  Sparkles,
  Share2,
  ShieldCheck,
  GraduationCap,
  Receipt,
  Flag,
  FileText,
  Download,
} from "lucide-react";
import { fetchEventBySlug, fetchEvents } from "@/lib/supabase";
import {
  WINTER_INTERNSHIP_BATCH_2026_27,
  WINTER_INTERNSHIP_2026_27_SETUP_DECLARATION,
} from "@/lib/data/foundation-data";
import EventExpenseReport from "@/components/events/EventExpenseReport";
import StudentResearchTopicsDossier from "@/components/events/StudentResearchTopicsDossier";
import RajputRegimentCertificateListSection from "@/components/events/RajputRegimentCertificateListSection";
import ScholarTestimonialsSection from "@/components/testimonials/ScholarTestimonialsSection";
import OfficialHierarchyPostersViewer from "@/components/hierarchy/OfficialHierarchyPostersViewer";

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export const revalidate = 60;

export async function generateStaticParams() {
  const events = await fetchEvents();
  return events.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const event = await fetchEventBySlug(slug);

  if (!event) {
    return {
      title: "Event Dossier Not Found | Kiran Singh Foundation",
    };
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://kiransinghfoundation.org";
  const eventUrl = `${siteUrl}/events/${event.slug}`;
  const coverImage = event.galleryImages?.[0]?.url || "/images/logo.png";

  return {
    title: `${event.title} | Kiran Singh Foundation Convocations`,
    description: event.description,
    alternates: {
      canonical: eventUrl,
    },
    openGraph: {
      title: event.title,
      description: event.description,
      url: eventUrl,
      type: "website",
      images: [
        {
          url: coverImage,
          alt: event.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: event.title,
      description: event.description,
      images: [coverImage],
    },
  };
}

export default async function EventDetailPage({ params }: Props) {
  const { slug } = await params;
  const event = await fetchEventBySlug(slug);

  if (!event) {
    notFound();
  }

  const eventDate = new Date(event.scheduledAt);
  const isConcluded = event.status === "concluded";
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://kiransinghfoundation.org";
  const eventUrl = `${siteUrl}/events/${event.slug}`;

  const eventJsonLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.title,
    description: event.description,
    startDate: event.commencementDate || event.scheduledAt,
    endDate: event.closingCeremonyDate || event.scheduledAt,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    url: eventUrl,
    location: {
      "@type": "Place",
      name: event.location,
      address: {
        "@type": "PostalAddress",
        streetAddress: "191/C, Tilak Nagar Allahpur",
        addressLocality: "Prayagraj",
        postalCode: "211006",
        addressRegion: "Uttar Pradesh",
        addressCountry: "IN",
      },
    },
    organizer: {
      "@type": "NGO",
      name: "Kiran Singh Foundation",
      url: siteUrl,
    },
  };

  const shareText = encodeURIComponent(
    `Official Event Dossier: ${event.title} — Kiran Singh Foundation (Prayagraj Secretariat).`
  );

  return (
    <article className="py-12 md:py-20 px-4 md:px-8 max-w-5xl mx-auto space-y-12 bg-porcelain">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(eventJsonLd) }}
      />
      {/* 1. Top Breadcrumb & Navigation */}
      <div className="flex items-center justify-between border-b border-border pb-4">
        <Link
          href="/events"
          className="inline-flex items-center space-x-2 text-xs font-mono text-slate hover:text-obsidian transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Convocations &amp; Gatherings</span>
        </Link>

        <a
          href={`https://api.whatsapp.com/send?text=${shareText}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center space-x-1.5 text-xs font-mono text-lion-gold-dark hover:underline"
        >
          <Share2 className="w-3.5 h-3.5" />
          <span>Share Dossier</span>
        </a>
      </div>

      {/* 2. Hero Header Block */}
      <header className="space-y-6">
        <div className="flex flex-wrap items-center gap-2">
          {isConcluded ? (
            <span className="px-3.5 py-1 rounded-full bg-botanical-emerald/10 border border-botanical-emerald/30 text-botanical-emerald text-xs font-mono uppercase font-semibold flex items-center space-x-1.5">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Concluded &bull; Certified Milestone</span>
            </span>
          ) : (
            <span className="px-3.5 py-1 rounded-full bg-lion-gold/10 border border-lion-gold/30 text-lion-gold-dark text-xs font-mono uppercase font-semibold flex items-center space-x-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Upcoming Field Gathering</span>
            </span>
          )}

          {event.edition && (
            <span className="px-3.5 py-1 rounded-full bg-white border border-border text-obsidian text-xs font-mono uppercase font-semibold">
              {event.edition}
            </span>
          )}

          <span className="px-3.5 py-1 rounded-full bg-slate-100 text-slate text-xs font-mono uppercase font-medium">
            {event.monthYear || eventDate.toLocaleDateString("en-IN", { month: "long", year: "numeric" })}
          </span>
        </div>

        <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl text-obsidian leading-tight font-normal">
          {event.title}
        </h1>

        {/* Telemetry Metadata Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 bg-white border border-border rounded-2xl shadow-sm text-xs font-mono text-slate">
          <div className="flex items-center space-x-2">
            <Calendar className="w-4 h-4 text-lion-gold-dark shrink-0" />
            <div>
              <span className="text-slate block text-[10px] uppercase">Session Date</span>
              <span className="font-semibold text-obsidian">
                {eventDate.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-2 sm:border-x sm:border-border sm:px-3">
            <MapPin className="w-4 h-4 text-crimson-alert shrink-0" />
            <div>
              <span className="text-slate block text-[10px] uppercase">Venue &bull; Prayagraj</span>
              <span className="font-semibold text-obsidian truncate block max-w-[200px]">
                {event.location}
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Award className="w-4 h-4 text-botanical-emerald shrink-0" />
            <div>
              <span className="text-slate block text-[10px] uppercase">Academic Conferrals</span>
              <span className="font-semibold text-obsidian">
                {event.certificateType || "Certificates & Merit Stipends"}
              </span>
            </div>
          </div>
        </div>

        {/* Official 2nd Winter Internship Announcement Callout */}
        {event.slug === "upcoming-winter-internship-program-2026-27" && (
          <div className="p-2 sm:p-2.5 rounded-[2rem] bg-lion-gold/10 ring-1 ring-lion-gold/30 shadow-elevation-1">
            <div className="rounded-[calc(2rem-0.625rem)] bg-white p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
                <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-lion-gold/15 text-lion-gold-dark text-[10px] font-mono uppercase tracking-[0.2em] font-bold">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Official Institutional Announcement</span>
                </div>
                <div className="flex items-center space-x-2 text-xs font-mono text-slate">
                  <Flag className="w-3.5 h-3.5 text-crimson-alert" />
                  <span className="font-bold text-obsidian">Jai Hind</span>
                </div>
              </div>

              <div className="space-y-4">
                <blockquote className="border-l-4 border-lion-gold pl-4 sm:pl-6 py-1 italic font-serif text-lg sm:text-2xl text-obsidian leading-relaxed">
                  &ldquo;2nd Winter Internship Program for 30 students of the foundation will commence from 16th of November 2026 till 30th of December 2026.
                  Winter Internship Closing Ceremony will take place on 3rd of January 2027.
                  Prime focus will be to divide students into teams and provide them opportunities to develop a solid research and development wing so that their research and speaking capability can be enhanced.&rdquo;
                </blockquote>
                <div className="text-right">
                  <span className="font-serif italic text-base text-lion-gold-dark font-bold block">
                    — Jai Hind
                  </span>
                  <span className="text-[11px] font-mono text-slate">
                    By Order of Secretary Shri Anuj Kumar Singh &bull; Prayagraj Secretariat
                  </span>
                </div>
              </div>

              {/* 4 Crucial Telemetry Pillars */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-2 border-t border-border/80">
                <div className="p-3 rounded-xl bg-porcelain border border-border/70 space-y-0.5">
                  <span className="text-[10px] font-mono text-slate uppercase block">Program Span</span>
                  <span className="text-xs sm:text-sm font-mono font-bold text-obsidian block">
                    16 Nov – 30 Dec 2026
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-porcelain border border-border/70 space-y-0.5">
                  <span className="text-[10px] font-mono text-slate uppercase block">Closing Ceremony</span>
                  <span className="text-xs sm:text-sm font-mono font-bold text-lion-gold-dark block">
                    3rd January 2027
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-porcelain border border-border/70 space-y-0.5">
                  <span className="text-[10px] font-mono text-slate uppercase block">Cohort Capacity</span>
                  <span className="text-xs sm:text-sm font-mono font-bold text-botanical-emerald block">
                    30 Foundation Students
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-porcelain border border-border/70 space-y-0.5">
                  <span className="text-[10px] font-mono text-slate uppercase block">Sanctioned Budget</span>
                  <span className="text-xs sm:text-sm font-mono font-bold text-obsidian block">
                    ₹1,11,600 Sanctioned
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* 3. Program Narrative Overview */}
      <section className="bg-white border border-border rounded-3xl p-6 sm:p-10 shadow-elevation-1 space-y-6">
        <h2 className="font-serif text-xl sm:text-2xl font-bold text-obsidian">
          Executive Dossier &amp; Institutional Charter
        </h2>
        <p className="text-sm sm:text-base text-slate leading-relaxed font-sans">
          {event.description}
        </p>

        {/* Syllabi and Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-border">
          {/* Syllabus Tracks */}
          {event.syllabusCovered && event.syllabusCovered.length > 0 && (
            <div className="bg-porcelain border border-border rounded-2xl p-5 space-y-3">
              <div className="flex items-center space-x-2 text-xs font-mono uppercase text-lion-gold-dark font-bold">
                <BookOpen className="w-4 h-4" />
                <span>Curricular Labs &amp; Soft-Skills Training</span>
              </div>
              <ul className="space-y-2">
                {event.syllabusCovered.map((item, idx) => (
                  <li key={idx} className="flex items-start space-x-2 text-xs text-obsidian leading-relaxed">
                    <span className="w-1.5 h-1.5 rounded-full bg-lion-gold-dark shrink-0 mt-1.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Program Highlights */}
          {event.highlights && event.highlights.length > 0 && (
            <div className="bg-porcelain border border-border rounded-2xl p-5 space-y-3">
              <div className="flex items-center space-x-2 text-xs font-mono uppercase text-botanical-emerald font-bold">
                <FileCheck2 className="w-4 h-4" />
                <span>Ceremonial Milestones &amp; Plagiarism Audits</span>
              </div>
              <ul className="space-y-2">
                {event.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start space-x-2 text-xs text-obsidian leading-relaxed">
                    <span className="w-1.5 h-1.5 rounded-full bg-botanical-emerald shrink-0 mt-1.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Research Themes Defended */}
        {event.researchThemes && event.researchThemes.length > 0 && (
          <div className="pt-4 border-t border-border space-y-3">
            <span className="text-xs font-mono uppercase tracking-wider text-slate block font-semibold">
              Research Themes Defended Before Expert Panels:
            </span>
            <div className="flex flex-wrap gap-2">
              {event.researchThemes.map((theme, idx) => (
                <span
                  key={idx}
                  className="px-3.5 py-1.5 rounded-xl bg-slate-50 border border-border text-xs text-obsidian font-mono"
                >
                  &ldquo;{theme}&rdquo;
                </span>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Official 5 Rajput Regiment Final Certificate List (28/11/2026) */}
      {event.slug === "upcoming-winter-internship-program-2026-27" && (
        <RajputRegimentCertificateListSection />
      )}

      {/* Official 4 Student Research Topics Dossier (Decrees KSF/DISC/2026/093 - 096) */}
      {event.slug === "upcoming-winter-internship-program-2026-27" && (
        <StudentResearchTopicsDossier />
      )}

      {/* Official 26-Scholar Winter Batch Deployment & 30-Student Ratified Hierarchy */}
      {event.slug === "upcoming-winter-internship-program-2026-27" && (
        <section className="space-y-8">
          <div className="border-b border-border pb-4 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center space-x-1.5 text-xs font-mono text-lion-gold-dark uppercase font-semibold mb-1">
                <GraduationCap className="w-3.5 h-3.5" />
                <span>Official Executive Decree &bull; Date: 05/11/2026</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-obsidian">
                Official Roster: 26 Selected Scholars Across 4 Teams
              </h2>
              <p className="text-xs sm:text-sm text-slate font-sans mt-0.5 max-w-2xl">
                Mobilized on 05/11/26 by Secretary Shri Anuj Kumar Singh at Prayagraj and ratified as the complete 30-student cohort hierarchy under Unique Id UP/2026/0987361 by Colonel Prasoon Singh (Sena Medal).
              </p>
            </div>
            <div className="shrink-0 flex items-center gap-2">
              <span className="px-3.5 py-1.5 rounded-full bg-botanical-emerald/10 border border-botanical-emerald/30 text-botanical-emerald text-xs font-mono font-semibold">
                Directorate + 4 Teams &bull; 30 Ratified Students
              </span>
            </div>
          </div>

          {/* Letterhead Decree Card + Team Bento */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Scanned Decree Document & 5-Page Setup Declaration Dossier */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white border border-border rounded-3xl p-5 shadow-elevation-1 space-y-4">
                <div className="flex items-center justify-between border-b border-border pb-3">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-lion-gold-dark font-semibold">
                    Official Notification Decree
                  </span>
                  <span className="text-[10px] font-mono text-slate">
                    Prayagraj &bull; 05/11/26
                  </span>
                </div>

                <div className="relative w-full aspect-[1/1.4] rounded-2xl overflow-hidden border border-border/80 bg-slate-50 shadow-inner group">
                  <Image
                    src={WINTER_INTERNSHIP_BATCH_2026_27.decreeDocumentUrl}
                    alt="Official Executed Decree: Final List for Upcoming Internship Program signed by Secretary Shri Anuj Kumar Singh"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-contain p-1 group-hover:scale-102 transition-transform duration-500"
                  />
                </div>

                <div className="p-3.5 rounded-2xl bg-porcelain border border-border/70 text-xs font-sans text-slate space-y-1.5">
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    <span className="text-slate">Issuing Authority:</span>
                    <strong className="text-obsidian">{WINTER_INTERNSHIP_BATCH_2026_27.signatory}</strong>
                  </div>
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    <span className="text-slate">Field Mobilization:</span>
                    <span className="text-obsidian font-medium">26 Scholars Across 4 HSM Teams</span>
                  </div>
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    <span className="text-slate">Official Secretariat:</span>
                    <span className="text-obsidian font-medium">191/C Tilak Nagar, Prayagraj</span>
                  </div>
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    <span className="text-slate">Verified Hotline:</span>
                    <span className="text-obsidian font-medium">+91 96709 70750 / 80048 62107</span>
                  </div>
                </div>
              </div>

              {/* 5-Page Official Hierarchy Setup Declaration Dossier */}
              <div className="bg-white border border-lion-gold/40 rounded-3xl p-5 shadow-elevation-1 space-y-4">
                <div className="flex items-center justify-between border-b border-border pb-3">
                  <div className="flex items-center space-x-2">
                    <ShieldCheck className="w-4 h-4 text-lion-gold-dark" />
                    <span className="text-[11px] font-mono uppercase tracking-wider text-lion-gold-dark font-bold">
                      Official Setup Declaration
                    </span>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-lion-gold/15 text-lion-gold-dark font-semibold">
                    {WINTER_INTERNSHIP_2026_27_SETUP_DECLARATION.uniqueId}
                  </span>
                </div>

                <div className="space-y-2 text-xs font-sans text-slate leading-relaxed">
                  <p className="font-serif text-sm font-bold text-obsidian">
                    Ratified 30-Student Cohort Hierarchy & Directorate Setup
                  </p>
                  <p>
                    Formal statutory decree issued by the Governing Body of KSF, confirming Registrar <strong>{WINTER_INTERNSHIP_2026_27_SETUP_DECLARATION.directorate.registrar}</strong>, Dy. Registrar <strong>{WINTER_INTERNSHIP_2026_27_SETUP_DECLARATION.directorate.dyRegistrar}</strong>, Senior Scale HSMs, and all 4 operational teams totaling 30 students.
                  </p>
                </div>

                <div className="p-3 rounded-2xl bg-porcelain border border-border/70 text-[11px] font-mono space-y-1.5 text-slate">
                  <div className="flex items-center justify-between">
                    <span>Forwarded By:</span>
                    <strong className="text-obsidian">{WINTER_INTERNSHIP_2026_27_SETUP_DECLARATION.forwardedBy}</strong>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Location & Date:</span>
                    <span className="text-obsidian font-medium">{WINTER_INTERNSHIP_2026_27_SETUP_DECLARATION.place} &bull; {WINTER_INTERNSHIP_2026_27_SETUP_DECLARATION.dateFormatted}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Total Strength:</span>
                    <span className="text-botanical-emerald font-bold">{WINTER_INTERNSHIP_2026_27_SETUP_DECLARATION.totalScholars} Students (Jai Hind)</span>
                  </div>
                </div>

                <a
                  href={WINTER_INTERNSHIP_2026_27_SETUP_DECLARATION.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 rounded-full bg-obsidian text-white text-xs font-mono font-semibold tracking-wider hover:bg-stone-800 transition-colors inline-flex items-center justify-center gap-2 shadow-sm"
                >
                  <Download className="w-3.5 h-3.5 text-lion-gold" />
                  <span>Download Complete 5-Page Dossier (PDF)</span>
                </a>
              </div>
            </div>

            {/* Right: Official Directorate & 4 Deployed Teams Grid */}
            <div className="lg:col-span-7 space-y-6">
              {/* Directorate Card */}
              <div className="bg-gradient-to-r from-stone-50 via-emerald-50/20 to-stone-50 border-2 border-emerald-600/30 rounded-2xl sm:rounded-3xl p-5 sm:p-6 shadow-elevation-1 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-emerald-600/20 pb-3">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-800 font-bold">
                      Executive Administration &bull; Winter 2026–27
                    </span>
                    <h3 className="font-serif text-lg sm:text-xl font-bold text-obsidian">
                      Office of the Registrar &bull; Student Welfare Wing
                    </h3>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-900 font-mono text-[10px] font-bold self-start sm:self-auto uppercase">
                    Directorate
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3.5 rounded-xl bg-white border border-emerald-600/20 shadow-2xs space-y-1">
                    <span className="text-[10px] font-mono uppercase text-emerald-800 font-bold block">
                      Registrar
                    </span>
                    <strong className="font-serif text-base text-obsidian block">
                      {WINTER_INTERNSHIP_2026_27_SETUP_DECLARATION.directorate.registrar}
                    </strong>
                    <span className="text-[11px] font-mono text-slate block">
                      Academic Administration &bull; Stipend Endorsement
                    </span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-white border border-emerald-600/20 shadow-2xs space-y-1">
                    <span className="text-[10px] font-mono uppercase text-emerald-800 font-bold block">
                      Deputy Registrar
                    </span>
                    <strong className="font-serif text-base text-obsidian block">
                      {WINTER_INTERNSHIP_2026_27_SETUP_DECLARATION.directorate.dyRegistrar}
                    </strong>
                    <span className="text-[11px] font-mono text-slate block">
                      Field Coordination &bull; Plagiarism Verification
                    </span>
                  </div>
                </div>
              </div>

              {/* 4 Deployed Teams from Official Setup Declaration */}
              {WINTER_INTERNSHIP_2026_27_SETUP_DECLARATION.teamsSummary.map((team) => (
                <div
                  key={team.teamCode}
                  className="bg-white border border-border rounded-2xl p-5 shadow-elevation-1 space-y-3"
                >
                  <div className="flex items-center justify-between border-b border-border/70 pb-3">
                    <div className="flex items-center space-x-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-lion-gold/15 text-lion-gold-dark font-mono text-xs font-bold uppercase">
                        {team.teamCode}
                      </span>
                      <h3 className="font-serif text-base sm:text-lg font-bold text-obsidian">
                        Command: {team.hsm}
                      </h3>
                    </div>
                    <span className="text-xs font-mono text-botanical-emerald font-semibold">
                      {team.strength} Scholars
                    </span>
                  </div>

                  {/* Team Members List */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-sans">
                    {team.scholars.map((scholarName, sIdx) => {
                      const isProbation = scholarName.toLowerCase().includes("probation");
                      return (
                        <div
                          key={sIdx}
                          className={`p-2.5 rounded-xl border flex items-center justify-between ${
                            isProbation
                              ? "bg-amber-50/60 border-amber-200 text-amber-900"
                              : "bg-porcelain border-border/60 text-obsidian"
                          }`}
                        >
                          <div className="flex items-center space-x-2 truncate">
                            <span className="w-5 h-5 rounded-md bg-stone-200/70 text-[10px] font-mono font-bold flex items-center justify-center shrink-0 text-slate">
                              {String(sIdx + 1).padStart(2, "0")}
                            </span>
                            <span className="font-medium text-xs truncate">
                              {scholarName}
                            </span>
                          </div>
                          <span className={`text-[10px] font-mono shrink-0 uppercase font-semibold ${
                            isProbation ? "text-amber-800" : "text-slate"
                          }`}>
                            {isProbation ? "Probation" : "Research Intern"}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}

              {/* Total Cohort Ratification Footer */}
              <div className="p-4 rounded-2xl bg-stone-100 border border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 font-mono text-xs text-slate">
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-botanical-emerald shrink-0" />
                  <span className="text-obsidian font-semibold">
                    Total Ratified Strength: 30 Students (Directorate + 4 Teams)
                  </span>
                </div>
                <span className="text-lion-gold-dark font-bold uppercase">
                  Jai Hind &bull; Lebanon 12/11/26
                </span>
              </div>
            </div>
          </div>

          {/* Official Graphic Hierarchy & Committee Posters Broadside */}
          <OfficialHierarchyPostersViewer />
        </section>
      )}

      {/* Official Audited Expense Report (Sanctioned by Secretary Shri Anuj Kumar Singh on 11/11/26) */}
      {event.slug === "upcoming-winter-internship-program-2026-27" && (
        <EventExpenseReport />
      )}

      {/* Official Scholar & Officer Testimonials */}
      {event.slug === "upcoming-winter-internship-program-2026-27" && (
        <ScholarTestimonialsSection />
      )}

      {/* 4. Ceremonial Action Photographs Gallery */}
      {event.galleryImages && event.galleryImages.length > 0 && (
        <section className="space-y-6">
          <div className="border-b border-border pb-3">
            <div className="inline-flex items-center space-x-1.5 text-xs font-mono text-lion-gold-dark uppercase font-semibold mb-1">
              <Award className="w-3.5 h-3.5" />
              <span>Empirical Archival Evidence</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-obsidian">
              Ceremonial Action Photographs
            </h2>
            <p className="text-xs sm:text-sm text-slate font-sans mt-0.5">
              Verified photographic records capturing convocation addresses, certificate presentations, and musical performances.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {event.galleryImages.map((img, idx) => (
              <div
                key={idx}
                className="bg-white border border-border rounded-3xl overflow-hidden shadow-elevation-1 space-y-4 p-4"
              >
                <div className="relative w-full h-64 sm:h-72 rounded-2xl overflow-hidden bg-slate-100">
                  <Image
                    src={img.url}
                    alt={img.caption}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="space-y-1.5 px-2 pb-1">
                  <div className="flex items-center space-x-2">
                    {img.officerName && (
                      <span className="px-3 py-0.5 rounded-full bg-lion-gold/15 text-lion-gold-dark font-mono text-xs font-bold uppercase">
                        {img.officerName}
                      </span>
                    )}
                    {img.roleBadge && (
                      <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate font-mono text-xs">
                        {img.roleBadge}
                      </span>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm font-sans text-obsidian leading-relaxed">
                    {img.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 5. Committee Governance & Contact Bar */}
      <section className="bg-porcelain border border-border rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border pb-4">
          <div>
            <h3 className="font-serif text-lg font-bold text-obsidian">
              Kiran Singh Foundation Directorate
            </h3>
            <p className="text-xs font-mono text-slate mt-0.5">
              Trust registered under Indian Trust Act of 1882 &bull; PAN: AAGTK3961N &bull; CSR: CSR00110895
            </p>
          </div>
          <div className="text-xs font-mono text-slate">
            Secretariat: 191/C, Tilak Nagar Allahpur Prayagraj 211006
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-slate font-sans leading-relaxed">
            Board of Trustees: <strong className="text-obsidian">Shri Anil Kumar Singh</strong> (President) &bull;{" "}
            <strong className="text-obsidian">Shri Anuj Kumar Singh</strong> (Secretary) &bull;{" "}
            <strong className="text-obsidian">Ms. Akansha Singh</strong> (Treasurer).
          </div>

          <div className="flex items-center space-x-3 w-full sm:w-auto">
            <Link
              href="/wings/students"
              className="w-full sm:w-auto inline-flex items-center justify-center space-x-1.5 px-5 py-3 rounded-full bg-white border border-border text-obsidian font-sans font-semibold text-xs hover:border-lion-gold/60 transition-colors shadow-sm"
            >
              <span>View 40 Scholars</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>

            <a
              href={`https://wa.me/919670970750?text=${encodeURIComponent(`Inquiry regarding event dossier: ${event.title}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-5 py-3 rounded-full bg-botanical-emerald hover:bg-botanical-emerald-light text-white font-sans font-semibold text-xs transition-colors shadow-sm"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>WhatsApp Inquiry</span>
            </a>
          </div>
        </div>
      </section>
    </article>
  );
}
