import type { MetadataRoute } from "next";
import { settings } from "@/mock/settings";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: settings.siteName,
    short_name: settings.siteName,
    description: settings.description,
    start_url: "/",
    display: "standalone",
    background_color: "#000000",
    theme_color: "#000000",
    icons: [
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
