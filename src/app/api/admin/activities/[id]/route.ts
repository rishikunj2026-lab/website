import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getAdminSession } from "@/lib/auth";
import { connectToDatabase, isDatabaseConfigured } from "@/lib/mongodb";
import { Activity } from "@/models/Activity";
import { activitySchema } from "@/lib/validation";

export async function PUT(
  request: Request,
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
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = activitySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Validation failed." },
      { status: 400 }
    );
  }

  try {
    await connectToDatabase();
    const updated = await Activity.findByIdAndUpdate(id, parsed.data, {
      new: true,
    });
    if (!updated) {
      return NextResponse.json({ error: "Activity not found." }, { status: 404 });
    }
    revalidatePath("/");
    revalidatePath("/activities");
    revalidatePath(`/activities/${id}`);
    return NextResponse.json({ success: true, activity: updated });
  } catch (err) {
    console.error("PUT /api/admin/activities/[id] error:", err);
    return NextResponse.json(
      { error: "Failed to update activity." },
      { status: 500 }
    );
  }
}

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
    const deleted = await Activity.findByIdAndDelete(id);
    if (!deleted) {
      return NextResponse.json({ error: "Activity not found." }, { status: 404 });
    }
    revalidatePath("/");
    revalidatePath("/activities");
    revalidatePath(`/activities/${id}`);
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("DELETE /api/admin/activities/[id] error:", err);
    return NextResponse.json(
      { error: "Failed to delete activity." },
      { status: 500 }
    );
  }
}
