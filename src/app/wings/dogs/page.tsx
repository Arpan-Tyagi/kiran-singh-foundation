import React from "react";
import { fetchDogs } from "@/lib/supabase";
import DogsRosterClient from "@/components/wings/DogsRosterClient";

export const revalidate = 60;

export const metadata = {
  title: "Prayagraj Dog Sanctuary | 34 Rescued Street Dogs | KSF",
  description:
    "Meet 34 vaccinated, sterilized rescued street dogs sheltered across 4 sanctuary homes in Prayagraj with 24/7 veterinary triage and rehabilitation.",
  keywords: [
    "animal shelter prayagraj",
    "dog care centre allahabad",
    "street dog sanctuary prayagraj",
    "adopt stray dog prayagraj",
    "dog rescue shelter uttar pradesh",
    "Kiran Singh Foundation dog wing",
  ],
  alternates: {
    canonical: "https://kiransinghfoundation.org/wings/dogs",
  },
  openGraph: {
    title: "Prayagraj Dog Sanctuary | 34 Rescued Street Dogs | KSF",
    description:
      "Meet 34 vaccinated, sterilized rescued street dogs sheltered across 4 sanctuary homes in Prayagraj with 24/7 veterinary triage and rehabilitation.",
    url: "https://kiransinghfoundation.org/wings/dogs",
    type: "website",
    images: [
      {
        url: "/images/dogs-wing.jpg",
        alt: "Kiran Singh Foundation Dog Care Centre Prayagraj - 34 Rescued Canines",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Prayagraj Dog Sanctuary | 34 Rescued Street Dogs | KSF",
    description:
      "34 vaccinated and sterilized rescued street dogs sheltered across 4 sanctuary homes in Prayagraj.",
    images: ["/images/dogs-wing.jpg"],
  },
};

export default async function DogsWingPage() {
  const dogs = await fetchDogs();

  return <DogsRosterClient dogs={dogs} />;
}
