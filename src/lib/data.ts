import { connectToDatabase, isDatabaseConfigured } from "@/lib/mongodb";
import { Activity } from "@/models/Activity";
import { GalleryImage } from "@/models/GalleryImage";
import { DEMO_ACTIVITIES, DEMO_GALLERY } from "@/lib/demo-data";
import type { ActivityItem, GalleryItem } from "@/types";

function toFastImageUrl(
  url: string | undefined,
  type: "activity" | "gallery",
  id: string,
  index = 0
): string {
  if (!url) return "";
  if (url.startsWith("data:image/")) {
    return index === 0
      ? `/api/media/${type}/${id}`
      : `/api/media/${type}/${id}?index=${index}`;
  }
  return url;
}

export async function getPublicActivities(limit?: number): Promise<ActivityItem[]> {
  if (!isDatabaseConfigured()) {
    return limit ? DEMO_ACTIVITIES.slice(0, limit) : DEMO_ACTIVITIES;
  }

  try {
    await connectToDatabase();
    let query = Activity.find()
      .select(
        "titleEn titleHi category date locationEn locationHi summaryEn summaryHi imageUrl isDemo"
      )
      .sort({ date: -1, createdAt: -1 });
    if (limit && limit > 0) {
      query = query.limit(limit);
    }
    const docs = await query.lean();
    if (!docs || docs.length === 0) {
      return limit ? DEMO_ACTIVITIES.slice(0, limit) : DEMO_ACTIVITIES;
    }
    return docs.map((doc) => {
      const id = String(doc._id);
      return {
        _id: id,
        titleEn: doc.titleEn,
        titleHi: doc.titleHi,
        category: doc.category,
        date: doc.date,
        locationEn: doc.locationEn,
        locationHi: doc.locationHi,
        summaryEn: doc.summaryEn,
        summaryHi: doc.summaryHi,
        descriptionEn: "",
        descriptionHi: "",
        imageUrl: toFastImageUrl(doc.imageUrl, "activity", id, 0),
        images: [],
        isDemo: Boolean(doc.isDemo),
      };
    });
  } catch (err) {
    console.warn(
      "[getPublicActivities] MongoDB unavailable, using demo fallback:",
      err instanceof Error ? err.message : err
    );
    return limit ? DEMO_ACTIVITIES.slice(0, limit) : DEMO_ACTIVITIES;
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
    const docId = String(doc._id);
    const rawImages = Array.isArray(doc.images) ? doc.images : [];
    return {
      _id: docId,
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
      imageUrl: toFastImageUrl(doc.imageUrl, "activity", docId, 0),
      images: rawImages.map((img, idx) =>
        toFastImageUrl(img, "activity", docId, idx)
      ),
      isDemo: Boolean(doc.isDemo),
    };
  } catch {
    return null;
  }
}

export async function getPublicGallery(limit?: number): Promise<GalleryItem[]> {
  if (!isDatabaseConfigured()) {
    return limit ? DEMO_GALLERY.slice(0, limit) : DEMO_GALLERY;
  }

  try {
    await connectToDatabase();
    let query = GalleryImage.find().sort({ date: -1, createdAt: -1 });
    if (limit && limit > 0) {
      query = query.limit(limit);
    }
    const docs = await query.lean();
    if (!docs || docs.length === 0) {
      return limit ? DEMO_GALLERY.slice(0, limit) : DEMO_GALLERY;
    }
    return docs.map((doc) => {
      const id = String(doc._id);
      return {
        _id: id,
        titleEn: doc.titleEn,
        titleHi: doc.titleHi,
        captionEn: doc.captionEn || "",
        captionHi: doc.captionHi || "",
        category: doc.category,
        date: doc.date,
        imageUrl: toFastImageUrl(doc.imageUrl, "gallery", id, 0),
        isDemo: Boolean(doc.isDemo),
      };
    });
  } catch (err) {
    console.warn(
      "[getPublicGallery] MongoDB unavailable, using demo fallback:",
      err instanceof Error ? err.message : err
    );
    return limit ? DEMO_GALLERY.slice(0, limit) : DEMO_GALLERY;
  }
}
