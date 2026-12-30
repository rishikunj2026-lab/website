import React from "react";
import { getPublicActivities, getPublicGallery } from "@/lib/data";
import { HomeClient } from "@/components/sections/HomeClient";

export const revalidate = 60;

export default async function HomePage() {
  const [activities, gallery] = await Promise.all([
    getPublicActivities(3),
    getPublicGallery(4),
  ]);

  return <HomeClient activities={activities} gallery={gallery} />;
}
