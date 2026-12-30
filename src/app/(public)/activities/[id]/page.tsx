import React from "react";
import { notFound } from "next/navigation";
import { getPublicActivityById } from "@/lib/data";
import { ActivityDetailClient } from "@/components/sections/ActivityDetailClient";

export const revalidate = 60;

export default async function ActivityDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const activity = await getPublicActivityById(id);

  if (!activity) {
    notFound();
  }

  return <ActivityDetailClient activity={activity} />;
}
