import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

import {
  createBlogPostRecord,
  fetchBlogPostBySlug,
  fetchBlogPosts,
} from "../src/lib/supabase.ts";

test("Admin Portal blog publishing seam preserves full SEO & editorial metadata", async () => {
  const uniqueSlug = `tdd-portal-seo-check-${Date.now()}`;
  const sampleTitle = "TDD Portal Verification Dispatch";
  const sampleSeoTitle = "TDD Portal Verification | KSF";
  const sampleSeoDesc =
    "Verifying that blog posts published from the Kiran Singh Foundation Admin Portal preserve SEO metadata, cover images, and full Markdown content.";

  const created = await createBlogPostRecord({
    slug: uniqueSlug,
    title: sampleTitle,
    summary: "Verifying Admin Portal publishing seam.",
    contentMarkdown: "## Overview\n\nThis post tests portal publishing end-to-end.",
    authorName: "Foundation Directorate",
    coverImageUrl: "/images/dispatches/forty-scholars-cohort-graduation.jpg",
    isAiDrafted: false,
    publishedAt: new Date().toISOString(),
    isPublished: true,
    category: "editorial_dispatch",
    badge: "Portal Verification",
    readTime: "3 min read",
    seoTitle: sampleSeoTitle,
    seoDescription: sampleSeoDesc,
  });

  assert.equal(created.slug, uniqueSlug);
  assert.equal(created.seoTitle, sampleSeoTitle);
  assert.equal(created.seoDescription, sampleSeoDesc);

  const fetchedBySlug = await fetchBlogPostBySlug(uniqueSlug);
  assert.ok(fetchedBySlug, "Published portal blog must be retrievable by slug");
  assert.equal(fetchedBySlug.title, sampleTitle);
  assert.equal(fetchedBySlug.seoTitle, sampleSeoTitle);
  assert.equal(fetchedBySlug.seoDescription, sampleSeoDesc);
  assert.equal(fetchedBySlug.badge, "Portal Verification");
  assert.equal(fetchedBySlug.readTime, "3 min read");
  assert.equal(
    fetchedBySlug.coverImageUrl,
    "/images/dispatches/forty-scholars-cohort-graduation.jpg"
  );

  const allBlogs = await fetchBlogPosts();
  assert.ok(
    allBlogs.some((b) => b.slug === uniqueSlug),
    "Published portal blog must appear in public fetchBlogPosts()"
  );
});

test("createBlogPostAction revalidates /blogs, /blogs/[slug], and /sitemap.xml", () => {
  const adminActionsPath = path.join(process.cwd(), "src", "actions", "admin.ts");
  const source = fs.readFileSync(adminActionsPath, "utf8");
  assert.match(source, /revalidatePath\("\/blogs"\)/);
  assert.match(source, /revalidatePath\(`\/blogs\/\$\{created\.slug\}`\)/);
  assert.match(source, /revalidatePath\("\/sitemap\.xml"\)/);
});
