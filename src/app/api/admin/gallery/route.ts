import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getAdminSession } from "@/lib/auth";
import { connectToDatabase, isDatabaseConfigured } from "@/lib/mongodb";
import { GalleryImage } from "@/models/GalleryImage";
import { galleryImageSchema } from "@/lib/validation";

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: "Database is not configured." },
      { status: 503 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = galleryImageSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Validation failed." },
      { status: 400 }
    );
  }

  try {
    await connectToDatabase();
    const created = await GalleryImage.create(parsed.data);
    revalidatePath("/");
    revalidatePath("/gallery");
    return NextResponse.json({ success: true, image: created }, { status: 201 });
  } catch (err) {
    console.error("POST /api/admin/gallery error:", err);
    return NextResponse.json(
      { error: "Failed to add gallery image." },
      { status: 500 }
    );
  }
}
