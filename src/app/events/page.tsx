import React from "react";
import { fetchEvents } from "@/lib/supabase";
import EventsListClient from "@/components/events/EventsListClient";

export const revalidate = 60;

export const metadata = {
  title: "Events & Winter Internship Dossier | Kiran Singh Foundation",
  description:
    "Chronicle of flagship internship convocations, 5 Rajput Regiment Final Certificate List, audited budgets, and anti-rabies drives in Prayagraj.",
  alternates: {
    canonical: "https://kiransinghfoundation.org/events",
  },
  openGraph: {
    title: "Convocations, Internships & Gatherings | Kiran Singh Foundation",
    description:
      "Official record of Summer & Winter Internship programs, 30-scholar research cohorts, and community vaccination drives.",
    url: "https://kiransinghfoundation.org/events",
    type: "website",
  },
};

export default async function EventsPage() {
  const events = await fetchEvents();

  return <EventsListClient events={events} />;
}
