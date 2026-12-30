import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us (संपर्क करें)",
  description:
    "Contact Rishikunj (Sevashri Shri Rishikunj Shiksha Evam Samaj Seva Samiti, Sandla, Tehsil Badnawar, District Dhar, Madhya Pradesh). Phone: +91 9691458612.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Rishikunj — Sandla, District Dhar (MP)",
    description:
      "Reach out to our team in Sandla, Tehsil Badnawar, District Dhar, Madhya Pradesh.",
    url: "/contact",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
