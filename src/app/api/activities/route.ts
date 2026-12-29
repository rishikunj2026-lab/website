import { NextResponse } from "next/server";
import { getPublicActivities } from "@/lib/data";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");

  const activities = await getPublicActivities();
  const filtered =
    category && category !== "all"
      ? activities.filter((a) => a.category === category)
      : activities;

  return NextResponse.json({ activities: filtered });
}
