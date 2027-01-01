export type SupportedLanguage = "en" | "hi";

/**
 * Configurable default language for the public website.
 * Set NEXT_PUBLIC_DEFAULT_LANG="hi" or "en" in environment variables.
 */
export const DEFAULT_LANGUAGE: SupportedLanguage = "hi";

/**
 * Central organization configuration with verified facts and clearly marked
 * placeholders where official details have not yet been supplied.
 */
export const ORG_CONFIG = {
  name: {
    en: "Rishikunj",
    hi: "ऋषिकुञ्ज",
  },
  fullName: {
    en: "Sevashri Shri Rishikunj Shiksha Evam Samaj Seva Samiti, Sandla",
    hi: "सेवाश्री श्री ऋषिकुञ्ज शिक्षा एवं समाज सेवा समिति, संदला",
  },
  location: {
    en: "Sandla, Tehsil Badnawar, District Dhar, Madhya Pradesh, India",
    hi: "संदला, तहसील बदनावर, जिला धार, मध्य प्रदेश, भारत",
  },
  shortLocation: {
    en: "Sandla, Dist. Dhar, MP",
    hi: "संदला, जिला धार, म.प्र.",
  },
  // Update these placeholders once verified official details are available
  contact: {
    phone: "+91 9691458612",
    phoneHref: "tel:+919691458612",
    secondaryPhone: "+91 9109200349",
    secondaryPhoneHref: "tel:+919109200349",
    email: "rishikunjsevasamiti@gmail.com",
    emailHref: "mailto:rishikunjsevasamiti@gmail.com",
    registrationNote: {
      en: "Registration details will be updated upon official verification.",
      hi: "पंजीकरण विवरण आधिकारिक सत्यापन के उपरांत अद्यतन किया जाएगा।",
    },
  },
  // Replace these dummy/placeholder bank & UPI details with your official society details
  donation: {
    accountName: "Sevashri Shri Rishikunj Shiksha Evam Samaj Seva Samiti",
    bankName: "Bank Name (Update Pending)",
    branch: "Badnawar, Dist. Dhar (M.P.)",
    accountNumber: "XXXX XXXX XXXX 0000",
    ifsc: "XXXX0000000",
    upiId: "rishikunj@upi",
    qrImage: "/images/donate-qr-placeholder.svg",
    reg12A: "12A Reg. No.: [Update Pending]",
    reg80G: "80G Reg. No.: [Update Pending]",
    isPlaceholder: true,
  },
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://new-rishikunj.vercel.app",
};
