"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  AlertTriangle,
  Clock,
  Search,
  ReceiptIndianRupee,
  ShieldCheck,
  Phone,
  Mail,
} from "lucide-react";
import { verifyDonationInvoiceAction } from "@/actions/admin";
import type { DonationInvoiceRecord } from "@/lib/d1";

export default function DonationsDeskClient({
  initialInvoices,
}: {
  initialInvoices: DonationInvoiceRecord[];
}) {
  const [invoices, setInvoices] = useState<DonationInvoiceRecord[]>(initialInvoices);
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [actionError, setActionError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  const filtered = invoices.filter((inv) => {
    const matchesStatus =
      statusFilter === "all" || inv.verification_status === statusFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      inv.donor_name.toLowerCase().includes(q) ||
      inv.receipt_number.toLowerCase().includes(q) ||
      inv.donor_pan.toLowerCase().includes(q) ||
      inv.transaction_id.toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  const totalVerifiedAmount = invoices
    .filter((i) => i.verification_status === "verified")
    .reduce((sum, i) => sum + Number(i.amount || 0), 0);

  const pendingCount = invoices.filter(
    (i) => i.verification_status === "pending_verification"
  ).length;

  const handleVerifyStatus = async (
    id: string,
    status: DonationInvoiceRecord["verification_status"]
  ) => {
    setBusyId(id);
    setActionError(null);
    try {
      const res = await verifyDonationInvoiceAction(id, status);
      if (!res.success) {
        setActionError("Authorization failed or could not update invoice status.");
        return;
      }
      setInvoices((prev) =>
        prev.map((inv) =>
          inv.id === id
            ? {
                ...inv,
                verification_status: status,
                verified_at: status === "verified" ? new Date().toISOString() : null,
              }
            : inv
        )
      );
    } catch (err: any) {
      setActionError(err?.message || "Failed to update invoice verification status.");
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border pb-6">
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-obsidian">
            Section 80G Donation Invoices & Verification
          </h2>
          <p className="text-xs text-slate-muted font-mono mt-0.5">
            Verify donor PAN, HDFC SmartHub / UPI UTR numbers, and provisional 80G tax receipts
          </p>
        </div>

        <div className="flex items-center gap-3 font-mono text-xs">
          <div className="px-4 py-2 rounded-2xl bg-emerald-50 border border-emerald-200 text-botanical-emerald font-semibold">
            Verified: ₹{totalVerifiedAmount.toLocaleString("en-IN")}
          </div>
          <div className="px-4 py-2 rounded-2xl bg-amber-50 border border-amber-200 text-amber-800 font-semibold">
            Pending: {pendingCount}
          </div>
        </div>
      </div>

      {/* Filters + Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: "all", label: `All (${invoices.length})` },
            { id: "pending_verification", label: "Pending Verification" },
            { id: "verified", label: "Verified" },
            { id: "flagged", label: "Flagged" },
          ].map((chip) => (
            <button
              key={chip.id}
              onClick={() => setStatusFilter(chip.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all ${
                statusFilter === chip.id
                  ? "bg-lion-gold text-white font-semibold shadow-sm"
                  : "bg-white border border-border text-slate-muted hover:text-obsidian"
              }`}
            >
              {chip.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-muted absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search PAN, UTR, Receipt #..."
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-white border border-border text-xs font-mono focus:outline-none focus:border-lion-gold"
          />
        </div>
      </div>

      {actionError && (
        <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-mono text-crimson-alert">
          {actionError}
        </div>
      )}

      {/* Invoices List */}
      <div className="space-y-4">
        {filtered.map((inv) => (
          <div
            key={inv.id}
            className={`bg-white rounded-2xl p-6 border shadow-card transition-all ${
              inv.verification_status === "verified"
                ? "border-emerald-300"
                : inv.verification_status === "flagged"
                ? "border-red-300"
                : "border-border"
            }`}
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-2.5 flex-1">
                <div className="flex flex-wrap items-center gap-2.5 text-[11px] font-mono">
                  <span className="px-2.5 py-0.5 rounded-full bg-porcelain border border-border font-bold text-obsidian">
                    {inv.receipt_number}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full uppercase font-bold ${
                      inv.verification_status === "verified"
                        ? "bg-emerald-50 text-botanical-emerald border border-emerald-200"
                        : inv.verification_status === "flagged"
                        ? "bg-red-50 text-crimson-alert border border-red-200"
                        : "bg-amber-50 text-amber-700 border border-amber-200"
                    }`}
                  >
                    {inv.verification_status.replace("_", " ")}
                  </span>
                  <span className="text-slate-muted">{inv.donation_date}</span>
                  <span className="text-slate-muted">&bull; {inv.financial_year}</span>
                </div>

                <div className="flex flex-wrap items-baseline gap-3">
                  <h3 className="font-serif text-lg font-bold text-obsidian">
                    {inv.donor_name}
                  </h3>
                  <span className="font-mono text-base font-bold text-botanical-emerald">
                    ₹{Number(inv.amount).toLocaleString("en-IN")}
                  </span>
                  <span className="text-xs font-mono text-slate-muted">
                    PAN: <strong className="text-obsidian">{inv.donor_pan}</strong>
                  </span>
                  <span className="text-xs font-mono text-slate-muted">
                    UTR: <strong className="text-obsidian">{inv.transaction_id}</strong>
                  </span>
                </div>

                <p className="text-xs font-sans text-slate-muted">
                  Wing: <span className="text-obsidian font-medium">{inv.wing_preference}</span> &bull; Address: {inv.donor_address}
                </p>

                <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-muted">
                  <span className="flex items-center gap-1">
                    <Phone className="w-3.5 h-3.5 text-lion-gold" />
                    {inv.donor_phone}
                  </span>
                  <span className="flex items-center gap-1">
                    <Mail className="w-3.5 h-3.5 text-lion-gold" />
                    {inv.donor_email}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  disabled={busyId === inv.id}
                  onClick={() => handleVerifyStatus(inv.id, "verified")}
                  className="px-4 py-2 rounded-xl bg-botanical-emerald hover:bg-emerald-700 text-white text-xs font-mono font-semibold flex items-center gap-1.5 transition-all disabled:opacity-50"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Verify Invoice</span>
                </button>
                <button
                  disabled={busyId === inv.id}
                  onClick={() => handleVerifyStatus(inv.id, "flagged")}
                  className="px-3.5 py-2 rounded-xl bg-red-50 hover:bg-red-100 border border-red-200 text-crimson-alert text-xs font-mono font-semibold flex items-center gap-1.5 transition-all disabled:opacity-50"
                >
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>Flag</span>
                </button>
                {inv.verification_status !== "pending_verification" && (
                  <button
                    disabled={busyId === inv.id}
                    onClick={() => handleVerifyStatus(inv.id, "pending_verification")}
                    className="px-3 py-2 rounded-xl bg-porcelain border border-border text-slate-muted hover:text-obsidian text-xs font-mono flex items-center gap-1 transition-all disabled:opacity-50"
                  >
                    <Clock className="w-3.5 h-3.5" />
                    <span>Reset</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="py-16 text-center bg-white border border-border rounded-2xl text-slate-muted font-mono text-sm flex flex-col items-center gap-2">
            <ReceiptIndianRupee className="w-8 h-8 text-lion-gold/60" />
            <span>No 80G donation invoices match the current filter.</span>
          </div>
        )}
      </div>
    </div>
  );
}
