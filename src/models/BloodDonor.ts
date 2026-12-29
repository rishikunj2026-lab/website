import mongoose, { Schema, type Document, type Model } from "mongoose";
import { BLOOD_GROUPS, type BloodGroup } from "@/lib/validation";

export interface IBloodDonor extends Document {
  name: string;
  bloodGroup: BloodGroup;
  mobile: string;
  location: string;
  consent: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const BloodDonorSchema = new Schema<IBloodDonor>(
  {
    name: { type: String, required: true, trim: true },
    bloodGroup: { type: String, enum: BLOOD_GROUPS, required: true },
    mobile: { type: String, required: true, trim: true },
    location: { type: String, required: true, trim: true },
    consent: { type: Boolean, required: true, default: false },
  },
  { timestamps: true }
);

BloodDonorSchema.index({ mobile: 1, bloodGroup: 1 });

export const BloodDonor: Model<IBloodDonor> =
  mongoose.models.BloodDonor ||
  mongoose.model<IBloodDonor>("BloodDonor", BloodDonorSchema);
