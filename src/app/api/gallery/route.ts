import { NextResponse } from "next/server";
import { getPublicGallery } from "@/lib/data";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");

  const images = await getPublicGallery();
  const filtered =
    category && category !== "all"
      ? images.filter((img) => img.category === category)
      : images;

  return NextResponse.json({ images: filtered });
}
