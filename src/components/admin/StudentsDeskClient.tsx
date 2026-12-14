"use client";

import React, { useState } from "react";
import { Plus, Pencil, Trash2, X, ImagePlus } from "lucide-react";
import { StudentScholar, STUDENT_COHORT_SUMMARY_2026_27 } from "@/lib/data/foundation-data";
import { removeStudentAction, upsertStudentAction } from "@/actions/admin";
import { compressImageFileToDataUrl } from "@/lib/image-upload";

const EMPTY_STUDENT: StudentScholar = {
  id: "",
  scholarId: "",
  fullName: "",
  teamNumber: 1,
  teamName: "Team 1 (Unnaati & Shiksha)",
  teamRole: "Member",
  teamRank: 1,
  photoUrl: "",
  academicDiscipline: "Law / Humanities",
  institution: "University of Allahabad",
  cohortYear: 2026,
  softSkillsTrack: ["Executive Communication", "Public Discourse", "Analytical Reasoning"],
  internshipStatus: "winter_intern",
  internshipTerm: "2nd Winter Internship (2026-27)",
  internshipPlacement: "KSF Research Wing",
  expensesAndStipendCovered: true,
  attendanceRate: 100,
  emergencyContactPhone: "+91 96709 70750",
  notes: "",
};

export default function StudentsDeskClient({
  scholars: initialScholars,
}: {
  scholars: StudentScholar[];
}) {
  const [scholars, setScholars] = useState<StudentScholar[]>(initialScholars);
  const [search, setSearch] = useState("");
  const [teamFilter, setTeamFilter] = useState("all");
  const [editing, setEditing] = useState<StudentScholar | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const filtered = scholars.filter((s) => {
    const q = search.toLowerCase().trim();
    const matchesSearch =
      !q ||
      s.fullName.toLowerCase().includes(q) ||
      s.scholarId.toLowerCase().includes(q) ||
      (s.teamName || "").toLowerCase().includes(q) ||
      (s.teamRole || "").toLowerCase().includes(q) ||
      s.academicDiscipline.toLowerCase().includes(q);
    const matchesTeam =
      teamFilter === "all" || String(s.teamNumber || "") === teamFilter;
    return matchesSearch && matchesTeam;
  });

  const openAddModal = () => {
    setIsNew(true);
    setError(null);
    setEditing({
      ...EMPTY_STUDENT,
      id: `stu-${Date.now()}`,
      scholarId: `KSF-STU-${String(scholars.length + 1).padStart(3, "0")}`,
    });
  };

  const openEditModal = (s: StudentScholar) => {
    setIsNew(false);
    setError(null);
    setEditing({ ...s });
  };

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editing) return;
    try {
      const dataUrl = await compressImageFileToDataUrl(file);
      setEditing({ ...editing, photoUrl: dataUrl });
    } catch (err: any) {
      setError(err?.message || "Failed to process photo.");
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    setError(null);
    try {
      const res = await upsertStudentAction(editing);
      if (!res.success || !res.student) {
        setError(res.error || "Could not save scholar.");
        return;
      }
      setScholars((prev) => {
        const exists = prev.some((p) => p.scholarId === res.student!.scholarId);
        if (exists) {
          return prev.map((p) =>
            p.scholarId === res.student!.scholarId ? res.student! : p
          );
        }
        return [res.student!, ...prev];
      });
      setEditing(null);
    } catch (err: any) {
      setError(err?.message || "Unexpected error.");
    } finally {
      setSaving(false);
    }
  };

  const handleRemove = async (scholarId: string) => {
    setError(null);
    const res = await removeStudentAction(scholarId);
    if (res.success) {
      setScholars((prev) => prev.filter((p) => p.scholarId !== scholarId));
    } else {
      setError(res.error || "Could not remove member.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-border pb-6">
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-obsidian">
            Wing A: KSF Student Team &amp; Interns ({scholars.length} Records)
          </h2>
          <p className="text-xs text-slate-muted font-mono mt-1">
            Sanctioned Cohort: <strong className="text-obsidian">{STUDENT_COHORT_SUMMARY_2026_27.allottedStrength}</strong> &bull; Add members/interns, edit team &amp; roles, upload photos, or remove records
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            value={teamFilter}
            onChange={(e) => setTeamFilter(e.target.value)}
            aria-label="Filter by Team"
            className="bg-white border border-border rounded-full px-4 py-2 text-xs text-obsidian font-mono focus:outline-none focus:border-lion-gold shadow-sm"
          >
            <option value="all">All 4 Teams</option>
            <option value="1">Team 1: Unnaati &amp; Shiksha</option>
            <option value="2">Team 2: Vaishnavi &amp; Navyanshi</option>
            <option value="3">Team 3: Prateeksha &amp; Rohini</option>
            <option value="4">Team 4: Shubhangi</option>
          </select>

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search student or team..."
            className="w-56 bg-white border border-border rounded-full px-4 py-2 text-xs text-obsidian placeholder:text-slate-muted focus:outline-none focus:border-lion-gold shadow-sm"
          />

          <button
            onClick={openAddModal}
            className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-lion-gold hover:bg-lion-gold-light text-white text-xs font-semibold shadow-sm"
          >
            <Plus className="w-4 h-4" />
            <span>Add Member / Intern</span>
          </button>
        </div>
      </div>

      {error && (
        <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-mono text-crimson-alert">
          {error}
        </div>
      )}

      <div className="bg-white border border-border rounded-2xl shadow-card p-6">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-sans">
            <thead>
              <tr className="border-b border-border text-[10px] font-mono uppercase text-slate-muted bg-porcelain/60">
                <th className="py-2.5 px-3">Photo &amp; ID</th>
                <th className="py-2.5 px-3">Team</th>
                <th className="py-2.5 px-3">Student / Intern Name</th>
                <th className="py-2.5 px-3">Role &amp; Track</th>
                <th className="py-2.5 px-3">Institution</th>
                <th className="py-2.5 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-slate-muted">
              {filtered.map((s) => (
                <tr key={s.id || s.scholarId} className="hover:bg-porcelain/50 transition-colors">
                  <td className="py-3 px-3">
                    <div className="flex items-center gap-2.5">
                      {s.photoUrl ? (
                        <img
                          src={s.photoUrl}
                          alt={s.fullName}
                          className="w-8 h-8 rounded-full object-cover border border-lion-gold/40 shrink-0"
                        />
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-porcelain border border-border flex items-center justify-center font-mono text-[10px] text-obsidian shrink-0">
                          {s.fullName.slice(0, 2).toUpperCase()}
                        </div>
                      )}
                      <span className="font-mono text-lion-gold-dark font-semibold">{s.scholarId}</span>
                    </div>
                  </td>
                  <td className="py-3 px-3 font-mono text-[11px] text-obsidian">
                    <div>Team {s.teamNumber || 1}</div>
                    <div className="text-[10px] text-slate">{s.teamName}</div>
                  </td>
                  <td className="py-3 px-3 font-semibold text-obsidian">{s.fullName}</td>
                  <td className="py-3 px-3">
                    <span className="whitespace-nowrap font-mono text-[10px] uppercase px-2.5 py-0.5 rounded-full bg-gray-100 text-obsidian border border-border font-semibold">
                      {s.teamRole || "Member"}
                    </span>
                    <div className="text-[10px] text-slate mt-1">{s.internshipStatus.replace("_", " ")}</div>
                  </td>
                  <td className="py-3 px-3 text-[11px]">{s.institution}</td>
                  <td className="py-3 px-3 text-right">
                    <div className="inline-flex items-center gap-2">
                      <button
                        onClick={() => openEditModal(s)}
                        className="px-2.5 py-1 rounded-lg bg-porcelain border border-border hover:border-lion-gold text-obsidian text-[11px] font-mono inline-flex items-center gap-1"
                      >
                        <Pencil className="w-3 h-3" />
                        <span>Edit</span>
                      </button>
                      <button
                        onClick={() => handleRemove(s.scholarId)}
                        className="px-2.5 py-1 rounded-lg bg-red-50 border border-red-200 hover:bg-red-100 text-crimson-alert text-[11px] font-mono inline-flex items-center gap-1"
                      >
                        <Trash2 className="w-3 h-3" />
                        <span>Remove</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-obsidian/60 backdrop-blur-sm">
          <div className="bg-white border border-border rounded-3xl w-full max-w-xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-border pb-4">
              <h3 className="font-serif text-xl font-bold text-obsidian">
                {isNew ? "Add Student Member / Intern" : `Edit ${editing.fullName}`}
              </h3>
              <button onClick={() => setEditing(null)} className="text-slate-muted hover:text-obsidian">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-mono uppercase text-slate-muted mb-1">Scholar ID *</label>
                  <input
                    type="text"
                    required
                    disabled={!isNew}
                    value={editing.scholarId}
                    onChange={(e) => setEditing({ ...editing, scholarId: e.target.value })}
                    className="w-full bg-porcelain border border-border rounded-xl px-3 py-2 text-xs font-mono text-obsidian disabled:opacity-60"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase text-slate-muted mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={editing.fullName}
                    onChange={(e) => setEditing({ ...editing, fullName: e.target.value })}
                    className="w-full bg-porcelain border border-border rounded-xl px-3 py-2 text-xs text-obsidian"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-mono uppercase text-slate-muted mb-1">Team #</label>
                  <select
                    value={editing.teamNumber || 1}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        teamNumber: Number(e.target.value) as 1 | 2 | 3 | 4,
                        teamName: `Team ${e.target.value}`,
                      })
                    }
                    className="w-full bg-porcelain border border-border rounded-xl px-3 py-2 text-xs text-obsidian"
                  >
                    <option value={1}>Team 1</option>
                    <option value={2}>Team 2</option>
                    <option value={3}>Team 3</option>
                    <option value={4}>Team 4</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase text-slate-muted mb-1">Team Role</label>
                  <select
                    value={editing.teamRole || "Member"}
                    onChange={(e) =>
                      setEditing({ ...editing, teamRole: e.target.value as StudentScholar["teamRole"] })
                    }
                    className="w-full bg-porcelain border border-border rounded-xl px-3 py-2 text-xs text-obsidian"
                  >
                    <option value="HSM">HSM</option>
                    <option value="Dy. HSM">Dy. HSM</option>
                    <option value="Team Leader">Team Leader</option>
                    <option value="Member">Member</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase text-slate-muted mb-1">Internship Track</label>
                  <select
                    value={editing.internshipStatus}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        internshipStatus: e.target.value as StudentScholar["internshipStatus"],
                      })
                    }
                    className="w-full bg-porcelain border border-border rounded-xl px-3 py-2 text-xs text-obsidian"
                  >
                    <option value="winter_intern">Winter Intern</option>
                    <option value="summer_intern">Summer Intern</option>
                    <option value="upcoming">Upcoming</option>
                    <option value="completed">Completed</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-mono uppercase text-slate-muted mb-1">Institution *</label>
                  <input
                    type="text"
                    required
                    value={editing.institution}
                    onChange={(e) => setEditing({ ...editing, institution: e.target.value })}
                    className="w-full bg-porcelain border border-border rounded-xl px-3 py-2 text-xs text-obsidian"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase text-slate-muted mb-1">Discipline *</label>
                  <input
                    type="text"
                    required
                    value={editing.academicDiscipline}
                    onChange={(e) => setEditing({ ...editing, academicDiscipline: e.target.value })}
                    className="w-full bg-porcelain border border-border rounded-xl px-3 py-2 text-xs text-obsidian"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-slate-muted mb-1">
                  Member / Intern Photo (Upload or URL)
                </label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <label className="px-3 py-2 rounded-xl bg-porcelain border border-border text-xs font-mono text-obsidian cursor-pointer inline-flex items-center gap-1.5 hover:border-lion-gold shrink-0">
                    <ImagePlus className="w-4 h-4 text-lion-gold-dark" />
                    <span>Upload Photo</span>
                    <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
                  </label>
                  <input
                    type="text"
                    value={editing.photoUrl || ""}
                    onChange={(e) => setEditing({ ...editing, photoUrl: e.target.value })}
                    placeholder="/images/office-bearers/... or https://..."
                    className="flex-1 bg-porcelain border border-border rounded-xl px-3 py-2 text-xs font-mono text-obsidian"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="px-4 py-2 rounded-full border border-border text-xs font-mono text-slate-muted"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-6 py-2 rounded-full bg-botanical-emerald text-white text-xs font-semibold disabled:opacity-50"
                >
                  {saving ? "Saving..." : "Save to Live Roster"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
