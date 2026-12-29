import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { connectToDatabase, isDatabaseConfigured } from "@/lib/mongodb";
import { Volunteer } from "@/models/Volunteer";
import { ContactMessage } from "@/models/ContactMessage";
import { BloodDonor } from "@/models/BloodDonor";
import { Activity } from "@/models/Activity";
import { GalleryImage } from "@/models/GalleryImage";

export async function GET() {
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

  try {
    await connectToDatabase();
    const [volunteers, messages, donors, activities, gallery] =
      await Promise.all([
        Volunteer.find().sort({ createdAt: -1 }).lean(),
        ContactMessage.find().sort({ createdAt: -1 }).lean(),
        BloodDonor.find().sort({ createdAt: -1 }).lean(),
        Activity.find().sort({ date: -1, createdAt: -1 }).lean(),
        GalleryImage.find().sort({ date: -1, createdAt: -1 }).lean(),
      ]);

    return NextResponse.json({
      admin: { name: session.name, email: session.email },
      counts: {
        volunteers: volunteers.length,
        messages: messages.length,
        donors: donors.length,
        activities: activities.length,
        gallery: gallery.length,
      },
      volunteers,
      messages,
      donors,
      activities,
      gallery,
    });
  } catch (err) {
    console.error("GET /api/admin/dashboard error:", err);
    return NextResponse.json(
      { error: "Failed to load dashboard data." },
      { status: 500 }
    );
  }
}
