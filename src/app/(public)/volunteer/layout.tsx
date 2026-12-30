import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Become a Volunteer (स्वयंसेवक बनें)",
  description:
    "Join Rishikunj as a volunteer in Sandla, Badnawar, District Dhar, Madhya Pradesh for education, blood donation, environmental conservation, and Gau Seva.",
  alternates: { canonical: "/volunteer" },
  openGraph: {
    title: "Become a Volunteer — Rishikunj (Sandla, MP)",
    description:
      "Contribute your time to community welfare, Vedic education, Gau Seva, and environmental drives with Rishikunj.",
    url: "/volunteer",
  },
};

export default function VolunteerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
