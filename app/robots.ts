import type { MetadataRoute } from "next";

// robots.txt natif Next.js (remplace next-sitemap et son postbuild).
// Contenu identique à celui servi avant la migration vers Next.js 16.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    host: "https://www.eclairciepaysages.fr",
    sitemap: "https://www.eclairciepaysages.fr/sitemap.xml",
  };
}
