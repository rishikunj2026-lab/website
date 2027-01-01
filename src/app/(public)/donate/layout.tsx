import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Donate Us (12A & 80G Tax Exempt) | Rishikunj",
  description:
    "Support Rishikunj's mission of education, Gau Seva, environmental conservation, and social welfare. Registered under 12A & 80G — eligible donors receive Income Tax relief.",
  alternates: {
    canonical: "/donate",
  },
  openGraph: {
    title: "Donate Us (12A & 80G Tax Exempt) | Rishikunj",
    description:
      "Contribute safely to Rishikunj (Sevashri Shri Rishikunj Shiksha Evam Samaj Seva Samiti, Sandla) and avail Section 80G tax deduction benefits.",
    url: "/donate",
  },
};

export default function DonateLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
