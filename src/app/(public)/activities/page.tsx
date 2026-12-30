import React, { Suspense } from "react";
import type { Metadata } from "next";
import { getPublicActivities } from "@/lib/data";
import { ActivitiesClient } from "@/components/sections/ActivitiesClient";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Activities",
  description:
    "Explore Rishikunj's social welfare activities in Sandla, District Dhar, Madhya Pradesh: blood donation, social awareness, rural development, environment, and animal welfare.",
};

export default async function ActivitiesPage() {
  const activities = await getPublicActivities();

  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-50" />}>
      <ActivitiesClient activities={activities} />
    </Suspense>
  );
}
