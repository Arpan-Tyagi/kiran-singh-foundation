import type { MetadataRoute } from "next";
import { fetchBlogPosts, fetchEvents } from "@/lib/supabase";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://kiransinghfoundation.org";

  const [posts, events] = await Promise.all([fetchBlogPosts(), fetchEvents()]);

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date("2026-11-29T00:00:00+05:30"),
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/wings/students`,
      lastModified: new Date("2026-11-29T00:00:00+05:30"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/wings/dogs`,
      lastModified: new Date("2026-11-27T00:00:00+05:30"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/donate`,
      lastModified: new Date("2026-11-29T00:00:00+05:30"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/emergency`,
      lastModified: new Date("2026-11-27T00:00:00+05:30"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blogs`,
      lastModified: new Date("2026-11-29T00:00:00+05:30"),
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/events`,
      lastModified: new Date("2026-11-29T00:00:00+05:30"),
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date("2026-11-27T00:00:00+05:30"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified: new Date("2026-12-15T00:00:00+05:30"),
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: new Date("2026-12-15T00:00:00+05:30"),
      changeFrequency: "yearly",
      priority: 0.4,
    },
  ];

  const blogEntries: MetadataRoute.Sitemap = posts.map((post) => {
    const parsedDate = post.publishedAt ? new Date(post.publishedAt) : new Date();
    return {
      url: `${baseUrl}/blogs/${post.slug}`,
      lastModified: Number.isNaN(parsedDate.getTime()) ? new Date() : parsedDate,
      changeFrequency: "monthly",
      priority: 0.8,
    };
  });

  const eventEntries: MetadataRoute.Sitemap = events.map((evt) => {
    const parsedDate = evt.scheduledAt ? new Date(evt.scheduledAt) : new Date();
    return {
      url: `${baseUrl}/events/${evt.slug}`,
      lastModified: Number.isNaN(parsedDate.getTime()) ? new Date() : parsedDate,
      changeFrequency: "monthly",
      priority: 0.8,
    };
  });

  return [...staticRoutes, ...blogEntries, ...eventEntries];
}
