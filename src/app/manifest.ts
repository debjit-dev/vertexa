import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/config";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_CONFIG.name,
    short_name: SITE_CONFIG.shortName,
    description: SITE_CONFIG.description,
    start_url: "/",
    display: "standalone",
    background_color: "#0B1F3A",
    theme_color: "#0B1F3A",
    icons: [
      {
        src: "/media/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/media/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
