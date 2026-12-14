import React from "react";
import Link from "next/link";
import { Megaphone, ArrowUpRight } from "lucide-react";
import type { AnnouncementAdRecord } from "@/lib/d1";

export default function AnnouncementsAndAdsBanner({
  items,
}: {
  items: AnnouncementAdRecord[];
}) {
  if (!items || items.length === 0) return null;

  return (
    <section className="py-6 px-4 md:px-8 bg-amber-50/70 border-y border-lion-gold/30">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="bg-white border border-lion-gold/30 rounded-2xl p-4 sm:p-5 shadow-sm flex flex-col sm:flex-row items-start sm:items-center gap-4"
          >
            {item.image_url ? (
              <img
                src={item.image_url}
                alt={item.title}
                className="w-full sm:w-24 h-24 object-cover rounded-xl border border-border shrink-0"
              />
            ) : (
              <div className="w-12 h-12 rounded-xl bg-lion-gold/15 text-lion-gold-dark flex items-center justify-center shrink-0">
                <Megaphone className="w-5 h-5" />
              </div>
            )}

            <div className="flex-1 space-y-1">
              <span className="font-mono text-[10px] uppercase tracking-wider font-bold text-lion-gold-dark">
                {item.kind === "ad" ? "Featured Partner / Ad" : "Official Announcement"}
              </span>
              <h3 className="font-serif text-base font-bold text-obsidian">{item.title}</h3>
              <p className="text-xs text-slate font-sans">{item.body}</p>
            </div>

            {item.cta_label && item.cta_href && /^(https?:\/\/|\/|#)/i.test(item.cta_href.trim()) && (
              <Link
                href={item.cta_href.trim()}
                className="px-4 py-2 rounded-full bg-lion-gold hover:bg-lion-gold-light text-white text-xs font-mono font-semibold inline-flex items-center gap-1 shrink-0 transition-all"
              >
                <span>{item.cta_label}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
