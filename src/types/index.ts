import type { ActivityCategory, BloodGroup } from "@/lib/validation";

export interface ActivityItem {
  _id: string;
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
  isDemo?: boolean;
  createdAt?: string;
}

export interface GalleryItem {
  _id: string;
  titleEn: string;
  titleHi: string;
  captionEn?: string;
  captionHi?: string;
  category: ActivityCategory;
  date: string;
  imageUrl: string;
  isDemo?: boolean;
  createdAt?: string;
}

export interface VolunteerRecord {
  _id: string;
  fullName: string;
  mobile: string;
  email?: string;
  location: string;
  interestArea: string;
  message?: string;
  createdAt: string;
}

export interface ContactRecord {
  _id: string;
  name: string;
  mobile: string;
  email?: string;
  subject: string;
  message: string;
  createdAt: string;
}

export interface BloodDonorRecord {
  _id: string;
  name: string;
  bloodGroup: BloodGroup;
  mobile: string;
  location: string;
  consent: boolean;
  createdAt: string;
}
