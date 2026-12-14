import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, Lock, FileText, Mail } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy & DPDP Notice | Kiran Singh Foundation",
  description:
    "How Kiran Singh Foundation handles donor PAN/80G records, student scholar data, emergency rescue reports, and cookies under India's DPDP Act 2023.",
  alternates: {
    canonical: "https://kiransinghfoundation.org/privacy-policy",
  },
  openGraph: {
    title: "Privacy Policy & DPDP Notice | Kiran Singh Foundation",
    description:
      "Data protection, Section 80G PAN confidentiality, and DPDP Act 2023 compliance at Kiran Singh Foundation, Prayagraj.",
    url: "https://kiransinghfoundation.org/privacy-policy",
    type: "website",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <main className="py-16 md:py-24 px-4 md:px-8 max-w-4xl mx-auto space-y-10 bg-porcelain">
      <div className="space-y-4 border-b border-border pb-8">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-border text-[11px] font-mono uppercase tracking-wider text-lion-gold-dark font-semibold">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>India DPDP Act 2023 &bull; Statutory Privacy Notice</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-obsidian leading-tight">
          Privacy Policy &amp; Data Protection
        </h1>
        <p className="text-sm text-slate font-mono">
          Effective Date: 15 December 2026 &bull; Trust PAN: AAGTK3961N &bull; CSR: CSR00110895
        </p>
      </div>

      <div className="bg-white border border-border rounded-3xl p-6 sm:p-10 shadow-card space-y-8 text-sm sm:text-base text-slate leading-relaxed font-sans">
        <section className="space-y-3">
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-obsidian flex items-center gap-2">
            <Lock className="w-5 h-5 text-lion-gold-dark" />
            <span>1. Scope &amp; Data Fiduciary Identity</span>
          </h2>
          <p>
            <strong>Kiran Singh Foundation</strong> (public charitable trust registered under the Indian Trust Act of 1882,
            headquartered at <strong>191/C, Tilak Nagar Allahpur, Prayagraj 211006, Uttar Pradesh, India</strong>) acts as
            the Data Fiduciary under the <strong>Digital Personal Data Protection (DPDP) Act, 2023</strong> for all
            personal data submitted through <code className="font-mono text-xs">kiransinghfoundation.org</code>.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-obsidian">
            2. Personal Data We Collect &amp; Purpose
          </h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>Section 80G Donation &amp; Tax Receipt Records:</strong> Donor name, PAN, email, phone number,
              postal address, contribution amount, and UPI/HDFC UTR reference—collected strictly to verify contributions
              and issue statutory Section 80G / CBDT Form 10BD receipts under URN <code className="font-mono text-xs">AAGTK3961NE20261</code>.
            </li>
            <li>
              <strong>Student Internship &amp; Volunteer Applications:</strong> Applicant name, phone number, email,
              academic background, and mentorship notes—used solely for cohort selection and supervision. Sensitive
              contact fields are excluded from all public web pages.
            </li>
            <li>
              <strong>24/7 Emergency Canine Rescue Dispatch:</strong> Caller name, phone number, and incident location
              coordinates—used solely to dispatch immediate veterinary triage in Prayagraj.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-obsidian">
            3. Cookies, Security &amp; Zero Third-Party Ad Tracking
          </h2>
          <p>
            We do <strong>not</strong> sell personal data or deploy third-party advertising cookies. The only functional
            cookie issued by this platform is an <code className="font-mono text-xs">HttpOnly</code>, HMAC-SHA256 signed
            administrative session cookie (<code className="font-mono text-xs">ksf-admin-session</code>) used strictly
            to authenticate authorized Trustees on <code className="font-mono text-xs">/admin</code>. All traffic is
            encrypted via TLS and protected with strict HTTP security headers and Cloudflare D1 / Supabase Row-Level
            Security boundaries.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-obsidian">
            4. Your Rights &amp; Grievance Redressal
          </h2>
          <p>
            Under the DPDP Act 2023, you may request access, correction, or erasure of non-statutory personal data (note
            that Section 80G tax and Trust audit records must be retained as required by Indian Income Tax law). To
            exercise your rights, contact the <strong>Secretariat / Board of Trustees</strong>:
          </p>
          <div className="p-4 rounded-2xl bg-porcelain border border-border text-xs font-mono space-y-1 text-obsidian">
            <p className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-lion-gold-dark" />
              <span>Email: kiransinghfoundationindia@gmail.com</span>
            </p>
            <p>Helpline: +91 96709 70750 &bull; 191/C, Tilak Nagar Allahpur, Prayagraj 211006, UP</p>
          </div>
        </section>

        <div className="pt-4 border-t border-border flex flex-wrap items-center justify-between gap-4 text-xs font-mono">
          <Link href="/terms" className="text-lion-gold-dark hover:underline inline-flex items-center gap-1">
            <FileText className="w-3.5 h-3.5" />
            <span>Read Terms of Service &amp; 80G Policy</span>
          </Link>
          <Link href="/donate" className="text-obsidian hover:text-lion-gold-dark hover:underline">
            Return to Section 80G Donate Portal &rarr;
          </Link>
        </div>
      </div>
    </main>
  );
}
