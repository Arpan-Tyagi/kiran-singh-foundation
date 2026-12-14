import React from "react";
import { Metadata } from "next";
import { fetchBlogPosts } from "@/lib/supabase";
import BlogsHubClient from "@/components/blogs/BlogsHubClient";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Editorial Dispatches & Research | Kiran Singh Foundation",
  description:
    "Read official KSF dispatches, doctoral felid ethology, peer-reviewed student working papers, and frontline Prayagraj canine rescue field reports.",
  alternates: {
    canonical: "https://kiransinghfoundation.org/blogs",
  },
  openGraph: {
    title: "Editorial Dispatches & Research | Kiran Singh Foundation",
    description:
      "Read official KSF dispatches, doctoral felid ethology, peer-reviewed student working papers, and frontline Prayagraj canine rescue field reports.",
    url: "https://kiransinghfoundation.org/blogs",
    type: "website",
    images: [
      {
        url: "/images/dispatches/felid-ethology-archive.jpg",
        alt: "Kiran Singh Foundation Editorial Dispatches",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Editorial Dispatches & Research | Kiran Singh Foundation",
    description:
      "Official KSF dispatches, student working papers, and Prayagraj canine rescue field reports.",
    images: ["/images/dispatches/felid-ethology-archive.jpg"],
  },
};

export default async function DispatchesPage() {
  const posts = await fetchBlogPosts();

  return (
    <main className="min-h-screen bg-porcelain">
      <BlogsHubClient
        initialPosts={posts}
        defaultCategory="all"
        baseRoute="/dispatches"
      />
    </main>
  );
}
