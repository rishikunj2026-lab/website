import { connectToDatabase, isDatabaseConfigured } from "@/lib/mongodb";
import { Activity } from "@/models/Activity";
import { GalleryImage } from "@/models/GalleryImage";
import { DEMO_ACTIVITIES, DEMO_GALLERY } from "@/lib/demo-data";
import type { ActivityItem, GalleryItem } from "@/types";

export async function getPublicActivities(): Promise<ActivityItem[]> {
  if (!isDatabaseConfigured()) {
    return DEMO_ACTIVITIES;
  }

  try {
    await connectToDatabase();
    const docs = await Activity.find().sort({ date: -1, createdAt: -1 }).lean();
    if (!docs || docs.length === 0) {
      return DEMO_ACTIVITIES;
    }
    return docs.map((doc) => ({
      _id: String(doc._id),
      titleEn: doc.titleEn,
      titleHi: doc.titleHi,
      category: doc.category,
      date: doc.date,
      locationEn: doc.locationEn,
      locationHi: doc.locationHi,
      summaryEn: doc.summaryEn,
      summaryHi: doc.summaryHi,
      descriptionEn: doc.descriptionEn,
      descriptionHi: doc.descriptionHi,
      imageUrl: doc.imageUrl || "",
      images: Array.isArray(doc.images) ? doc.images : [],
      isDemo: Boolean(doc.isDemo),
    }));
  } catch (err) {
    console.error("Error fetching activities:", err);
    return DEMO_ACTIVITIES;
  }
}

export async function getPublicActivityById(
  id: string
): Promise<ActivityItem | null> {
  const demoMatch = DEMO_ACTIVITIES.find((item) => item._id === id);
  if (demoMatch) return demoMatch;

  if (!isDatabaseConfigured()) {
    return null;
  }

  try {
    await connectToDatabase();
    const doc = await Activity.findById(id).lean();
    if (!doc) return null;
    return {
      _id: String(doc._id),
      titleEn: doc.titleEn,
      titleHi: doc.titleHi,
      category: doc.category,
      date: doc.date,
      locationEn: doc.locationEn,
      locationHi: doc.locationHi,
      summaryEn: doc.summaryEn,
      summaryHi: doc.summaryHi,
      descriptionEn: doc.descriptionEn,
      descriptionHi: doc.descriptionHi,
      imageUrl: doc.imageUrl || "",
      images: Array.isArray(doc.images) ? doc.images : [],
      isDemo: Boolean(doc.isDemo),
    };
  } catch {
    return null;
  }
}

export async function getPublicGallery(): Promise<GalleryItem[]> {
  if (!isDatabaseConfigured()) {
    return DEMO_GALLERY;
  }

  try {
    await connectToDatabase();
    const docs = await GalleryImage.find()
      .sort({ date: -1, createdAt: -1 })
      .lean();
    if (!docs || docs.length === 0) {
      return DEMO_GALLERY;
    }
    return docs.map((doc) => ({
      _id: String(doc._id),
      titleEn: doc.titleEn,
      titleHi: doc.titleHi,
      captionEn: doc.captionEn || "",
      captionHi: doc.captionHi || "",
      category: doc.category,
      date: doc.date,
      imageUrl: doc.imageUrl,
      isDemo: Boolean(doc.isDemo),
    }));
  } catch (err) {
    console.error("Error fetching gallery:", err);
    return DEMO_GALLERY;
  }
}
