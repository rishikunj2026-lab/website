import React from "react";
import type { Metadata } from "next";
import { getPublicGallery } from "@/lib/data";
import { GalleryClient } from "@/components/sections/GalleryClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Photo Gallery",
  description:
    "Photo gallery of Rishikunj social welfare, blood donation awareness, environmental protection, and rural development initiatives in Sandla, Madhya Pradesh.",
};

export default async function GalleryPage() {
  const items = await getPublicGallery();
  return <GalleryClient items={items} />;
}
