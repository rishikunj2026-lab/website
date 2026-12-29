import React from "react";
import type { Metadata } from "next";
import { getPublicActivities } from "@/lib/data";
import { ActivitiesClient } from "@/components/sections/ActivitiesClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Activities",
  description:
    "Explore Rishikunj's social welfare activities in Sandla, District Dhar, Madhya Pradesh: blood donation, social awareness, rural development, environment, and animal welfare.",
};

export default async function ActivitiesPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const [{ category }, activities] = await Promise.all([
    searchParams,
    getPublicActivities(),
  ]);

  return (
    <ActivitiesClient
      activities={activities}
      initialCategory={category || "all"}
    />
  );
}
