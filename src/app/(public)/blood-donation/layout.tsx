import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Voluntary Blood Donation (स्वैच्छिक रक्तदान)",
  description:
    "Register as a voluntary blood donor with Rishikunj in Sandla, Tehsil Badnawar, District Dhar, Madhya Pradesh. Confidential donor registry for lifesaving support.",
  alternates: { canonical: "/blood-donation" },
  openGraph: {
    title: "Voluntary Blood Donation — Rishikunj (Sandla, MP)",
    description:
      "Join Rishikunj's confidential voluntary blood donor network in Sandla, Badnawar, and Dhar.",
    url: "/blood-donation",
  },
};

export default function BloodDonationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
