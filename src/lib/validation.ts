import { z } from "zod";

export const ACTIVITY_CATEGORIES = [
  "blood-donation",
  "social-awareness",
  "community-development",
  "environmental-activities",
  "animal-welfare",
  "rural-development",
] as const;

export type ActivityCategory = (typeof ACTIVITY_CATEGORIES)[number];

export const BLOOD_GROUPS = [
  "A+",
  "A-",
  "B+",
  "B-",
  "AB+",
  "AB-",
  "O+",
  "O-",
] as const;

export type BloodGroup = (typeof BLOOD_GROUPS)[number];

/**
 * Strips HTML angle brackets and trims excessive whitespace to sanitize text input.
 */
export function sanitizeText(value: string): string {
  return value.replace(/[<>]/g, "").trim();
}

const indianMobileSchema = z
  .string()
  .trim()
  .transform((val) => val.replace(/[\s\-()]/g, ""))
  .refine((val) => /^(\+91)?[6-9]\d{9}$/.test(val), {
    message: "Please enter a valid 10-digit Indian mobile number.",
  });

const optionalEmailSchema = z
  .string()
  .trim()
  .optional()
  .default("")
  .refine((val) => val === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val), {
    message: "Please enter a valid email address.",
  });

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Name is required").max(120).transform(sanitizeText),
  mobile: indianMobileSchema,
  email: optionalEmailSchema,
  subject: z.string().trim().min(2, "Subject is required").max(160).transform(sanitizeText),
  message: z.string().trim().min(5, "Message must be at least 5 characters").max(2000).transform(sanitizeText),
});

export const volunteerSchema = z.object({
  fullName: z.string().trim().min(2, "Full name is required").max(120).transform(sanitizeText),
  mobile: indianMobileSchema,
  email: optionalEmailSchema,
  location: z.string().trim().min(2, "Village or City is required").max(150).transform(sanitizeText),
  interestArea: z.string().trim().min(2, "Area of interest is required").max(120).transform(sanitizeText),
  message: z.string().trim().max(1500).optional().default("").transform(sanitizeText),
});

export const bloodDonorSchema = z.object({
  name: z.string().trim().min(2, "Name is required").max(120).transform(sanitizeText),
  bloodGroup: z.enum(BLOOD_GROUPS, {
    message: "Please select a valid blood group.",
  }),
  mobile: indianMobileSchema,
  location: z.string().trim().min(2, "Location is required").max(150).transform(sanitizeText),
  consent: z.literal(true, {
    message: "Consent is required to register as a voluntary blood donor.",
  }),
});

const imageSourceSchema = z
  .string()
  .trim()
  .refine(
    (val) =>
      val === "" ||
      val.startsWith("/") ||
      val.startsWith("https://") ||
      val.startsWith("http://") ||
      val.startsWith("data:image/"),
    { message: "Image must be a valid URL, path, or uploaded image." }
  );

export const activitySchema = z
  .object({
    titleEn: z.string().trim().min(2, "Title is required").max(160).transform(sanitizeText),
    titleHi: z.string().trim().max(160).optional().default("").transform(sanitizeText),
    category: z.enum(ACTIVITY_CATEGORIES),
    date: z.string().trim().min(4).max(40).transform(sanitizeText),
    locationEn: z.string().trim().min(2, "Location is required").max(160).transform(sanitizeText),
    locationHi: z.string().trim().max(160).optional().default("").transform(sanitizeText),
    summaryEn: z.string().trim().min(3, "Subtitle is required").max(500).transform(sanitizeText),
    summaryHi: z.string().trim().max(500).optional().default("").transform(sanitizeText),
    descriptionEn: z.string().trim().min(5, "Notes are required").max(5000).transform(sanitizeText),
    descriptionHi: z.string().trim().max(5000).optional().default("").transform(sanitizeText),
    imageUrl: imageSourceSchema.optional().default(""),
    images: z.array(imageSourceSchema).max(10).optional().default([]),
    isDemo: z.boolean().optional().default(false),
  })
  .transform((data) => {
    const cleanImages = data.images.filter(Boolean);
    const primaryImage = data.imageUrl || cleanImages[0] || "";
    return {
      ...data,
      titleHi: data.titleHi || data.titleEn,
      locationHi: data.locationHi || data.locationEn,
      summaryHi: data.summaryHi || data.summaryEn,
      descriptionHi: data.descriptionHi || data.descriptionEn,
      imageUrl: primaryImage,
      images: cleanImages.length > 0 ? cleanImages : primaryImage ? [primaryImage] : [],
    };
  });

export const galleryImageSchema = z.object({
  titleEn: z.string().trim().min(2).max(160).transform(sanitizeText),
  titleHi: z.string().trim().min(2).max(160).transform(sanitizeText),
  captionEn: z.string().trim().max(400).optional().default("").transform(sanitizeText),
  captionHi: z.string().trim().max(400).optional().default("").transform(sanitizeText),
  category: z.enum(ACTIVITY_CATEGORIES),
  date: z.string().trim().min(4).max(40).transform(sanitizeText),
  imageUrl: z
    .string()
    .trim()
    .min(1, "Image URL is required")
    .refine(
      (val) =>
        val.startsWith("/") ||
        val.startsWith("https://") ||
        val.startsWith("http://") ||
        val.startsWith("data:image/"),
      { message: "Invalid image URL format." }
    ),
  isDemo: z.boolean().optional().default(false),
});

export const adminLoginSchema = z.object({
  email: z.string().trim().email("Valid email is required").toLowerCase(),
  password: z.string().min(6, "Password is required"),
});

export const adminSetupSchema = z.object({
  name: z.string().trim().min(2).max(100).transform(sanitizeText),
  email: z.string().trim().email().toLowerCase(),
  password: z.string().min(8, "Password must be at least 8 characters"),
  setupSecret: z.string().min(1, "Setup secret is required"),
});
