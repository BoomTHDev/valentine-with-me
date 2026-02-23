import type { MetadataRoute } from "next";

// metadata.md: file-based robots metadata
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
  };
}
