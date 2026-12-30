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
        src: "/images/rishikunj-logo.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
