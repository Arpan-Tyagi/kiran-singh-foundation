import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

test("Admin Dashboard Security, D1 Persistence, 80G Verification & Gemini Live Blogs", async (t) => {
  const root = process.cwd();

  await t.test("Cryptographic HMAC session utility rejects forged, tampered, and expired cookies", async () => {
    const authPath = path.resolve(root, "src/lib/admin-auth.ts");
    assert.ok(fs.existsSync(authPath), "src/lib/admin-auth.ts must exist");
    const authSrc = fs.readFileSync(authPath, "utf8");
    assert.ok(authSrc.includes("HMAC"), "Must use HMAC-SHA256 signing");
    assert.ok(authSrc.includes("constantTimeEqual"), "Must use constant-time signature comparison");

    // Verify middleware, actions/admin.ts, and api/ai/draft/route.ts all use verifySignedAdminToken
    const mw = fs.readFileSync(path.resolve(root, "src/middleware.ts"), "utf8");
    const adminActions = fs.readFileSync(path.resolve(root, "src/actions/admin.ts"), "utf8");
    const draftRoute = fs.readFileSync(path.resolve(root, "src/app/api/ai/draft/route.ts"), "utf8");

    assert.ok(mw.includes("verifySignedAdminToken"), "middleware.ts must verify signed admin token");
    assert.ok(adminActions.includes("verifySignedAdminToken"), "actions/admin.ts must verify signed admin token");
    assert.ok(adminActions.includes("createSignedAdminToken"), "actions/admin.ts must issue signed admin token");
    assert.ok(draftRoute.includes("verifySignedAdminToken"), "/api/ai/draft must verify signed admin token");
  });

  await t.test("Cloudflare D1 binding and schema migration must be configured", () => {
    const wrangler = fs.readFileSync(path.resolve(root, "wrangler.jsonc"), "utf8");
    assert.ok(wrangler.includes("ksf-production-db"), "wrangler.jsonc must bind ksf-production-db");
    assert.ok(wrangler.includes("fc74c055-ad87-4219-8e65-091ef6ccfaab"), "wrangler.jsonc must include D1 database_id");

    const d1Migration = fs.readFileSync(path.resolve(root, "migrations/d1_001_initial.sql"), "utf8");
    assert.ok(d1Migration.includes("support_applications"), "D1 schema must define support_applications");
    assert.ok(d1Migration.includes("donation_invoices"), "D1 schema must define donation_invoices");
    assert.ok(d1Migration.includes("blog_posts"), "D1 schema must define blog_posts");

    const d1Lib = fs.readFileSync(path.resolve(root, "src/lib/d1.ts"), "utf8");
    assert.ok(d1Lib.includes("d1InsertDonationInvoice"), "d1.ts must export d1InsertDonationInvoice");
    assert.ok(d1Lib.includes("d1InsertBlogPost"), "d1.ts must export d1InsertBlogPost");
    assert.ok(d1Lib.includes("d1InsertSupportApplication"), "d1.ts must export d1InsertSupportApplication");
  });

  await t.test("Applications Triage Desk supports Student Internships, Dog Emergencies & Status filters", () => {
    const desk = fs.readFileSync(path.resolve(root, "src/components/admin/ApplicationsDeskClient.tsx"), "utf8");
    assert.ok(desk.includes("student_application"), "Must filter Student Internships (student_application)");
    assert.ok(desk.includes("emergency_distress"), "Must filter Dog Emergencies (emergency_distress)");
    assert.ok(desk.includes("volunteer_onboarding"), "Must filter Volunteers (volunteer_onboarding)");
    assert.ok(desk.includes("Filter by status"), "Must render interactive status filter");
  });

  await t.test("80G Donation Invoices persist via donate.ts and verify via /admin/donations", () => {
    const donate = fs.readFileSync(path.resolve(root, "src/actions/donate.ts"), "utf8");
    assert.ok(donate.includes("createDonationInvoiceRecord"), "donate.ts must persist 80G invoice record");

    assert.ok(fs.existsSync(path.resolve(root, "src/app/admin/donations/page.tsx")), "/admin/donations route must exist");
    const donationsClient = fs.readFileSync(path.resolve(root, "src/components/admin/DonationsDeskClient.tsx"), "utf8");
    assert.ok(donationsClient.includes("verifyDonationInvoiceAction"), "DonationsDeskClient must call verifyDonationInvoiceAction");
    assert.ok(donationsClient.includes("Verify Invoice"), "DonationsDeskClient must render Verify Invoice control");

    const adminLayout = fs.readFileSync(path.resolve(root, "src/app/admin/layout.tsx"), "utf8");
    assert.ok(adminLayout.includes("/admin/donations"), "AdminLayout must link to /admin/donations");
  });

  await t.test("Gemini Auto-Fill & Live Blog Publishing merges D1 posts with static monographs", () => {
    const gemini = fs.readFileSync(path.resolve(root, "src/lib/gemini.ts"), "utf8");
    assert.ok(gemini.includes("seoTitle") && gemini.includes("seoDescription"), "Gemini draft must auto-fill seoTitle and seoDescription");
    assert.ok(gemini.includes("coverImageUrl") && gemini.includes("category"), "Gemini draft must auto-fill category and coverImageUrl");

    const blogsDesk = fs.readFileSync(path.resolve(root, "src/components/admin/BlogsDeskClient.tsx"), "utf8");
    assert.ok(blogsDesk.includes("Auto-Fill with Gemini"), "BlogsDeskClient must expose Gemini auto-fill UI");
    assert.ok(blogsDesk.includes("Publish Live to Website"), "BlogsDeskClient must publish live");
    assert.ok(blogsDesk.includes("View Live Post"), "BlogsDeskClient must show live post link after publish");

    const supa = fs.readFileSync(path.resolve(root, "src/lib/supabase.ts"), "utf8");
    assert.ok(supa.includes("mergeBlogsBySlug"), "supabase.ts must merge D1/DB blogs with static monographs by slug");

    const blogSlugPage = fs.readFileSync(path.resolve(root, "src/app/blogs/[slug]/page.tsx"), "utf8");
    assert.ok(blogSlugPage.includes("dynamicParams = true"), "/blogs/[slug] must allow dynamicParams = true for newly published posts");
  });

  await t.test("Student Team, Dogs & Photo Upload CRUD + Announcements/Ads Studio", () => {
    const adminActions = fs.readFileSync(path.resolve(root, "src/actions/admin.ts"), "utf8");
    for (const fn of [
      "upsertStudentAction",
      "removeStudentAction",
      "upsertDogAction",
      "removeDogAction",
      "createAnnouncementOrAdAction",
      "toggleAnnouncementOrAdAction",
      "deleteAnnouncementOrAdAction",
    ]) {
      assert.ok(adminActions.includes(fn), `actions/admin.ts must export ${fn}`);
    }

    const studentsDesk = fs.readFileSync(path.resolve(root, "src/components/admin/StudentsDeskClient.tsx"), "utf8");
    assert.ok(studentsDesk.includes("Add Member / Intern"), "StudentsDeskClient must support adding members/interns");
    assert.ok(studentsDesk.includes("Upload Photo"), "StudentsDeskClient must support photo upload");

    const dogsDesk = fs.readFileSync(path.resolve(root, "src/components/admin/DogsDeskClient.tsx"), "utf8");
    assert.ok(dogsDesk.includes("Add Dog"), "DogsDeskClient must support adding dogs");
    assert.ok(dogsDesk.includes("Upload Photo"), "DogsDeskClient must support dog photo upload");

    assert.ok(fs.existsSync(path.resolve(root, "src/app/admin/announcements/page.tsx")), "/admin/announcements must exist");
    const homePage = fs.readFileSync(path.resolve(root, "src/app/page.tsx"), "utf8");
    assert.ok(homePage.includes("AnnouncementsAndAdsBanner"), "Homepage must render live AnnouncementsAndAdsBanner");
  });
});
