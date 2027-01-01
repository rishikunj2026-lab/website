import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Environment & Sustainability (पर्यावरण संरक्षण)",
  description:
    "Explore Rishikunj's comprehensive environmental initiatives: native tree plantation, plastic-free cleanliness drives, rainwater harvesting, organic farming, clean solar energy, biodiversity, and eco-education.",
  alternates: { canonical: "/environment" },
  openGraph: {
    title: "Environment & Sustainability — Rishikunj (ऋषिकुञ्ज)",
    description:
      "Tree plantation, cleanliness, water conservation, organic soil care, clean energy, and wildlife protection by Rishikunj in Sandla, District Dhar, MP.",
    url: "/environment",
  },
};

export default function EnvironmentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
