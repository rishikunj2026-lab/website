import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Rishikunj (ऋषिकुञ्ज) — Sandla, MP",
    short_name: "ऋषिकुञ्ज",
    description:
      "Sevashri Shri Rishikunj Shiksha Evam Samaj Seva Samiti, Sandla — Education, Suraksha, Seva, and Sanskar.",
    start_url: "/",
    display: "standalone",
    background_color: "#FFF9ED",
    theme_color: "#142C4C",
    icons: [
      {
        src: "/icon-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/images/rishikunj-logo.png",
        sizes: "1024x1024",
        type: "image/png",
      },
    ],
  };
}
