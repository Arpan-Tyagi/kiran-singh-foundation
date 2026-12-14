import React from "react";
import { Metadata } from "next";
import { fetchBlogPosts } from "@/lib/supabase";
import BlogsHubClient from "@/components/blogs/BlogsHubClient";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Research Papers & Student Blogs | Kiran Singh Foundation",
  description:
    "Read peer-reviewed ISSN 2583-6633 papers, student monographs, felid ethology archives, and Prayagraj stray dog medical rescue guides from KSF.",
  alternates: {
    canonical: "https://kiransinghfoundation.org/blogs",
  },
  openGraph: {
    title: "Research Papers & Student Blogs | Kiran Singh Foundation",
    description:
      "Peer-reviewed student research papers, scholar monographs, doctoral felid ethology, and frontline animal rescue field dispatches.",
    url: "https://kiransinghfoundation.org/blogs",
    type: "website",
    images: [
      {
        url: "/images/dispatches/felid-ethology-archive.jpg",
        alt: "Kiran Singh Foundation Blogs & Research Archives",
      },
    ],
  },
};

const blogsCollectionJsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Kiran Singh Foundation Blogs & Research Papers",
  description:
    "Peer-reviewed ISSN 2583-6633 papers, scholar monographs, doctoral felid ethology, and canine rescue protocols.",
  url: "https://kiransinghfoundation.org/blogs",
  publisher: {
    "@type": "NGO",
    name: "Kiran Singh Foundation",
    url: "https://kiransinghfoundation.org",
  },
};

export default async function BlogsPage() {
  const posts = await fetchBlogPosts();

  return (
    <div className="min-h-screen bg-porcelain">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogsCollectionJsonLd) }}
      />
      <BlogsHubClient initialPosts={posts} baseRoute="/blogs" />
    </div>
  );
}
