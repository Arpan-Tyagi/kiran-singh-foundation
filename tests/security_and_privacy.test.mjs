import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

test("Whole-Site Security Headers, DPDP Privacy Compliance & Anti-AI-Slop Polish", async (t) => {
  const root = process.cwd();

  await t.test("next.config.ts enforces all required HTTP security headers", () => {
    const cfg = fs.readFileSync(path.resolve(root, "next.config.ts"), "utf8");
    for (const h of [
      "X-Frame-Options",
      "X-Content-Type-Options",
      "Referrer-Policy",
      "Permissions-Policy",
      "Strict-Transport-Security",
      "Content-Security-Policy",
    ]) {
      assert.ok(cfg.includes(h), `next.config.ts must configure ${h}`);
    }
  });

  await t.test("Privacy Policy (DPDP Act 2023) & Terms pages exist and are linked in Footer & sitemap", () => {
    const privacyPath = path.resolve(root, "src/app/privacy-policy/page.tsx");
    const termsPath = path.resolve(root, "src/app/terms/page.tsx");
    assert.ok(fs.existsSync(privacyPath), "/privacy-policy page must exist");
    assert.ok(fs.existsSync(termsPath), "/terms page must exist");

    const privacySrc = fs.readFileSync(privacyPath, "utf8");
    assert.ok(privacySrc.includes("DPDP"), "Privacy Policy must reference India DPDP Act 2023");
    assert.ok(privacySrc.includes("AAGTK3961N"), "Privacy Policy must state trust PAN");

    const footerSrc = fs.readFileSync(path.resolve(root, "src/components/Footer.tsx"), "utf8");
    assert.ok(footerSrc.includes("/privacy-policy"), "Footer must link to /privacy-policy");
    assert.ok(footerSrc.includes("/terms"), "Footer must link to /terms");

    const sitemapSrc = fs.readFileSync(path.resolve(root, "src/app/sitemap.ts"), "utf8");
    assert.ok(sitemapSrc.includes("/privacy-policy") && sitemapSrc.includes("/terms"), "sitemap.ts must include /privacy-policy and /terms");
  });

  await t.test("Admin auth derives a distinct HMAC signing key and public student PII is stripped", () => {
    const authSrc = fs.readFileSync(path.resolve(root, "src/lib/admin-auth.ts"), "utf8");
    assert.ok(authSrc.includes("ksf-session-v1:"), "admin-auth.ts must derive a dedicated session signing key");

    const supaSrc = fs.readFileSync(path.resolve(root, "src/lib/supabase.ts"), "utf8");
    assert.ok(supaSrc.includes("sanitizePublicStudent"), "supabase.ts must strip private student PII on public fetchStudents()");
  });

  await t.test("Anti-AI-slop animation restraint & typography polish", () => {
    const css = fs.readFileSync(path.resolve(root, "src/app/globals.css"), "utf8");
    assert.ok(css.includes("text-wrap: balance"), "globals.css must apply text-wrap: balance on headings");
    assert.ok(css.includes("100dvh"), "globals.css must use 100dvh instead of 100vh");

    const mobileBar = fs.readFileSync(path.resolve(root, "src/components/MobileEmergencyBar.tsx"), "utf8");
    assert.equal(mobileBar.includes("animate-bounce"), false, "MobileEmergencyBar must not use animate-bounce");
  });

  await t.test("Zero hardcoded password fallbacks & zero unverified cookie-presence auth bypasses", () => {
    const adminActions = fs.readFileSync(path.resolve(root, "src/actions/admin.ts"), "utf8");
    const adminAuth = fs.readFileSync(path.resolve(root, "src/lib/admin-auth.ts"), "utf8");
    const mw = fs.readFileSync(path.resolve(root, "src/middleware.ts"), "utf8");
    const draftRoute = fs.readFileSync(path.resolve(root, "src/app/api/ai/draft/route.ts"), "utf8");

    assert.equal(adminActions.includes("KSF@Directorate2026!"), false, "actions/admin.ts must not contain hardcoded password");
    assert.equal(adminAuth.includes("KSF@Directorate2026!"), false, "admin-auth.ts must not contain hardcoded secret");
    assert.equal(mw.includes("sb-access-token"), false, "middleware.ts must not allow unverified sb-access-token bypass");
    assert.equal(draftRoute.includes("sb-access-token"), false, "/api/ai/draft must not allow unverified sb-access-token bypass");
  });
});
