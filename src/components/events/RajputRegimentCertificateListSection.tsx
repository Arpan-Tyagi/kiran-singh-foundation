"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import {
  Award,
  CheckCircle2,
  Download,
  Eye,
  FileCheck2,
  Flag,
  Search,
  Shield,
  Sparkles,
  Users,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import {
  RAJPUT_REGIMENT_FINAL_CERTIFICATE_LIST_2026_27,
  RajputRegimentCertificateRecipient,
} from "@/lib/data/foundation-data";

type RecipientFilter = "all" | "leadership" | "wing_30";

const CATEGORY_BADGE_MAP: Record<
  RajputRegimentCertificateRecipient["category"],
  { label: string; badgeClass: string }
> = {
  governance_controller: {
    label: "Controller & Trustee",
    badgeClass: "bg-lion-gold/20 text-lion-gold-dark border-lion-gold/50 font-bold",
  },
  institutional: {
    label: "Institutional Citation",
    badgeClass: "bg-obsidian text-white border-obsidian font-bold",
  },
  executive_directorate: {
    label: "Directorate",
    badgeClass: "bg-botanical-emerald/15 text-botanical-emerald border-botanical-emerald/40 font-bold",
  },
  hsm: {
    label: "HSM Commander",
    badgeClass: "bg-amber-50 text-amber-900 border-amber-300 font-bold",
  },
  wing_head: {
    label: "Designing Head",
    badgeClass: "bg-stone-100 text-obsidian border-stone-300 font-bold",
  },
  student_scholar: {
    label: "Certified Scholar",
    badgeClass: "bg-slate-100 text-slate border-border font-semibold",
  },
};

export default function RajputRegimentCertificateListSection() {
  const certData = RAJPUT_REGIMENT_FINAL_CERTIFICATE_LIST_2026_27;
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<RecipientFilter>("all");
  const [activePageIndex, setActivePageIndex] = useState<number | null>(null);

  const filteredRecipients = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return certData.recipients.filter((r) => {
      if (activeFilter === "leadership" && r.serialNumber > 9) return false;
      if (activeFilter === "wing_30" && r.serialNumber < 3) return false;

      if (!q) return true;
      return (
        r.name.toLowerCase().includes(q) ||
        (r.designation || "").toLowerCase().includes(q) ||
        String(r.serialNumber).includes(q)
      );
    });
  }, [certData.recipients, searchQuery, activeFilter]);

  const highlightedLeadership = filteredRecipients.filter((r) => r.serialNumber <= 9);
  const scholarRecipients = filteredRecipients.filter((r) => r.serialNumber >= 10);

  return (
    <section
      id="rajput-regiment-certificate-list"
      className="space-y-8 scroll-mt-28"
    >
      {/* Double-Bezel Hero Charter Banner */}
      <div className="p-2 sm:p-3 rounded-[2rem] bg-gradient-to-br from-lion-gold/20 via-amber-500/10 to-botanical-emerald/15 ring-1 ring-lion-gold/40 shadow-elevation-1">
        <div className="rounded-[calc(2rem-0.625rem)] bg-white p-5 sm:p-8 md:p-10 space-y-6">
          {/* Top Accreditation Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3.5 py-1 rounded-full bg-obsidian text-white text-[10px] font-mono uppercase tracking-[0.18em] font-bold inline-flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-lion-gold" />
                <span>5 Rajput Regiment &bull; Indian Army</span>
              </span>
              <span className="px-3 py-1 rounded-full bg-lion-gold/15 border border-lion-gold/30 text-lion-gold-dark text-[10px] font-mono uppercase font-bold">
                Final Decree &bull; 28/11/2026
              </span>
              <span className="px-3 py-1 rounded-full bg-botanical-emerald/10 border border-botanical-emerald/30 text-botanical-emerald text-[10px] font-mono uppercase font-bold">
                Authorized Strength: {certData.authorizedStudentStrength} Students
              </span>
            </div>

            <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-obsidian">
              <Flag className="w-3.5 h-3.5 text-crimson-alert" />
              <span>{certData.valediction}</span>
            </div>
          </div>

          {/* Title & Theme */}
          <div className="space-y-4">
            <div className="space-y-1.5">
              <p className="text-xs font-mono uppercase tracking-widest text-lion-gold-dark font-semibold">
                {certData.programTitle} &bull; {certData.programDates}
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-obsidian leading-tight">
                Final Certificate Roll Issued From {certData.issuingAuthority}
              </h2>
              <p className="text-xs sm:text-sm text-slate font-sans max-w-3xl leading-relaxed">
                Issued under the leadership of{" "}
                <strong className="text-obsidian font-semibold">{certData.commandingOfficer}</strong>{" "}
                upon ratification by the{" "}
                <strong className="text-obsidian font-semibold">{certData.signatory}</strong> at{" "}
                {certData.place} on {certData.decreeDateFormatted}.
              </p>
            </div>

            <blockquote className="border-l-4 border-lion-gold bg-porcelain rounded-r-2xl px-4 sm:px-6 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-lion-gold-dark font-bold block mb-0.5">
                  Theme of the Internship
                </span>
                <p className="font-serif italic text-base sm:text-xl text-obsidian font-medium">
                  &ldquo;{certData.theme}&rdquo;
                </p>
              </div>
              <span className="text-[11px] font-mono text-crimson-alert font-semibold shrink-0">
                No Change or Alteration Permitted
              </span>
            </blockquote>
          </div>

          {/* 4-Card Telemetry Summary */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
            <div className="p-3.5 rounded-2xl bg-porcelain border border-border/80 space-y-1">
              <span className="text-[10px] font-mono uppercase text-slate font-semibold block">
                Issuing Authority
              </span>
              <span className="text-xs sm:text-sm font-serif font-bold text-obsidian block">
                5 Rajput Regiment
              </span>
              <span className="text-[10px] font-mono text-lion-gold-dark block">
                Col. Prasoon Singh (Sena Medal)
              </span>
            </div>

            <div className="p-3.5 rounded-2xl bg-porcelain border border-border/80 space-y-1">
              <span className="text-[10px] font-mono uppercase text-slate font-semibold block">
                Student Wing Strength
              </span>
              <span className="text-xs sm:text-sm font-serif font-bold text-botanical-emerald block">
                {certData.authorizedStudentStrength} Authorized Scholars
              </span>
              <span className="text-[10px] font-mono text-slate block">
                Serial #03 through #32
              </span>
            </div>

            <div className="p-3.5 rounded-2xl bg-porcelain border border-border/80 space-y-1">
              <span className="text-[10px] font-mono uppercase text-slate font-semibold block">
                Total Certificates
              </span>
              <span className="text-xs sm:text-sm font-serif font-bold text-obsidian block">
                {certData.totalCertificateCount} Official Citations
              </span>
              <span className="text-[10px] font-mono text-slate block">
                Controller + KSF + 30 Scholars
              </span>
            </div>

            <div className="p-3.5 rounded-2xl bg-porcelain border border-border/80 space-y-1">
              <span className="text-[10px] font-mono uppercase text-slate font-semibold block">
                Certification Period
              </span>
              <span className="text-xs sm:text-sm font-serif font-bold text-obsidian block">
                1 Aug – 31 Dec 2026
              </span>
              <span className="text-[10px] font-mono text-slate block">
                Prayagraj &bull; 28/11/2026
              </span>
            </div>
          </div>

          {/* Action & Filter Toolbar */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-3 border-t border-border">
            <div className="flex flex-wrap items-center gap-2">
              {[
                { id: "all" as const, label: `All ${certData.totalCertificateCount} Citations` },
                { id: "leadership" as const, label: "Controller, KSF & Heads (#1–#9)" },
                { id: "wing_30" as const, label: "30-Student Wing Roll (#3–#32)" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-3.5 py-2 rounded-full text-xs font-mono transition-colors ${
                    activeFilter === tab.id
                      ? "bg-obsidian text-white font-semibold shadow-sm"
                      : "bg-porcelain border border-border text-slate hover:text-obsidian"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
              <div className="relative min-w-[220px]">
                <Search className="w-3.5 h-3.5 text-slate absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter name, serial # or role..."
                  className="w-full pl-9 pr-3 py-2 rounded-full bg-porcelain border border-border text-xs font-sans text-obsidian placeholder:text-slate/70 focus:outline-none focus:border-lion-gold-dark"
                />
              </div>

              <button
                type="button"
                onClick={() => setActivePageIndex(0)}
                className="px-4 py-2 rounded-full bg-white border border-lion-gold/50 text-obsidian text-xs font-mono font-semibold hover:bg-lion-gold/10 transition-colors inline-flex items-center justify-center gap-1.5 shrink-0"
              >
                <Eye className="w-3.5 h-3.5 text-lion-gold-dark" />
                <span>Inspect 3-Page Decree</span>
              </button>

              <a
                href={certData.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                download="KSF-5-Rajput-Regiment-Final-Certificate-List-2026-27.pdf"
                className="px-4 py-2 rounded-full bg-obsidian text-white text-xs font-mono font-semibold hover:bg-stone-800 transition-colors inline-flex items-center justify-center gap-1.5 shrink-0 shadow-sm"
              >
                <Download className="w-3.5 h-3.5 text-lion-gold" />
                <span>Download PDF</span>
              </a>
            </div>
          </div>

          {/* Section A: Serial #1 - #9 Command, Controller, Institutional & Student Heads */}
          {highlightedLeadership.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-lion-gold-dark font-bold">
                  <Award className="w-4 h-4" />
                  <span>
                    Institutional Honour, Controller, Directorate &amp; Team Commanders (#1–#9)
                  </span>
                </div>
                <span className="text-[11px] font-mono text-slate">
                  {highlightedLeadership.length} Listed
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {highlightedLeadership.map((recipient) => {
                  const badge = CATEGORY_BADGE_MAP[recipient.category];
                  return (
                    <div
                      key={recipient.serialNumber}
                      className={`p-4 rounded-2xl border transition-all space-y-2 ${
                        recipient.serialNumber <= 2
                          ? "bg-gradient-to-br from-amber-50/80 to-white border-lion-gold/50 shadow-2xs"
                          : "bg-porcelain border-border/80"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="w-7 h-7 rounded-lg bg-obsidian text-white font-mono text-xs font-bold flex items-center justify-center shrink-0">
                          {String(recipient.serialNumber).padStart(2, "0")}
                        </span>
                        <span
                          className={`text-[10px] font-mono uppercase px-2.5 py-0.5 rounded-full border ${badge.badgeClass}`}
                        >
                          {badge.label}
                        </span>
                      </div>

                      <div>
                        <h3 className="font-serif text-base font-bold text-obsidian leading-snug">
                          {recipient.name}
                        </h3>
                        {recipient.designation && (
                          <p className="text-xs font-sans text-slate mt-0.5 leading-snug italic">
                            {recipient.designation}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Section B: Serial #10 - #32 Certified Scholars Roll */}
          {scholarRecipients.length > 0 && (
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between">
                <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-botanical-emerald font-bold">
                  <Users className="w-4 h-4" />
                  <span>
                    Authorized Student Welfare Wing Scholars (#10–#32)
                  </span>
                </div>
                <span className="text-[11px] font-mono text-slate">
                  {scholarRecipients.length} Scholars
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2.5">
                {scholarRecipients.map((recipient) => (
                  <div
                    key={recipient.serialNumber}
                    className="p-3 rounded-xl bg-porcelain border border-border/70 flex items-center justify-between gap-2 hover:border-lion-gold/50 transition-colors"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="w-6 h-6 rounded-md bg-white border border-border text-[11px] font-mono font-bold text-obsidian flex items-center justify-center shrink-0">
                        {String(recipient.serialNumber).padStart(2, "0")}
                      </span>
                      <span className="font-sans text-xs sm:text-sm font-medium text-obsidian truncate">
                        {recipient.name}
                      </span>
                    </div>
                    <CheckCircle2 className="w-3.5 h-3.5 text-botanical-emerald shrink-0" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {filteredRecipients.length === 0 && (
            <div className="p-8 text-center rounded-2xl bg-porcelain border border-border text-xs font-mono text-slate">
              No certificate recipients matched &ldquo;{searchQuery}&rdquo;.
            </div>
          )}

          {/* Scanned 3-Page Decree Preview Strip */}
          <div className="pt-4 border-t border-border space-y-3">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="uppercase tracking-wider font-bold text-obsidian inline-flex items-center gap-1.5">
                <FileCheck2 className="w-4 h-4 text-lion-gold-dark" />
                <span>Verified Governing Body Decree Scans (Pages 1–3)</span>
              </span>
              <span className="text-[11px] text-lion-gold-dark hidden sm:inline">
                Click any page to read full document
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {certData.pages.map((page, idx) => (
                <button
                  key={page.pageNumber}
                  type="button"
                  onClick={() => setActivePageIndex(idx)}
                  className="group text-left bg-porcelain border border-border rounded-2xl p-3 hover:border-lion-gold/60 transition-all space-y-2.5"
                >
                  <div className="relative w-full aspect-[1/1.35] rounded-xl overflow-hidden bg-white border border-border/70">
                    <Image
                      src={page.imageUrl}
                      alt={page.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 33vw"
                      className="object-contain p-1 group-hover:scale-102 transition-transform duration-300"
                    />
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-mono uppercase text-lion-gold-dark font-bold block">
                      Page 0{page.pageNumber} of 03
                    </span>
                    <p className="text-xs font-serif font-bold text-obsidian line-clamp-1">
                      {page.title}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Statutory Sign-off Footer */}
          <div className="p-4 rounded-2xl bg-stone-100 border border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono">
            <div className="flex items-center gap-2 text-obsidian font-semibold">
              <Sparkles className="w-4 h-4 text-lion-gold-dark shrink-0" />
              <span>
                {certData.finalityClause} &bull; Authorized Wing Strength:{" "}
                {certData.authorizedStudentStrength}
              </span>
            </div>
            <div className="text-slate">
              {certData.place} &bull; {certData.decreeDateFormatted} &bull;{" "}
              <strong className="text-obsidian">{certData.valediction}</strong>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal for the 3-Page Decree */}
      {activePageIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
          onClick={() => setActivePageIndex(null)}
        >
          <div
            className="relative max-w-3xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl border border-lion-gold/40 flex flex-col max-h-[92vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-border p-4 sm:p-5 bg-white gap-3">
              <div className="min-w-0">
                <span className="font-mono text-[10px] text-lion-gold-dark uppercase tracking-wider font-bold block">
                  5 Rajput Regiment Final Certificate List &bull; Page{" "}
                  {certData.pages[activePageIndex].pageNumber} of{" "}
                  {certData.pages.length}
                </span>
                <h3 className="font-serif text-base sm:text-lg font-bold text-obsidian truncate">
                  {certData.pages[activePageIndex].title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActivePageIndex(null)}
                aria-label="Close decree viewer"
                className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-obsidian hover:bg-slate-200 transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 overflow-y-auto flex-1 bg-slate-50">
              <div className="relative w-full aspect-[1/1.4] max-h-[65vh] mx-auto bg-white rounded-xl border border-border overflow-hidden">
                <Image
                  src={certData.pages[activePageIndex].imageUrl}
                  alt={certData.pages[activePageIndex].description}
                  fill
                  sizes="(max-width: 768px) 95vw, 720px"
                  className="object-contain p-2"
                  priority
                />
              </div>
              <p className="text-xs font-sans text-slate mt-3 text-center max-w-xl mx-auto">
                {certData.pages[activePageIndex].description}
              </p>
            </div>

            <div className="p-4 border-t border-border bg-white flex items-center justify-between gap-3">
              <button
                type="button"
                disabled={activePageIndex === 0}
                onClick={() => setActivePageIndex((i) => (i !== null && i > 0 ? i - 1 : i))}
                className="px-3.5 py-2 rounded-full border border-border text-xs font-mono font-semibold text-obsidian disabled:opacity-40 hover:bg-porcelain inline-flex items-center gap-1"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>Prev Page</span>
              </button>

              <a
                href={certData.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                download="KSF-5-Rajput-Regiment-Final-Certificate-List-2026-27.pdf"
                className="px-4 py-2 rounded-full bg-obsidian text-white text-xs font-mono font-semibold hover:bg-stone-800 inline-flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5 text-lion-gold" />
                <span>Download PDF (3 Pages)</span>
              </a>

              <button
                type="button"
                disabled={activePageIndex === certData.pages.length - 1}
                onClick={() =>
                  setActivePageIndex((i) =>
                    i !== null && i < certData.pages.length - 1 ? i + 1 : i
                  )
                }
                className="px-3.5 py-2 rounded-full border border-border text-xs font-mono font-semibold text-obsidian disabled:opacity-40 hover:bg-porcelain inline-flex items-center gap-1"
              >
                <span>Next Page</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
