import { NextResponse } from "next/server";
import { connectToDatabase, isDatabaseConfigured } from "@/lib/mongodb";
import { BloodDonor } from "@/models/BloodDonor";
import { bloodDonorSchema } from "@/lib/validation";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rl = checkRateLimit(`donor:${ip}`, 5, 60_000);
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

  const parsed = bloodDonorSchema.safeParse(body);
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

    const existing = await BloodDonor.findOne({ mobile: parsed.data.mobile });
    if (existing) {
      return NextResponse.json(
        {
          error:
            "A voluntary donor with this mobile number is already registered.",
        },
        { status: 409 }
      );
    }

    await BloodDonor.create(parsed.data);
    // Intentionally return only a generic confirmation without exposing donor data
    return NextResponse.json({ success: true }, { status: 201 });
  } catch (err) {
    console.error("POST /api/blood-donors error:", err);
    return NextResponse.json(
      { error: "Unable to record blood donor registration." },
      { status: 500 }
    );
  }
}
