import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Apex Visuals LLC — Drone Photography & Video",
    short_name: "Apex Visuals",
    description: "FAA Part 107 certified drone photography and cinematic video in Provo and Utah County.",
    start_url: "/",
    display: "standalone",
    background_color: "#14100c",
    theme_color: "#14100c",
    icons: [
      { src: "/icon.png", sizes: "500x500", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
