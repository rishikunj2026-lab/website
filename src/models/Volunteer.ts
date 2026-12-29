import mongoose, { Schema, type Document, type Model } from "mongoose";

export interface IVolunteer extends Document {
  fullName: string;
  mobile: string;
  email?: string;
  location: string;
  interestArea: string;
  message?: string;
  createdAt: Date;
  updatedAt: Date;
}

const VolunteerSchema = new Schema<IVolunteer>(
  {
    fullName: { type: String, required: true, trim: true },
    mobile: { type: String, required: true, trim: true },
    email: { type: String, trim: true, default: "" },
    location: { type: String, required: true, trim: true },
    interestArea: { type: String, required: true, trim: true },
    message: { type: String, trim: true, default: "" },
  },
  { timestamps: true }
);

VolunteerSchema.index({ mobile: 1, createdAt: -1 });

export const Volunteer: Model<IVolunteer> =
  mongoose.models.Volunteer ||
  mongoose.model<IVolunteer>("Volunteer", VolunteerSchema);
