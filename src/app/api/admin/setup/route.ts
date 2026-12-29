import { NextResponse } from "next/server";
import { connectToDatabase, isDatabaseConfigured } from "@/lib/mongodb";
import { Admin } from "@/models/Admin";
import { adminSetupSchema } from "@/lib/validation";
import { hashPassword } from "@/lib/auth";

/**
 * One-time initial admin setup endpoint.
 * Only succeeds if:
 * 1. ADMIN_SETUP_SECRET is configured in env.
 * 2. The provided setupSecret matches ADMIN_SETUP_SECRET.
 * 3. No admin account exists in the database yet.
 */
export async function POST(request: Request) {
  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: "MONGODB_URI is not configured." },
      { status: 503 }
    );
  }

  const expectedSecret = process.env.ADMIN_SETUP_SECRET;
  if (!expectedSecret || expectedSecret.length < 12) {
    return NextResponse.json(
      { error: "Initial admin setup is disabled (ADMIN_SETUP_SECRET not configured)." },
      { status: 403 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = adminSetupSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Validation failed." },
      { status: 400 }
    );
  }

  if (parsed.data.setupSecret !== expectedSecret) {
    return NextResponse.json(
      { error: "Invalid setup secret." },
      { status: 403 }
    );
  }

  try {
    await connectToDatabase();
    const adminCount = await Admin.countDocuments();
    if (adminCount > 0) {
      return NextResponse.json(
        { error: "Admin account already exists. Public registration is disabled." },
        { status: 403 }
      );
    }

    const passwordHash = await hashPassword(parsed.data.password);
    const created = await Admin.create({
      name: parsed.data.name,
      email: parsed.data.email,
      passwordHash,
      role: "admin",
    });

    return NextResponse.json(
      {
        success: true,
        admin: {
          id: String(created._id),
          name: created.name,
          email: created.email,
        },
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("POST /api/admin/setup error:", err);
    return NextResponse.json(
      { error: "Failed to initialize admin account." },
      { status: 500 }
    );
  }
}
