import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "SportyTadka — AI Sports Companion",
    short_name: "SportyTadka",
    description: "AI-powered live scores, summaries, and stories across Cricket, Football, Tennis, F1, and NBA.",
    start_url: "/",
    display: "standalone",
    background_color: "#07070d",
    theme_color: "#f59e0b",
    orientation: "portrait",
    categories: ["sports", "news"],
    icons: [
      {
        src: "/favicon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
