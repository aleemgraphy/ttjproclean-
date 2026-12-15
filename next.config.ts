import type { NextConfig } from "next";

const isGithubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  ...(isGithubPages
    ? {
        output: "export" as const,
        basePath: "/ttjproclean-",
        trailingSlash: true,
        images: {
          loader: "custom",
          loaderFile: "./lib/github-pages-image-loader.js",
        },
      }
    : {
        images: {
          formats: ["image/avif", "image/webp"],
        },
      }),
};

export default nextConfig;
