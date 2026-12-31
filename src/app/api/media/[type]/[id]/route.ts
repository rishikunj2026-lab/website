import { NextResponse } from "next/server";
import { connectToDatabase, isDatabaseConfigured } from "@/lib/mongodb";
import { Activity } from "@/models/Activity";
import { GalleryImage } from "@/models/GalleryImage";

function parseDataUrl(dataUrl: string): { mime: string; buffer: Buffer } | null {
  const match = dataUrl.match(
    /^data:(image\/[a-zA-Z0-9.+-]+)(?:;[a-zA-Z0-9=_-]+)*;base64,([\s\S]+)$/
  );
  if (!match) return null;
  return {
    mime: match[1],
    buffer: Buffer.from(match[2].replace(/\s+/g, ""), "base64"),
  };
}

export async function GET(
  request: Request,
  context: { params: Promise<{ type: string; id: string }> }
) {
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: "Not configured" }, { status: 404 });
  }

  const { type, id } = await context.params;
  const { searchParams } = new URL(request.url);
  const index = Math.max(0, Number(searchParams.get("index") || "0") || 0);

  try {
    await connectToDatabase();
    let rawUrl = "";

    if (type === "activity") {
      const doc = await Activity.findById(id)
        .select("imageUrl images")
        .lean();
      if (!doc) return NextResponse.json({ error: "Not found" }, { status: 404 });
      rawUrl =
        (Array.isArray(doc.images) && doc.images[index]) ||
        doc.imageUrl ||
        "";
    } else if (type === "gallery") {
      const doc = await GalleryImage.findById(id).select("imageUrl").lean();
      if (!doc) return NextResponse.json({ error: "Not found" }, { status: 404 });
      rawUrl = doc.imageUrl || "";
    } else {
      return NextResponse.json({ error: "Invalid type" }, { status: 400 });
    }

    if (!rawUrl) {
      return NextResponse.json({ error: "No image" }, { status: 404 });
    }

    if (rawUrl.startsWith("data:image/")) {
      const parsed = parseDataUrl(rawUrl);
      if (!parsed) {
        return NextResponse.json({ error: "Invalid image data" }, { status: 400 });
      }
      return new NextResponse(new Uint8Array(parsed.buffer), {
        status: 200,
        headers: {
          "Content-Type": parsed.mime,
          "Cache-Control": "public, max-age=31536000, s-maxage=31536000, immutable",
        },
      });
    }

    return NextResponse.redirect(rawUrl);
  } catch {
    return NextResponse.json({ error: "Failed to load image" }, { status: 500 });
  }
}
