import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  const base = process.env.GITHUB_PAGES === "true" ? "/ttjproclean-" : "";
  return {
    name: `${site.displayName} — ${site.tagline}`,
    short_name: site.displayName,
    description: site.description,
    start_url: `${base}/`,
    display: "standalone",
    background_color: "#fbfdfb",
    theme_color: "#041f20",
    icons: [
      {
        src: `${base}/icon.svg`,
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
      {
        src: `${base}/icon-192.png`,
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: `${base}/icon-512.png`,
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
