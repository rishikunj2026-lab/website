import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getAdminSession } from "@/lib/auth";
import { connectToDatabase, isDatabaseConfigured } from "@/lib/mongodb";
import { Activity } from "@/models/Activity";
import { activitySchema } from "@/lib/validation";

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

  const parsed = activitySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Validation failed." },
      { status: 400 }
    );
  }

  try {
    await connectToDatabase();
    const created = await Activity.create(parsed.data);
    revalidatePath("/");
    revalidatePath("/activities");
    return NextResponse.json({ success: true, activity: created }, { status: 201 });
  } catch (err) {
    console.error("POST /api/admin/activities error:", err);
    return NextResponse.json(
      { error: "Failed to create activity." },
      { status: 500 }
    );
  }
}
