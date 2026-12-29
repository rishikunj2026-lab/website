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
    icon: "/images/rishikunj-logo.png",
    apple: "/images/rishikunj-logo.png",
  },
  title: {
    default: "Rishikunj | Social Welfare & Community Development — Sandla, MP",
    template: "%s | Rishikunj",
  },
  description:
    "Rishikunj (Sevashri Shri Rishikunj Shiksha Evam Samaj Seva Samiti, Sandla) is a social service organization in Sandla, Tehsil Badnawar, District Dhar, Madhya Pradesh focused on voluntary blood donation, rural development, environmental protection, animal welfare, and social awareness.",
  keywords: [
    "Rishikunj",
    "Rishikunj Sandla",
    "Sevashri Shri Rishikunj Shiksha Evam Samaj Seva Samiti Sandla",
    "NGO in Madhya Pradesh",
    "NGO in Dhar",
    "Badnawar NGO",
    "Voluntary Blood Donation",
    "Social Welfare Madhya Pradesh",
    "Community Development Sandla",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    alternateLocale: ["hi_IN"],
    siteName: "Rishikunj",
    title: "Rishikunj — Social Service Organization, Sandla (MP)",
    description:
      "Community development, voluntary blood donation awareness, rural upliftment, environmental protection, and animal welfare in Sandla, District Dhar, Madhya Pradesh.",
    images: [
      {
        url: "/images/rishikunj-hero.jpg",
        width: 1200,
        height: 1200,
        alt: "Rishikunj Social Service Organization",
      },
    ],
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang={DEFAULT_LANGUAGE}
      className={`${jakarta.variable} ${devanagari.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
