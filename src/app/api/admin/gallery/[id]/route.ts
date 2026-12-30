import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getAdminSession } from "@/lib/auth";
import { connectToDatabase, isDatabaseConfigured } from "@/lib/mongodb";
import { GalleryImage } from "@/models/GalleryImage";

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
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

  const { id } = await context.params;

  try {
    await connectToDatabase();
    const deleted = await GalleryImage.findByIdAndDelete(id);
    if (!deleted) {
      return NextResponse.json({ error: "Image not found." }, { status: 404 });
    }
    revalidatePath("/");
    revalidatePath("/gallery");
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("DELETE /api/admin/gallery/[id] error:", err);
    return NextResponse.json(
      { error: "Failed to delete image." },
      { status: 500 }
    );
  }
}
