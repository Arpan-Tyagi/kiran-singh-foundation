import React from "react";
import { Metadata } from "next";
import { fetchBlogPosts } from "@/lib/supabase";
import BlogsHubClient from "@/components/blogs/BlogsHubClient";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Student Research Papers & Monographs | KSF Archive",
  description:
    "Browse plagiarism-audited student working papers, policy reform blueprints, and special monographs authored by Kiran Singh Foundation scholars.",
  alternates: {
    canonical: "https://kiransinghfoundation.org/blogs?category=student_research",
  },
  openGraph: {
    title: "Student Research Papers & Monographs | KSF Archive",
    description:
      "Browse plagiarism-audited student working papers, policy reform blueprints, and special monographs authored by Kiran Singh Foundation scholars.",
    url: "https://kiransinghfoundation.org/research",
    type: "website",
    images: [
      {
        url: "/images/dispatches/forty-scholars-cohort-graduation.jpg",
        alt: "Kiran Singh Foundation Student Research Archive",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Student Research Papers & Monographs | KSF Archive",
    description:
      "Plagiarism-audited student working papers and special monographs from KSF scholars.",
    images: ["/images/dispatches/forty-scholars-cohort-graduation.jpg"],
  },
};

export default async function ResearchPage() {
  const posts = await fetchBlogPosts();

  return (
    <main className="min-h-screen bg-porcelain">
      <BlogsHubClient
        initialPosts={posts}
        defaultCategory="student_research"
        baseRoute="/blogs"
      />
    </main>
  );
}
