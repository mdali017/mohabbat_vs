import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Mohabbat Ali, full-stack developer",
    short_name: "Mohabbat Ali",
    start_url: "/",
    display: "browser",
    background_color: "#1a1b26",
    theme_color: "#1a1b26",
    icons: [
      { src: "/icons/192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
