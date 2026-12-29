import React from "react";
import { getPublicActivities, getPublicGallery } from "@/lib/data";
import { HomeClient } from "@/components/sections/HomeClient";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [activities, gallery] = await Promise.all([
    getPublicActivities(),
    getPublicGallery(),
  ]);

  return <HomeClient activities={activities} gallery={gallery} />;
}
