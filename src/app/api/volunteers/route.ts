import { NextResponse } from "next/server";
import { connectToDatabase, isDatabaseConfigured } from "@/lib/mongodb";
import { Volunteer } from "@/models/Volunteer";
import { volunteerSchema } from "@/lib/validation";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rl = checkRateLimit(`volunteer:${ip}`, 5, 60_000);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: `Too many requests. Please try again in ${rl.retryAfterSeconds}s.` },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = volunteerSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Validation failed." },
      { status: 400 }
    );
  }

  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      {
        error:
          "Database is not configured yet. Please set MONGODB_URI in environment variables.",
      },
      { status: 503 }
    );
  }

  try {
    await connectToDatabase();

    const existing = await Volunteer.findOne({ mobile: parsed.data.mobile });
    if (existing) {
      return NextResponse.json(
        {
          error:
            "A volunteer registration with this mobile number already exists.",
        },
        { status: 409 }
      );
    }

    const created = await Volunteer.create(parsed.data);
    return NextResponse.json(
      { success: true, id: String(created._id) },
      { status: 201 }
    );
  } catch (err) {
    console.error("POST /api/volunteers error:", err);
    return NextResponse.json(
      { error: "Unable to save volunteer registration." },
      { status: 500 }
    );
  }
}
