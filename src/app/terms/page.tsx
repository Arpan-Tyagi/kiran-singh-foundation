import type { Metadata } from "next";
import Link from "next/link";
import { FileText, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Terms of Service & 80G Policy | Kiran Singh Foundation",
  description:
    "Terms of service, Section 80G donation & refund rules, and academic monograph usage guidelines for Kiran Singh Foundation, Prayagraj.",
  alternates: {
    canonical: "https://kiransinghfoundation.org/terms",
  },
  openGraph: {
    title: "Terms of Service & 80G Policy | Kiran Singh Foundation",
    description:
      "Official terms, Section 80G receipt verification rules, and scholarly publication guidelines for Kiran Singh Foundation.",
    url: "https://kiransinghfoundation.org/terms",
    type: "website",
  },
};

export default function TermsPage() {
  return (
    <main className="py-16 md:py-24 px-4 md:px-8 max-w-4xl mx-auto space-y-10 bg-porcelain">
      <div className="space-y-4 border-b border-border pb-8">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-border text-[11px] font-mono uppercase tracking-wider text-lion-gold-dark font-semibold">
          <FileText className="w-3.5 h-3.5" />
          <span>Institutional Governance &bull; Indian Trust Act 1882</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-obsidian leading-tight">
          Terms of Service &amp; 80G Policy
        </h1>
        <p className="text-sm text-slate font-mono">
          Effective Date: 15 December 2026 &bull; Registered Office: Prayagraj 211006, Uttar Pradesh
        </p>
      </div>

      <div className="bg-white border border-border rounded-3xl p-6 sm:p-10 shadow-card space-y-8 text-sm sm:text-base text-slate leading-relaxed font-sans">
        <section className="space-y-3">
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-obsidian">
            1. Charitable Contributions &amp; Section 80G Receipts
          </h2>
          <p>
            All donations to <strong>Kiran Singh Foundation</strong> (HDFC Bank Naya Katra A/C{" "}
            <code className="font-mono text-xs">50200119758811</code>, IFSC{" "}
            <code className="font-mono text-xs">HDFC0004664</code>, or verified SmartHub Vyapar UPI TID{" "}
            <code className="font-mono text-xs">82215825</code>) are voluntary, non-refundable charitable endowments
            applied across our four operational wings. Provisional 80G receipts are subject to bank/UTR verification by
            our Finance Directorate prior to annual CBDT Form 10BE issuance.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-obsidian">
            2. Academic Monographs, Research &amp; Press Archives
          </h2>
          <p>
            Peer-reviewed journal papers (<code className="font-mono text-xs">ISSN 2583-6633</code>), plagiarism-audited
            student working papers, and scholar monographs published on{" "}
            <code className="font-mono text-xs">/blogs</code> and <code className="font-mono text-xs">/research</code>{" "}
            may be cited for non-commercial educational and policy research with full attribution to the respective
            authors and Kiran Singh Foundation.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-obsidian">
            3. Emergency Rescue &amp; Governing Law
          </h2>
          <p>
            Emergency rescue dispatches (<code className="font-mono text-xs">/emergency</code>) operate on a best-effort
            community triage basis within Prayagraj, Uttar Pradesh. These terms are governed by the laws of India, with
            jurisdiction in Prayagraj, Uttar Pradesh.
          </p>
        </section>

        <div className="pt-4 border-t border-border flex flex-wrap items-center justify-between gap-4 text-xs font-mono">
          <Link href="/privacy-policy" className="text-lion-gold-dark hover:underline inline-flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Read Privacy Policy &amp; DPDP Notice</span>
          </Link>
          <Link href="/" className="text-obsidian hover:text-lion-gold-dark hover:underline">
            Return to Homepage &rarr;
          </Link>
        </div>
      </div>
    </main>
  );
}
