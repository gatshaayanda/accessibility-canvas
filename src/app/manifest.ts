import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Accessibility-First PWA Demo",
    short_name: "A11y Demo",
    description:
      "An accessibility-first Progressive Web App demo focused on cognitive accessibility, calm UI, low cognitive load, and adaptive interface behavior.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    display_override: ["standalone", "minimal-ui", "browser"],
    orientation: "portrait",
    background_color: "#fafaf8",
    theme_color: "#fafaf8",
    lang: "en",
    categories: ["accessibility", "productivity", "utilities"],

    icons: [
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/icon-512-maskable.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/apple-icon-180.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}