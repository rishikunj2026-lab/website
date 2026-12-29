import mongoose, { Schema, type Document, type Model } from "mongoose";
import { ACTIVITY_CATEGORIES, type ActivityCategory } from "@/lib/validation";

export interface IGalleryImage extends Document {
  titleEn: string;
  titleHi: string;
  captionEn?: string;
  captionHi?: string;
  category: ActivityCategory;
  date: string;
  imageUrl: string;
  isDemo: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const GalleryImageSchema = new Schema<IGalleryImage>(
  {
    titleEn: { type: String, required: true, trim: true },
    titleHi: { type: String, required: true, trim: true },
    captionEn: { type: String, trim: true, default: "" },
    captionHi: { type: String, trim: true, default: "" },
    category: { type: String, enum: ACTIVITY_CATEGORIES, required: true },
    date: { type: String, required: true, trim: true },
    imageUrl: { type: String, required: true, trim: true },
    isDemo: { type: Boolean, default: false },
  },
  { timestamps: true }
);

GalleryImageSchema.index({ category: 1, date: -1 });

export const GalleryImage: Model<IGalleryImage> =
  mongoose.models.GalleryImage ||
  mongoose.model<IGalleryImage>("GalleryImage", GalleryImageSchema);
