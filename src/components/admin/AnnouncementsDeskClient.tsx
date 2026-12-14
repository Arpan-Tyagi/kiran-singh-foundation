"use client";

import React, { useState } from "react";
import {
  Megaphone,
  Plus,
  Trash2,
  Eye,
  EyeOff,
  ImagePlus,
  X,
  ArrowUpRight,
} from "lucide-react";
import {
  createAnnouncementOrAdAction,
  deleteAnnouncementOrAdAction,
  toggleAnnouncementOrAdAction,
} from "@/actions/admin";
import type { AnnouncementAdRecord } from "@/lib/d1";
import { compressImageFileToDataUrl } from "@/lib/image-upload";

export default function AnnouncementsDeskClient({
  initialItems,
}: {
  initialItems: AnnouncementAdRecord[];
}) {
  const [items, setItems] = useState<AnnouncementAdRecord[]>(initialItems);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [kind, setKind] = useState<"announcement" | "ad">("announcement");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [ctaLabel, setCtaLabel] = useState("");
  const [ctaHref, setCtaHref] = useState("");
  const [isPublished, setIsPublished] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await compressImageFileToDataUrl(file);
      setImageUrl(dataUrl);
    } catch (err: any) {
      setError(err?.message || "Could not process image.");
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const res = await createAnnouncementOrAdAction({
        kind,
        title,
        body,
        image_url: imageUrl || null,
        cta_label: ctaLabel || null,
        cta_href: ctaHref || null,
        is_published: isPublished,
      });
      if (!res.success || !res.item) {
        setError(res.error || "Failed to publish.");
        return;
      }
      setItems([res.item, ...items]);
      setIsModalOpen(false);
      setTitle("");
      setBody("");
      setImageUrl("");
      setCtaLabel("");
      setCtaHref("");
    } catch (err: any) {
      setError(err?.message || "Unexpected error.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggle = async (id: string, nextPublished: boolean) => {
    const res = await toggleAnnouncementOrAdAction(id, nextPublished);
    if (res.success) {
      setItems((prev) =>
        prev.map((item) => (item.id === id ? { ...item, is_published: nextPublished } : item))
      );
    }
  };

  const handleDelete = async (id: string) => {
    const res = await deleteAnnouncementOrAdAction(id);
    if (res.success) {
      setItems((prev) => prev.filter((item) => item.id !== id));
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border pb-6">
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-obsidian">
            Announcements &amp; Ads Studio
          </h2>
          <p className="text-xs text-slate-muted font-mono mt-0.5">
            Publish institutional announcements or sponsor/partner ads live on the homepage, or unpublish/remove anytime
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center space-x-2 px-6 py-3 rounded-full bg-lion-gold hover:bg-lion-gold-light text-white font-sans font-semibold text-xs transition-all shadow-md"
        >
          <Plus className="w-4 h-4" />
          <span>New Announcement / Ad</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {items.map((item) => (
          <div
            key={item.id}
            className={`bg-white border rounded-2xl p-5 shadow-card flex flex-col justify-between gap-4 ${
              item.is_published ? "border-emerald-300" : "border-border opacity-80"
            }`}
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span
                  className={`px-2.5 py-0.5 rounded-full uppercase font-bold ${
                    item.kind === "ad"
                      ? "bg-amber-50 text-amber-800 border border-amber-200"
                      : "bg-lion-gold/15 text-lion-gold-dark border border-lion-gold/30"
                  }`}
                >
                  {item.kind === "ad" ? "Sponsored / Ad" : "Announcement"}
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded-full font-semibold ${
                    item.is_published
                      ? "bg-emerald-50 text-botanical-emerald border border-emerald-200"
                      : "bg-gray-100 text-slate-muted"
                  }`}
                >
                  {item.is_published ? "Live on Site" : "Unpublished"}
                </span>
              </div>

              {item.image_url && (
                <img
                  src={item.image_url}
                  alt={item.title}
                  className="w-full h-36 object-cover rounded-xl border border-border"
                />
              )}

              <h3 className="font-serif text-lg font-bold text-obsidian">{item.title}</h3>
              <p className="text-xs text-slate-muted font-sans">{item.body}</p>

              {item.cta_label && item.cta_href && (
                <div className="text-xs font-mono text-lion-gold-dark flex items-center gap-1">
                  <span>CTA: {item.cta_label} ({item.cta_href})</span>
                  <ArrowUpRight className="w-3 h-3" />
                </div>
              )}
            </div>

            <div className="pt-3 border-t border-border flex items-center justify-between gap-2">
              <button
                onClick={() => handleToggle(item.id, !item.is_published)}
                className="px-3.5 py-1.5 rounded-xl bg-porcelain border border-border text-xs font-mono text-obsidian hover:border-lion-gold flex items-center gap-1.5"
              >
                {item.is_published ? (
                  <>
                    <EyeOff className="w-3.5 h-3.5" />
                    <span>Unpublish</span>
                  </>
                ) : (
                  <>
                    <Eye className="w-3.5 h-3.5 text-botanical-emerald" />
                    <span>Publish Live</span>
                  </>
                )}
              </button>

              <button
                onClick={() => handleDelete(item.id)}
                className="px-3.5 py-1.5 rounded-xl bg-red-50 border border-red-200 text-crimson-alert hover:bg-red-100 text-xs font-mono flex items-center gap-1.5"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Remove</span>
              </button>
            </div>
          </div>
        ))}

        {items.length === 0 && (
          <div className="col-span-full py-16 text-center bg-white border border-border rounded-2xl text-slate-muted font-mono text-sm flex flex-col items-center gap-2">
            <Megaphone className="w-8 h-8 text-lion-gold/60" />
            <span>No announcements or ads created yet.</span>
          </div>
        )}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-obsidian/60 backdrop-blur-sm">
          <div className="bg-white border border-border rounded-3xl w-full max-w-xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-border pb-4">
              <h3 className="font-serif text-xl font-bold text-obsidian">
                Publish Announcement or Ad
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-muted hover:text-obsidian">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreate} className="space-y-4">
              <div className="grid grid-cols-2 gap-2">
                {(["announcement", "ad"] as const).map((k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setKind(k)}
                    className={`py-2 px-3 rounded-xl text-xs font-mono border ${
                      kind === k
                        ? "bg-lion-gold/15 border-lion-gold-dark text-lion-gold-dark font-semibold"
                        : "bg-porcelain border-border text-slate-muted"
                    }`}
                  >
                    {k === "announcement" ? "Announcement" : "Ad / Banner"}
                  </button>
                ))}
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-slate-muted mb-1">Title *</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-porcelain border border-border rounded-xl px-3 py-2 text-xs text-obsidian"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-slate-muted mb-1">Message Body *</label>
                <textarea
                  rows={3}
                  required
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  className="w-full bg-porcelain border border-border rounded-xl p-3 text-xs text-obsidian"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-slate-muted mb-1">
                  Photo / Banner Image (Upload or URL)
                </label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <label className="px-3 py-2 rounded-xl bg-porcelain border border-border text-xs font-mono text-obsidian cursor-pointer inline-flex items-center gap-1.5 hover:border-lion-gold shrink-0">
                    <ImagePlus className="w-4 h-4 text-lion-gold-dark" />
                    <span>Upload Photo</span>
                    <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
                  </label>
                  <input
                    type="text"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="Or paste /images/... or https://..."
                    className="flex-1 bg-porcelain border border-border rounded-xl px-3 py-2 text-xs font-mono text-obsidian"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-mono uppercase text-slate-muted mb-1">Button Label</label>
                  <input
                    type="text"
                    value={ctaLabel}
                    onChange={(e) => setCtaLabel(e.target.value)}
                    placeholder="e.g. Apply Now"
                    className="w-full bg-porcelain border border-border rounded-xl px-3 py-2 text-xs text-obsidian"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase text-slate-muted mb-1">Button Link</label>
                  <input
                    type="text"
                    value={ctaHref}
                    onChange={(e) => setCtaHref(e.target.value)}
                    placeholder="e.g. /events or /donate"
                    className="w-full bg-porcelain border border-border rounded-xl px-3 py-2 text-xs font-mono text-obsidian"
                  />
                </div>
              </div>

              <label className="flex items-center gap-2 text-xs font-mono text-obsidian cursor-pointer">
                <input
                  type="checkbox"
                  checked={isPublished}
                  onChange={(e) => setIsPublished(e.target.checked)}
                />
                <span>Publish live immediately on website</span>
              </label>

              {error && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-mono text-crimson-alert">
                  {error}
                </div>
              )}

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-full border border-border text-xs font-mono text-slate-muted"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-6 py-2 rounded-full bg-botanical-emerald text-white text-xs font-semibold disabled:opacity-50"
                >
                  {submitting ? "Saving..." : "Save & Publish"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
