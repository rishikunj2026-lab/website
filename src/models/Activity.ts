import mongoose, { Schema, type Document, type Model } from "mongoose";
import { ACTIVITY_CATEGORIES, type ActivityCategory } from "@/lib/validation";

export interface IActivity extends Document {
  titleEn: string;
  titleHi: string;
  category: ActivityCategory;
  date: string;
  locationEn: string;
  locationHi: string;
  summaryEn: string;
  summaryHi: string;
  descriptionEn: string;
  descriptionHi: string;
  imageUrl?: string;
  images?: string[];
  isDemo: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ActivitySchema = new Schema<IActivity>(
  {
    titleEn: { type: String, required: true, trim: true },
    titleHi: { type: String, required: true, trim: true },
    category: { type: String, enum: ACTIVITY_CATEGORIES, required: true },
    date: { type: String, required: true, trim: true },
    locationEn: { type: String, required: true, trim: true },
    locationHi: { type: String, required: true, trim: true },
    summaryEn: { type: String, required: true, trim: true },
    summaryHi: { type: String, required: true, trim: true },
    descriptionEn: { type: String, required: true, trim: true },
    descriptionHi: { type: String, required: true, trim: true },
    imageUrl: { type: String, trim: true, default: "" },
    images: { type: [String], default: [] },
    isDemo: { type: Boolean, default: false },
  },
  { timestamps: true }
);

ActivitySchema.index({ category: 1, date: -1 });

export const Activity: Model<IActivity> =
  mongoose.models.Activity ||
  mongoose.model<IActivity>("Activity", ActivitySchema);
