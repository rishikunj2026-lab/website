import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/components/providers/LanguageProvider";
import { DEFAULT_LANGUAGE, ORG_CONFIG } from "@/lib/config";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const devanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-devanagari",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(ORG_CONFIG.siteUrl),
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/icon-192x192.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  title: {
    default:
      "Rishikunj (ऋषिकुञ्ज) | Social Welfare, Education & Gau Seva — Sandla, MP",
    template: "%s | Rishikunj",
  },
  description:
    "Rishikunj (Sevashri Shri Rishikunj Shiksha Evam Samaj Seva Samiti, Sandla) in Tehsil Badnawar, District Dhar, MP promotes Vedic education, voluntary blood donation, environmental conservation, Gau Seva, and social awareness.",
  keywords: [
    "Rishikunj",
    "ऋषिकुञ्ज",
    "Rishikunj Sandla",
    "ऋषिकुञ्ज संदला",
    "Sevashri Shri Rishikunj Shiksha Evam Samaj Seva Samiti Sandla",
    "सेवाश्री श्री ऋषिकुञ्ज शिक्षा एवं समाज सेवा समिति संदला",
    "NGO in Madhya Pradesh",
    "NGO in Dhar",
    "Badnawar NGO",
    "Voluntary Blood Donation Sandla",
    "Gau Seva Badnawar",
    "Vedic Sanatan Classes",
    "Social Welfare Madhya Pradesh",
    "Community Development Sandla",
  ],
  authors: [{ name: "Rishikunj", url: ORG_CONFIG.siteUrl }],
  creator: "Rishikunj",
  publisher: "Sevashri Shri Rishikunj Shiksha Evam Samaj Seva Samiti, Sandla",
  category: "Non-profit Organization",
  applicationName: "Rishikunj",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "hi_IN",
    alternateLocale: ["en_IN"],
    url: ORG_CONFIG.siteUrl,
    siteName: "Rishikunj",
    title: "Rishikunj (ऋषिकुञ्ज) — Social Service Organization, Sandla (MP)",
    description:
      "Vedic education, voluntary blood donation, environmental conservation, cleanliness & health drives, Gau Seva, and Dharmik anushthan in Sandla, District Dhar, MP.",
    images: [
      {
        url: "/images/slides/banner-4.jpg",
        width: 1280,
        height: 720,
        alt: "Rishikunj Social Service Organization",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rishikunj (ऋषिकुञ्ज) — Social Service Organization, Sandla (MP)",
    description:
      "Vedic education, voluntary blood donation, environmental conservation, Gau Seva, and social welfare in Sandla, Badnawar, Dhar, MP.",
    images: ["/images/slides/banner-4.jpg"],
  },
  alternates: {
    canonical: "/",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["NGO", "Organization"],
      "@id": `${ORG_CONFIG.siteUrl}/#organization`,
      name: "Rishikunj",
      alternateName: [
        "ऋषिकुञ्ज",
        ORG_CONFIG.fullName.en,
        ORG_CONFIG.fullName.hi,
      ],
      url: ORG_CONFIG.siteUrl,
      logo: `${ORG_CONFIG.siteUrl}/images/rishikunj-logo.png`,
      image: `${ORG_CONFIG.siteUrl}/images/slides/banner-4.jpg`,
      email: ORG_CONFIG.contact.email,
      telephone: ORG_CONFIG.contact.phone,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Sandla, Tehsil Badnawar",
        addressLocality: "Badnawar",
        addressRegion: "Madhya Pradesh",
        addressCountry: "IN",
      },
      areaServed: ["Sandla", "Badnawar", "Dhar", "Madhya Pradesh", "India"],
      knowsAbout: [
        "Vedic Education",
        "Character Building",
        "Voluntary Blood Donation",
        "Environmental Conservation",
        "Cleanliness and Health Campaigns",
        "Gau Seva",
        "Dharmik and Vedic Anushthan",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${ORG_CONFIG.siteUrl}/#website`,
      url: ORG_CONFIG.siteUrl,
      name: "Rishikunj",
      alternateName: "ऋषिकुञ्ज",
      inLanguage: ["hi-IN", "en-IN"],
      publisher: { "@id": `${ORG_CONFIG.siteUrl}/#organization` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang={DEFAULT_LANGUAGE}
      suppressHydrationWarning
      className={`${jakarta.variable} ${devanagari.variable} h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-slate-50 text-slate-900"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
