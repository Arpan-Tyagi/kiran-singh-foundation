import React from "react";
import { fetchStudents } from "@/lib/supabase";
import StudentsRosterClient from "@/components/wings/StudentsRosterClient";

export const revalidate = 60;

export const metadata = {
  title: "KSF Student Wing | 40 Scholars & NGO Internship Prayagraj",
  description:
    "Explore KSF's 40 sponsored scholars in Prayagraj: Winter & Summer research internships, UPES School for Life MoU, and peer-reviewed ISSN papers.",
  keywords: [
    "ngo internship in prayagraj",
    "student research internship UP",
    "law student internship allahabad",
    "scholarship for graduation students prayagraj",
    "Kiran Singh Foundation student welfare wing",
    "UPES Dehradun internship partnership",
  ],
  alternates: {
    canonical: "https://kiransinghfoundation.org/wings/students",
  },
  openGraph: {
    title: "KSF Student Wing | 40 Scholars & NGO Internship Prayagraj",
    description:
      "Explore KSF's 40 sponsored scholars in Prayagraj: Winter & Summer research internships, UPES School for Life MoU, and peer-reviewed ISSN papers.",
    url: "https://kiransinghfoundation.org/wings/students",
    type: "website",
    images: [
      {
        url: "/images/students-wing.jpg",
        alt: "Kiran Singh Foundation Student Welfare Wing - 40 Scholars",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "KSF Student Wing | 40 Scholars & NGO Internship Prayagraj",
    description:
      "40 sponsored scholars in Prayagraj, research internships, and peer-reviewed ISSN 2583-6633 publications.",
    images: ["/images/students-wing.jpg"],
  },
};

export default async function StudentsWingPage() {
  const scholars = await fetchStudents();

  return <StudentsRosterClient scholars={scholars} />;
}
