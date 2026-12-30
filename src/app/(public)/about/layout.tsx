import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Rishikunj (ऋषिकुञ्ज परिचय)",
  description:
    "Learn about Rishikunj's goal of rebuilding India on Bharatiyata, sharing Vedas, Upanishads, Saturday–Sunday online Sanatan classes, Shiksha, Suraksha, Seva, and Sanskar.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Rishikunj (ऋषिकुञ्ज) — Shiksha, Suraksha, Seva & Sanskar",
    description:
      "Vedic Sanatan principles, character-building education, voluntary blood donation, environmental conservation, and Gau Seva.",
    url: "/about",
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
