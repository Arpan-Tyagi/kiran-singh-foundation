"use client";

import React, { useState } from "react";
import { Plus, Pencil, Trash2, X, ImagePlus } from "lucide-react";
import { RescuedDog } from "@/lib/data/foundation-data";
import { removeDogAction, upsertDogAction } from "@/actions/admin";
import { compressImageFileToDataUrl } from "@/lib/image-upload";

const EMPTY_DOG: RescuedDog = {
  id: "",
  tagNumber: "",
  name: "",
  breedMix: "Indian Pariah Dog (Desi)",
  estimatedAge: "2 Years",
  gender: "Male",
  rescueLocation: "Allahpur, Prayagraj",
  rescueDate: "2026-12-01",
  zoneIdentifier: "Zone Beta - Main Pack Sanctuary",
  isVaccinatedRabies: true,
  rabiesVaccinationDate: "2026-12-05",
  boosterDueDate: "2027-12-05",
  isSterilized: true,
  dietaryNeeds: "Balanced kibble, boiled rice & protein",
  medicalNotes: "Healthy and active.",
  photoUrl: "/images/dogs-wing.jpg",
};

export default function DogsDeskClient({
  dogs: initialDogs,
}: {
  dogs: RescuedDog[];
}) {
  const [dogs, setDogs] = useState<RescuedDog[]>(initialDogs);
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState<RescuedDog | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const filtered = dogs.filter(
    (d) =>
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.tagNumber.toLowerCase().includes(search.toLowerCase()) ||
      d.rescueLocation.toLowerCase().includes(search.toLowerCase())
  );

  const openAddModal = () => {
    setIsNew(true);
    setError(null);
    setEditing({
      ...EMPTY_DOG,
      id: `dog-${Date.now()}`,
      tagNumber: `KSF-CAN-${String(dogs.length + 1).padStart(3, "0")}`,
    });
  };

  const openEditModal = (d: RescuedDog) => {
    setIsNew(false);
    setError(null);
    setEditing({ ...d });
  };

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editing) return;
    try {
      const dataUrl = await compressImageFileToDataUrl(file);
      setEditing({ ...editing, photoUrl: dataUrl });
    } catch (err: any) {
      setError(err?.message || "Failed to process dog photo.");
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    setError(null);
    try {
      const res = await upsertDogAction(editing);
      if (!res.success || !res.dog) {
        setError(res.error || "Could not save dog record.");
        return;
      }
      setDogs((prev) => {
        const exists = prev.some((p) => p.tagNumber === res.dog!.tagNumber);
        if (exists) {
          return prev.map((p) => (p.tagNumber === res.dog!.tagNumber ? res.dog! : p));
        }
        return [res.dog!, ...prev];
      });
      setEditing(null);
    } catch (err: any) {
      setError(err?.message || "Unexpected error.");
    } finally {
      setSaving(false);
    }
  };

  const handleRemove = async (tagNumber: string) => {
    setError(null);
    const res = await removeDogAction(tagNumber);
    if (res.success) {
      setDogs((prev) => prev.filter((p) => p.tagNumber !== tagNumber));
    } else {
      setError(res.error || "Could not remove dog.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border pb-6">
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-obsidian">
            Wing B: Canines Sanctuary Registry ({dogs.length} Dogs)
          </h2>
          <p className="text-xs text-slate-muted font-mono mt-0.5">
            Add rescued dogs, update medical/vaccine profiles, upload dog photos, or remove records
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search canine..."
            className="w-64 bg-white border border-border rounded-full px-4 py-2 text-xs text-obsidian placeholder:text-slate-muted focus:outline-none focus:border-botanical-emerald shadow-sm"
          />
          <button
            onClick={openAddModal}
            className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-botanical-emerald hover:bg-emerald-700 text-white text-xs font-semibold shadow-sm"
          >
            <Plus className="w-4 h-4" />
            <span>Add Dog</span>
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
                <th className="py-2.5 px-3">Photo &amp; Tag</th>
                <th className="py-2.5 px-3">Name &amp; Details</th>
                <th className="py-2.5 px-3">Sanctuary Zone</th>
                <th className="py-2.5 px-3">Booster Due</th>
                <th className="py-2.5 px-3">Dietary Care</th>
                <th className="py-2.5 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-slate-muted">
              {filtered.map((d) => (
                <tr key={d.id || d.tagNumber} className="hover:bg-porcelain/50 transition-colors">
                  <td className="py-3 px-3">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={d.photoUrl || "/images/dogs-wing.jpg"}
                        alt={d.name}
                        className="w-9 h-9 rounded-xl object-cover border border-border shrink-0"
                      />
                      <span className="font-mono text-botanical-emerald font-semibold">{d.tagNumber}</span>
                    </div>
                  </td>
                  <td className="py-3 px-3 font-medium text-obsidian">
                    <div>{d.name}</div>
                    <div className="text-[10px] text-slate-muted font-mono">
                      {d.gender}, {d.estimatedAge}
                    </div>
                  </td>
                  <td className="py-3 px-3 text-[11px] text-obsidian font-medium">{d.zoneIdentifier}</td>
                  <td className="py-3 px-3 font-mono text-[10px] text-amber-600 font-semibold">
                    {d.boosterDueDate}
                  </td>
                  <td className="py-3 px-3 max-w-xs truncate text-[11px] text-obsidian/80">
                    {d.dietaryNeeds}
                  </td>
                  <td className="py-3 px-3 text-right">
                    <div className="inline-flex items-center gap-2">
                      <button
                        onClick={() => openEditModal(d)}
                        className="px-2.5 py-1 rounded-lg bg-porcelain border border-border hover:border-botanical-emerald text-obsidian text-[11px] font-mono inline-flex items-center gap-1"
                      >
                        <Pencil className="w-3 h-3" />
                        <span>Edit</span>
                      </button>
                      <button
                        onClick={() => handleRemove(d.tagNumber)}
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
                {isNew ? "Add Rescued Dog" : `Edit ${editing.name}`}
              </h3>
              <button onClick={() => setEditing(null)} className="text-slate-muted hover:text-obsidian">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-mono uppercase text-slate-muted mb-1">Tag Number *</label>
                  <input
                    type="text"
                    required
                    disabled={!isNew}
                    value={editing.tagNumber}
                    onChange={(e) => setEditing({ ...editing, tagNumber: e.target.value })}
                    className="w-full bg-porcelain border border-border rounded-xl px-3 py-2 text-xs font-mono text-obsidian disabled:opacity-60"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase text-slate-muted mb-1">Dog Name *</label>
                  <input
                    type="text"
                    required
                    value={editing.name}
                    onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                    className="w-full bg-porcelain border border-border rounded-xl px-3 py-2 text-xs text-obsidian"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-mono uppercase text-slate-muted mb-1">Gender</label>
                  <select
                    value={editing.gender}
                    onChange={(e) => setEditing({ ...editing, gender: e.target.value as "Male" | "Female" })}
                    className="w-full bg-porcelain border border-border rounded-xl px-3 py-2 text-xs text-obsidian"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase text-slate-muted mb-1">Estimated Age</label>
                  <input
                    type="text"
                    value={editing.estimatedAge}
                    onChange={(e) => setEditing({ ...editing, estimatedAge: e.target.value })}
                    className="w-full bg-porcelain border border-border rounded-xl px-3 py-2 text-xs text-obsidian"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase text-slate-muted mb-1">Booster Due</label>
                  <input
                    type="text"
                    value={editing.boosterDueDate}
                    onChange={(e) => setEditing({ ...editing, boosterDueDate: e.target.value })}
                    className="w-full bg-porcelain border border-border rounded-xl px-3 py-2 text-xs font-mono text-obsidian"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-slate-muted mb-1">Sanctuary Zone</label>
                <select
                  value={editing.zoneIdentifier}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      zoneIdentifier: e.target.value as RescuedDog["zoneIdentifier"],
                    })
                  }
                  className="w-full bg-porcelain border border-border rounded-xl px-3 py-2 text-xs text-obsidian"
                >
                  <option value="Zone Alpha - Critical Care & Quarantine">Zone Alpha - Critical Care &amp; Quarantine</option>
                  <option value="Zone Beta - Main Pack Sanctuary">Zone Beta - Main Pack Sanctuary</option>
                  <option value="Zone Gamma - Senior & Palliative Run">Zone Gamma - Senior &amp; Palliative Run</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-slate-muted mb-1">Dietary Needs</label>
                <input
                  type="text"
                  value={editing.dietaryNeeds}
                  onChange={(e) => setEditing({ ...editing, dietaryNeeds: e.target.value })}
                  className="w-full bg-porcelain border border-border rounded-xl px-3 py-2 text-xs text-obsidian"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-slate-muted mb-1">
                  Dog Photo (Upload or URL)
                </label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <label className="px-3 py-2 rounded-xl bg-porcelain border border-border text-xs font-mono text-obsidian cursor-pointer inline-flex items-center gap-1.5 hover:border-botanical-emerald shrink-0">
                    <ImagePlus className="w-4 h-4 text-botanical-emerald" />
                    <span>Upload Photo</span>
                    <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
                  </label>
                  <input
                    type="text"
                    value={editing.photoUrl}
                    onChange={(e) => setEditing({ ...editing, photoUrl: e.target.value })}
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
                  {saving ? "Saving..." : "Save to Live Sanctuary"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
